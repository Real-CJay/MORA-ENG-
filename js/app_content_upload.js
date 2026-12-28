(function () {
  'use strict';
  // The server independently revalidates each draft and authorizes publication.
  const publicV2Enabled = true;
  let active = null;
  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId() && (!window.MoraAdminSecurity || window.MoraAdminSecurity.canAccess());
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() && s.owner === getUserId() && s.generation === generation();
  const node = (tag, text) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; return e; };
  function button(text, action) { const b = node('button', text); b.type = 'button'; b.addEventListener('click', action); return b; }
  function assertCurrent(s) { if (!current(s) || s.controller.signal.aborted) throw new DOMException('Upload cancelled', 'AbortError'); }
  async function hash(file) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer())), x => x.toString(16).padStart(2, '0')).join(''); }
  async function deadline(s, work) {
    let timer;
    const expired=new Promise((_,reject)=>{timer=setTimeout(()=>{
      reject(new Error('Request timed out. Retry will reconcile the same operation.'));s.controller.abort();
    },30000);});
    try{return await Promise.race([work(),expired]);}finally{clearTimeout(timer);}
  }
  async function rpc(s, action, payload, binary) {
    return deadline(s,()=>rpcRequest(s,action,payload,binary));
  }
  async function rpcRequest(s, action, payload, binary) {
    assertCurrent(s);
    if (!navigator.onLine) throw new Error('Offline. Reconnect and use Retry.');
    // auth.js declares a classic-script lexical binding, not window._sb.
    const { data, error } = await _sb.auth.getSession();
    assertCurrent(s);
    if (error || !data.session?.access_token || data.session.user.id !== s.owner) throw new Error('Sign in again before uploading.');
    let response;
    try {
      response = await fetch(SUPABASE_URL + '/functions/v1/content-upload', {
        method: 'POST', signal: s.controller.signal,
        headers: { Authorization: 'Bearer ' + data.session.access_token, apikey: SUPABASE_ANON, 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
    } catch (error) {
      assertCurrent(s);
      if (error?.name === 'TypeError') throw new Error('Upload network/CORS request failed. Check that UPLOAD_ALLOWED_ORIGINS includes this exact site origin (' + (window.location?.origin || 'current origin') + ') and the Edge Function is deployed.');
      throw error;
    }
    assertCurrent(s);
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      const managementErrors = {
        UPLOAD_PUBLISHED_PROTECTED:'This version has been published and must be retained for history and rollback.',
        UPLOAD_DELETE_PENDING:'Deletion is pending. Wait for the signed upload links to expire, then retry deletion.',
        UPLOAD_DRAFT_DELETED:'This draft is being deleted or has been deleted. Choose another draft.',
        UPLOAD_MANAGEMENT_UNAVAILABLE:'Draft management needs the database and upload-function update.',
        UPLOAD_DESTINATION_UNAVAILABLE:'The destination or required unit folders are draft, archived or unavailable. In Studio Setup, check Publication readiness.'
      };
      const message = result.error === 'UPLOAD_QUESTION_ID_CONFLICT'
        ? 'Question ID conflict: an ID is already registered with different scored content. Review changed questions and their IDs before creating another draft; existing progress may depend on those IDs.'
        : managementErrors[result.error] || result.error || 'Upload service unavailable.';
      const error = new Error(message); error.code = result.error; throw error;
    }
    const result = binary ? await response.blob() : await response.json(); assertCurrent(s); return result;
  }
  const destination = s => {
    const t=s.plan.template;
    return t.placementId ? {moduleKey:t.moduleKey,placementId:t.placementId,entryId:t.entryId,bucket:t.bucket} : {moduleKey:t.moduleKey};
  };
  function release(s) { for (const url of s.urls) URL.revokeObjectURL(url); s.urls = []; }
  function notify(s, message) { if (current(s)) { s.message = message; draw(s); } }
  const reasonLabels = Object.freeze({
    PLACEMENT_REQUIRED: 'This older draft has no curriculum placement.',
    ENTRY_SCOPE_UNSUPPORTED: 'The package targets more than one unit or paper, or its destination does not match.',
    MULTIPLE_PACKS_UNSUPPORTED: 'Public V2 delivery currently requires one pack for this entry.',
    LEGACY_IMAGE_MAPPING: 'This V2 package uses a legacy image mapping.',
    INLINE_UNIT_KEYS: 'Repackage this draft in the updated Studio so older apps can open it. Extra topics must be stored in the manifest.',
    SOURCE_ORDER_INVALID: 'A question has a missing or repeated source order.',
    CODE_BLOCK_REQUIRED: 'A code-output question has no code block.',
    QUESTION_IMAGE_REQUIRED: 'An image-based question has no question image.',
    ANSWER_MODE_UNSUPPORTED: 'A question type and answer mode combination is not public-ready.',
    OPTION_SHAPE_UNSUPPORTED: 'A question has an unsupported answer-option shape.',
    QUESTION_NOT_PUBLISHED: 'A question inside the pack is still marked draft or archived.',
    QUESTION_NUMBER_UNSUPPORTED: 'A printed question number is not a simple 1–4 digit number.',
    MATCHING_METADATA_UNSUPPORTED: 'A matching question lacks supported pair-selector metadata.',
    BLOCK_TYPE_UNSUPPORTED: 'A question contains a block type not supported in public quizzes.',
    ASSET_SET_MISMATCH: 'The pack and manifest do not declare exactly the same required images.',
    UNUSED_STIMULUS: 'A shared stimulus is declared but not used by a question.'
  });
  function setEligibility(s, diagnostics) {
    s.publicationRolloutDisabled = diagnostics?.publicationEligible === true
      && diagnostics?.contentFormat === 'v2' && !publicV2Enabled;
    s.publicationEligible = diagnostics?.publicationEligible === true && !s.publicationRolloutDisabled;
    s.publicationReasons = Array.isArray(diagnostics?.publicationReasons)
      ? diagnostics.publicationReasons.filter(code => Object.hasOwn(reasonLabels, code)).slice(0, 20) : [];
  }

  async function prepare(s, manifestFile, companions) {
    if (!manifestFile || manifestFile.size > 262144) throw new Error('Select a manifest under 256 KiB.');
    const template = parseManifest(await manifestFile.text());
    if (template.contentVersion !== 1 || !template.moduleKey || !Array.isArray(template.packs) || !Array.isArray(template.assets)) throw new Error('Use the current manifest.json export.');
    const files = [manifestFile, ...companions], names = new Set();
    if (files.length > 221 || files.reduce((n, f) => n + f.size, 0) > 104857600) throw new Error('Package exceeds the upload limit.');
    const signatures = [];
    for (const file of files) {
      if (file.size < 1 || file.size > 2097152 || names.has(file.name)) throw new Error('Files must have unique names and be at most 2 MiB each.');
      names.add(file.name); signatures.push(file.name + ':' + await hash(file)); assertCurrent(s);
    }
    const expected = new Set(template.packs.map(p => p.packId + '.json'));
    for (const a of template.assets) expected.add(a.assetId + '.' + { 'image/png':'png','image/jpeg':'jpg','image/webp':'webp' }[a.mime]);
    if (companions.length !== expected.size || companions.some(f => !expected.has(f.name))) throw new Error('Select exactly the companion files listed by this manifest.');
    signatures.sort();
    const fingerprint = await hash(new Blob([JSON.stringify(signatures)]));
    const key = 'mora-upload-receipt-v2:' + SUPABASE_URL + ':' + s.owner + ':' + fingerprint;
    let receipt;
    try { receipt = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
    if (!receipt || typeof receipt.operationId !== 'string' || !receipt.operations) receipt = { operationId: crypto.randomUUID(), operations: {} };
    s.plan = { template, manifestFile, companions, key, receipt };
    // Only operation IDs are stored for reload recovery; no tokens/content.
    sessionStorage.setItem(key, JSON.stringify(receipt));
  }
  // Detect duplicate keys before replacing the authoring template's versionId.
  // Grammar parity is tested against the server strict parser.
  function parseManifest(text) {
    let i=0;
    const bad=()=>{throw new Error('INVALID_JSON');};
    const space=()=>{while(i<text.length && /[\t\r\n ]/.test(text[i]))i++;};
    function string(){const start=i++;while(i<text.length){const c=text[i++];if(c==='\\'){i++;continue;}if(c==='"')return JSON.parse(text.slice(start,i));}bad();}
    function value(depth){
      if(depth>32)bad();space();if(text[i]==='"')return string();
      if(text[i]==='{'){i++;space();const out=Object.create(null);if(text[i]==='}'){i++;return out;}
        while(i<text.length){space();if(text[i]!=='"')bad();const key=string();if(Object.hasOwn(out,key))bad();space();if(text[i++]!==':')bad();out[key]=value(depth+1);space();if(text[i]==='}'){i++;return out;}if(text[i++]!==',')bad();}bad();}
      if(text[i]==='['){i++;space();const out=[];if(text[i]===']'){i++;return out;}while(i<text.length){out.push(value(depth+1));space();if(text[i]===']'){i++;return out;}if(text[i++]!==',')bad();}bad();}
      const m=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(text.slice(i));if(!m)bad();i+=m[0].length;const out=JSON.parse(m[0]);if(typeof out==='number'&&!Number.isFinite(out))bad();return out;
    }
    const out=value(0);space();if(i!==text.length)bad();return out;
  }
  async function sendFile(s, file, kind, mime) {
    assertCurrent(s);
    const p = s.plan, id = p.receipt.operations[file.name] || crypto.randomUUID();
    p.receipt.operations[file.name] = id; sessionStorage.setItem(p.key, JSON.stringify(p.receipt));
    const sha256 = await hash(file); assertCurrent(s);
    const stored = s.stored?.get(file.name);
    if (stored?.state === 'stored_unvalidated' && stored.sha256 === sha256 && stored.bytes === file.size && stored.mime === mime && stored.kind === kind) return;
    const slot = await rpc(s, 'reserve', { draftId: s.draftId, operationId: id, filename: file.name, kind, mime, bytes: file.size, sha256 });
    if (slot.state === 'stored_unvalidated') return;
    const response = await deadline(s,()=>fetch(slot.putUrl, { method: 'PUT', body: file, headers: slot.putHeaders, signal: s.controller.signal }));
    assertCurrent(s);
    // A lost PUT response can leave an immutable object already present.
    if (!response.ok && response.status !== 412) throw new Error('File transfer interrupted. Use Retry.');
    await rpc(s, 'complete', { uploadId: slot.uploadId });
  }
  async function run(s, manifestFile, companions) {
    if (s.busy || !current(s)) return;
    s.busy = true; s.error = false; s.validated = false; s.publicationRolloutDisabled = false; s.publication = null; s.controller = new AbortController(); release(s); s.preview = null;
    notify(s, 'Preparing upload…');
    try {
      if (!s.plan) await prepare(s, manifestFile, companions);
      const p = s.plan;
      const draft = await rpc(s, 'begin', { operationId: p.receipt.operationId, ...destination(s) });
      s.draftId = draft.draftId;
      const status = await rpc(s, 'status', { draftId: s.draftId });
      s.stored = new Map(status.uploads.map(u => [u.filename,u]));
      if (status.state === 'draft') {
        const manifest = { ...p.template, versionId: s.draftId };
        const file = new File([JSON.stringify(manifest)], 'manifest.json', { type: 'application/json' });
        notify(s, 'Uploading manifest…');
        await sendFile(s, file, 'manifest', 'application/json');
        for (const file of p.companions) {
          assertCurrent(s); notify(s, 'Uploading ' + file.name + '…');
          const ext = file.name.split('.').pop().toLowerCase();
          const mime = { json:'application/json', png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', webp:'image/webp' }[ext];
          if (!mime) throw new Error('Unsupported file type.');
          await sendFile(s, file, ext === 'json' ? 'pack' : 'image', mime);
        }
      }
      notify(s, 'Validating the frozen candidate…');
      const result = await rpc(s, 'validate', { draftId: s.draftId });
      if (result.state !== 'validated') throw new Error('Validation refused: ' + (result.diagnostics?.errors || ['INVALID_CONTENT']).join(', ') + '. Correct the export and choose a new draft.');
      s.validated = true;
      setEligibility(s, result.diagnostics);
      try { s.publication = await rpc(s, 'publishStatus', destination(s)); }
      catch (_) { s.publication = null; }
      notify(s, s.publication ? (s.publicationEligible ? 'Validated. Preview and test it, then publish explicitly when ready.' : 'Validated for private preview. See publication eligibility below.') : 'Validated. Preview is ready; publication status is temporarily unavailable.');
    } catch (error) {
      if (error.name !== 'AbortError' && current(s)) { s.error = true; notify(s, error.message); }
    } finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function preview(s, packIndex = 0) {
    if (s.busy) return; s.busy = true; s.controller = new AbortController(); release(s); s.preview = null; draw(s);
    try {
      const status = await rpc(s, 'status', { draftId: s.draftId });
      const byName = new Map(status.uploads.map(u => [u.filename, u]));
      const read = async name => { const u = byName.get(name); if (!u) throw new Error('Preview file missing.'); return rpc(s, 'preview', { uploadId: u.uploadId }, true); };
      const manifestBlob = await read('manifest.json');
      const manifest = JSON.parse(await manifestBlob.text());
      const p = manifest.packs[packIndex], blob = await read(p.packId + '.json');
      const received=JSON.parse(await blob.text());
      const v2=received.questions.some(q=>q.body);
      const ordered=v2?window.MoraContentSchema.orderPack(received):received;
      const pack=manifest.questionUnits===undefined?ordered:
        {...ordered,questions:window.MoraContentSchema.applyUnitMetadata(ordered.questions,manifest.questionUnits,true)};
      const renderer=v2?await import('/js/question_renderer.js?v=318'):null;
      assertCurrent(s); s.preview={manifest,pack,questions:pack.questions,renderer,images:{},packIndex,questionIndex:0,byName,mode:'practice',responseApi:null};
      if(v2)resetPreviewAttempt(s.preview,s.owner);
      await previewImage(s);
    } catch (e) { if (current(s)) { release(s); s.preview=null; s.message = e.message; } }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function refreshPublication(s) {
    if (s.busy || !s.validated) return;
    s.busy = true; s.controller = new AbortController(); draw(s);
    try {
      s.publication = await rpc(s, 'publishStatus', destination(s));
      s.message = 'Publication status refreshed.';
    } catch (error) { if (current(s)) s.message = error.message; }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function loadDrafts(s, expand = true) {
    if (s.busy) return;
    s.busy = true; s.controller = new AbortController(); draw(s);
    try {
      const result = await rpc(s, 'listDrafts', {});
      if (!Array.isArray(result.drafts)) throw new Error('Private draft list unavailable.');
      s.drafts = result.drafts.slice(0, 25); s.draftsOpen = expand;
      s.message = s.drafts.length ? 'Select an existing private draft to recheck. No files will be uploaded.' : 'No validated private drafts found for this admin account.';
    } catch (error) { if (current(s)) s.message = error.message; }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function manageDraft(s, draft, action) {
    if(s.busy || navigator.onLine===false)return;
    if(action==='deleteDraft' && !draft.deleteAfter && !window.confirm('Permanently delete this private draft and its uploaded files? This cannot be undone. Published versions cannot be deleted.'))return;
    s.busy=true;s.controller=new AbortController();draw(s);
    try {
      const result=await rpc(s,action,{draftId:draft.draftId});
      if(action==='deleteDraft') {
        if(s.draftId===draft.draftId){release(s);s.preview=null;s.plan=null;s.validated=false;s.publication=null;s.existingDraft=false;}
        s.message=result.deleted?'Private draft and uploaded files deleted.':
          'Deletion started. Retry deletion after '+new Date(result.deleteAfter).toLocaleTimeString()+'. This allows existing upload links to expire.';
        if(!result.deleted)s.showHiddenDrafts=true;
      }else s.message=action==='hideDraft'?'Draft hidden. Use Show hidden drafts to restore it.':'Draft restored.';
      const listed=await rpc(s,'listDrafts',{});
      if(!Array.isArray(listed.drafts))throw new Error('Private draft list unavailable.');
      s.drafts=listed.drafts.slice(0,25);
    }catch(error){if(current(s))s.message=error.message;}
    finally{if(current(s)){s.busy=false;draw(s);}}
  }
  async function recheckExisting(s, selected = s.draftRecord) {
    if (s.busy || !selected || !current(s)) return;
    if (selected !== s.draftRecord && s.plan && !window.confirm('Switch to this existing private draft? Your current upload remains stored privately.')) return;
    s.draftsOpen=false;
    s.busy = true; s.controller = new AbortController(); release(s); s.preview = null; s.validated = false; s.publication = null; draw(s);
    try {
      const status = await rpc(s, 'status', { draftId: selected.draftId });
      if (status.state !== 'validated' || status.moduleKey !== selected.moduleKey
        || status.placementId !== selected.placementId || status.entryId !== selected.entryId
        || status.bucket !== selected.bucket) throw new Error('Existing draft changed or is unavailable. Refresh the draft list.');
      const key = 'mora-existing-draft-v1:' + SUPABASE_URL + ':' + s.owner + ':' + selected.draftId;
      let receipt;
      try { receipt = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
      if (!receipt || typeof receipt !== 'object' || (receipt.publication && receipt.publication.draftId !== selected.draftId)) receipt = {};
      s.plan = { template: { moduleKey: status.moduleKey, placementId: status.placementId,
        entryId: status.entryId, bucket: status.bucket }, receipt, key };
      s.existingDraft = true; s.draftRecord = selected; s.draftId = selected.draftId;
      const result = await rpc(s, 'validate', { draftId: s.draftId });
      if (result.state !== 'validated') throw new Error('Existing draft did not pass revalidation. It remains private.');
      s.validated = true; setEligibility(s, result.diagnostics);
      try { s.publication = await rpc(s, 'publishStatus', destination(s)); } catch (_) { s.publication = null; }
      s.message = s.publicationEligible
        ? 'Recheck passed. Load and test this exact private preview before publishing.'
        : 'Recheck complete. This draft remains private; see the reasons below.';
    } catch (error) { if (current(s)) { s.error = true; s.message = error.message; } }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function publishValidated(s) {
    if (s.busy || !s.validated || !s.publication || s.publicationEligible === false) return;
    if (!s.preview) { s.message='Load and test the verified preview first.'; draw(s); return; }
    if (!window.confirm(s.gradingPending?'Retry server grading setup for this published version?':
      'Publish this exact validated version publicly? Once deployed, students can access this free paper immediately.')) return;
    const receipt = s.plan.receipt;
    if (!receipt.publication) {
      receipt.publication = { operationId: crypto.randomUUID(), draftId: s.draftId, expectedRevision: s.publication.revision };
      sessionStorage.setItem(s.plan.key, JSON.stringify(receipt));
    }
    s.busy = true; s.controller = new AbortController(); draw(s);
    try {
      const p = receipt.publication;
      const result = await rpc(s, 'publish', { draftId: p.draftId, operationId: p.operationId, expectedRevision: p.expectedRevision });
      if (!current(s)) return;
      s.publication = { ...s.publication, activeDraftId:p.draftId, revision:result.revision };
      s.gradingPending=result.gradingStatus==='pending';
      s.message = 'Published revision ' + result.revision + '. Previous versions remain available for recovery.';
      try {
        const latest=await rpc(s, 'publishStatus', destination(s));
        if(latest.revision>=result.revision)s.publication=latest;
        else s.message+=' Status refresh pending.';
      } catch (_) { s.message+=' Status refresh pending.'; }
      if(s.gradingPending)s.message+=' Server grading setup is pending. Students’ answers will remain queued for regrading.';
    } catch (error) {
      if (current(s) && error.code === 'CONTENT_PUBLICATION_CONFLICT') {
        try { s.publication = await rpc(s, 'publishStatus', destination(s)); } catch (_) {}
        receipt.publication = null; sessionStorage.setItem(s.plan.key, JSON.stringify(receipt));
        s.preview = null;
        s.message = 'Publication changed elsewhere. Review the refreshed version before publishing again.';
      } else if (current(s)) s.message = error.message;
    } finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  function questionImageIds(p, q) {
    if (q.body) {
      const stimuli=q.stimulusId ? {[q.stimulusId]:p.pack.stimuli?.[q.stimulusId]} : {};
      return window.MoraContentSchema.requiredAssets({...p.pack,questions:[q],stimuli});
    }
    const ref=p.manifest.questionImages[q.id];
    return ref ? [ref.assetId] : [];
  }
  function resetPreviewAttempt(p,owner) {
    if(!window.MoraV2Attempt)throw Error('V2 preview runtime unavailable. Reload the app.');
    p.attempt=window.MoraV2Attempt.create({moduleKey:p.manifest.moduleKey,
      contentVersionId:p.manifest.versionId,ownerId:owner,questions:p.questions,mode:p.mode,
      saveAnswer:()=>{throw Error('PREVIEW_SAVE_FORBIDDEN');},
      saveSession:()=>{throw Error('PREVIEW_SAVE_FORBIDDEN');}});
    p.responseApi=null;p.summaryStatus=null;
  }
  function syncPreviewAnswer(p,q) {
    if(!p.attempt||p.attempt.state()==='complete'||!p.responseApi)return;
    const value=p.responseApi.getAnswer();
    if(JSON.stringify(value)!==JSON.stringify(p.attempt.getAnswer(q.id)))p.attempt.setAnswer(q.id,value);
  }
  function previewSummary(p) {
    const s=p.attempt.summary();
    return `${s.automaticCorrect}/${s.automaticTotal} automatic correct · ${s.manualCompleted}/${s.manualTotal} manual completed`+
      (s.selfAssessedCorrect+s.selfAssessedPartial+s.selfAssessedIncorrect?
        ` · Self-assessed: ${s.selfAssessedCorrect} correct, ${s.selfAssessedPartial} partial, ${s.selfAssessedIncorrect} incorrect`:'')+
      '. Nothing was saved.';
  }
  function previewHints(p, q) {
    const hints = p.manifest.questionHints?.[q.id];
    if (!Array.isArray(hints) || hints.length !== 2) return null;
    const details = node('details');
    const text = node('div');
    text.setAttribute('aria-live', 'polite');
    const second = button('Reveal hint 2', () => reveal(2));
    second.hidden = true;
    function reveal(level) {
      if (!details.isConnected || p.attempt.state() !== 'active') return;
      const shown = p.attempt.revealHint(q.id, level);
      text.replaceChildren(...hints.slice(0, shown).map((hint, index) =>
        node('p', `Hint ${index + 1} · ${hint}`)));
      second.hidden = shown === 2;
      window.MoraFormatting?.renderMath(text);
    }
    details.addEventListener('toggle', () => { if (details.open) reveal(1); });
    details.append(node('summary', 'Get help'), text, second);
    return details;
  }
  const STUDIO_CALM_PALETTES = {
    cs:         { tintBg: '#F4F0FF', tintBorder: '#DDD1FE', tintText: '#5B21B6', deepSolid: '#4E3580' },
    materials:  { tintBg: '#ECFDF3', tintBorder: '#BDECCF', tintText: '#166534', deepSolid: '#1F633B' },
    mechanics:  { tintBg: '#FEF9EC', tintBorder: '#EED89A', tintText: '#854D0E', deepSolid: '#7B5A16' },
    fluid:      { tintBg: '#EFF6FF', tintBorder: '#C7DDFD', tintText: '#1E40AF', deepSolid: '#234C8A' },
    math:       { tintBg: '#FEF2F0', tintBorder: '#F5CBC3', tintText: '#9A3412', deepSolid: '#8E3A2B' },
    electrical: { tintBg: '#F0F9FF', tintBorder: '#BFE2FA', tintText: '#075985', deepSolid: '#17577A' }
  };
  function resolveStudioCalmPalette(moduleKey, label) {
    const probe = `${moduleKey || ''} ${label || ''}`.toLowerCase();
    if (/module_acfd7549-566d-4d70-92ff-5cc52625d3ea|\bcs\b|\bcs\d|computer|program/.test(probe)) return STUDIO_CALM_PALETTES.cs;
    if (/\bmt\d|material/.test(probe)) return STUDIO_CALM_PALETTES.materials;
    if (/\bce\d|fluid/.test(probe)) return STUDIO_CALM_PALETTES.fluid;
    if (/\bme\d|mechanic|statics|dynamics/.test(probe)) return STUDIO_CALM_PALETTES.mechanics;
    if (/\bma\d|math|calc/.test(probe)) return STUDIO_CALM_PALETTES.math;
    if (/\bee\d|electric/.test(probe)) return STUDIO_CALM_PALETTES.electrical;
    return { tintBg: '#F4F4F5', tintBorder: '#E4E4E7', tintText: '#3F3F46', deepSolid: '#27272A' };
  }
  function drawV2PreviewQuestion(s, p, q) {
    const host = node('section');
    host.className = 'studio-v2-question';
    host.setAttribute('data-mora-block-render', 'preview');
    const modKey = s.moduleKey || p.pack?.subject || q.subject || '';
    const modLabel = window.MoraCurriculum?.getModuleInfo?.(modKey)?.label || '';
    const pal = resolveStudioCalmPalette(modKey, modLabel);
    host.style.setProperty('--mora-mod-tint-bg', pal.tintBg);
    host.style.setProperty('--mora-mod-tint-border', pal.tintBorder);
    host.style.setProperty('--mora-mod-tint-text', pal.tintText);
    host.style.setProperty('--mora-mod-deep', pal.deepSolid);
    const images = Object.fromEntries(Object.entries(p.images).map(([id, src]) =>
      [id, {...p.pack.images?.[id], src}]));
    const complete = p.attempt.state() === 'complete';
    const practice = p.mode === 'practice';
    const checked = p.attempt.isChecked(q.id);
    const selfMark = q.answer.mode === 'self_mark';
    const manual = q.answer.mode === 'manual';
    const actions = node('div');
    actions.className = 'v2-question-nav studio-preview-actions';
    const ready = () => current(s) && !s.busy && s.preview === p && p.questions[p.questionIndex] === q;
    const check = button(selfMark ? 'Show model answer' : manual ? 'Submit response' : 'Check', () => {
      if (!ready() || !api.canCheck()) return;
      syncPreviewAnswer(p, q);
      api.checkAnswer();
      if (!selfMark) p.attempt.markChecked(q.id);
      check.hidden = true;
      if (hints) hints.hidden = true;
      if (explain) {
        explain.hidden = false;
        if (!selfMark) explain.focus();
      }
    });
    check.className = 'btn-check';
    const api = p.renderer.renderQuestion(host, q, {images, stimuli:p.pack.stimuli || {}}, {
      questionNumber:p.questionIndex + 1, mode:complete ? 'practice' : p.mode,
      studyLayout:true, studyPlayer:true, hideControls:true, deferExplanation:true,
      response:p.attempt.getAnswer(q.id), locked:complete || checked,
      assessment:selfMark && (checked || complete) ? p.attempt.feedback(q.id).selfAssessment : null,
      onChange:() => { if (ready()) { syncPreviewAnswer(p, q); check.disabled = !api.canCheck(); } },
      onSelfMark:assessment => {
        if (!ready()) return;
        syncPreviewAnswer(p, q);
        p.attempt.selfAssess(q.id, assessment);
        p.attempt.markChecked(q.id);
        if (p.summaryStatus) p.summaryStatus.textContent = previewSummary(p);
      }
    });
    p.responseApi = api;
    const walkthrough = host.querySelector('.mq-explanation');
    const explain = q.explanation?.length && !selfMark && (!manual || complete)
      ? button('Explanation', () => {
          walkthrough.hidden = !walkthrough.hidden;
          explain.setAttribute('aria-expanded', String(!walkthrough.hidden));
        }) : null;
    if (explain) {
      explain.hidden = !complete && !checked;
      explain.setAttribute('aria-expanded', 'false');
      actions.append(explain);
    }
    const hints = !complete && !checked ? previewHints(p, q) : null;
    if (hints) actions.prepend(hints);
    if (!complete && practice && !checked) {
      check.disabled = !api.canCheck();
      actions.append(check);
    }
    if (complete || checked) api.checkAnswer();
    if (actions.childElementCount) host.append(actions);
    if (!walkthrough.hidden || explain) host.append(walkthrough);
    if (typeof openImgViewer === 'function') window.MoraDesktopUI?.mountFigures(host);
    return host;
  }
  async function previewImage(s, reload = false) {
    const p=s.preview,q=p.questions[p.questionIndex],required=questionImageIds(p,q);
    for(const id of required) {
      if(p.images[id]&&!reload)continue;
      const a=p.manifest.assets.find(a=>a.assetId===id);
      if(!a)throw Error('Preview image missing.');
      const extension={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[a.mime];
      const upload=p.byName.get(a.assetId+'.'+extension);
      if(!upload)throw Error('Preview image missing.');
      const blob=await rpc(s,'preview',{uploadId:upload.uploadId},true);assertCurrent(s);
      const url=URL.createObjectURL(blob),old=p.images[id];s.urls.push(url);p.images[id]=url;
      if(old){URL.revokeObjectURL(old);s.urls=s.urls.filter(value=>value!==old);}
    }
  }
  async function selectQuestion(s,index,reloadImage=false) {
    if(s.busy)return;
    const p=s.preview,previous=p.questions[p.questionIndex];
    if(previous?.body)syncPreviewAnswer(p,previous);
    s.busy=true;s.controller=new AbortController();p.questionIndex=index;draw(s);
    try{await previewImage(s,reloadImage);if(current(s)&&reloadImage)s.message='Image reloaded.';}catch(e){if(current(s))s.message=e.message;}
    finally{if(current(s)){s.busy=false;draw(s);}}
  }
  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();
    const section = node('section'); section.id = 'mora-curriculum-admin'; section.className = 'mora-upload-panel';
    section.append(node('h2', 'Upload content'), node('p', 'Upload and validate privately, test the exact server copy, then use the separate publication control.'));
    if (s.message) { const message = node('p', s.message); message.setAttribute('role','status'); section.append(message); }
    if (!s.plan && !s.busy && !s.embedded && !s.recoveryOnly) {
      const form = node('form'); form.className = 'ca-editor';
      const manifest = node('input'); manifest.type = 'file'; manifest.accept = '.json'; manifest.required = true;
      const files = node('input'); files.type = 'file'; files.multiple = true; files.accept = '.json,.png,.jpg,.jpeg,.webp'; files.required = true;
      const first = node('label','Manifest JSON'); first.append(manifest);
      const second = node('label','All companion files (exclude manifest.json)'); second.append(files);
      const submit = node('button','Upload and validate'); submit.type = 'submit'; submit.className = 'mora-admin-primary'; form.append(first, second, submit);
      form.addEventListener('submit', e => { e.preventDefault(); run(s, manifest.files[0], Array.from(files.files)); }); section.append(form);
    }
    if (s.plan && !s.busy && s.error) section.append(s.existingDraft
      ? button('Recheck existing draft', () => recheckExisting(s))
      : button('Retry same draft', () => run(s)));
    if (!s.busy && (s.view === 'release' || !s.embedded)) section.append(button('Find my private drafts', () => loadDrafts(s)));
    if (Array.isArray(s.drafts) && s.drafts.length && !s.busy) {
      const list = node('details'); list.className='ca-draft-list';list.open=!!s.draftsOpen;
      list.append(node('summary','My private drafts ('+s.drafts.filter(d=>!d.hidden).length+')'));
      list.addEventListener('toggle',()=>{s.draftsOpen=list.open;});
      const filter=node('label'),showHidden=node('input');showHidden.type='checkbox';showHidden.checked=!!s.showHiddenDrafts;
      showHidden.addEventListener('change',()=>{s.showHiddenDrafts=showHidden.checked;draw(s);});
      filter.append(showHidden,node('span','Show hidden drafts'));list.append(filter);
      for (const draft of s.drafts) {
        if(draft.hidden&&!s.showHiddenDrafts)continue;
        if (typeof draft.draftId !== 'string' || typeof draft.moduleKey !== 'string'
          || typeof draft.placementId !== 'string' || typeof draft.entryId !== 'string'
          || typeof draft.bucket !== 'string') continue;
        const row = node('div'); row.className = 'ca-draft-row';
        row.append(node('span', (draft.moduleLabel || draft.moduleKey) + ' / '
          + (draft.entryLabel || draft.entryId) + ' · ' + new Date(draft.createdAt).toLocaleString()
          + (draft.publicationEligible === true ? ' · eligible' : ' · private only')));
        const actions=node('div');actions.className='ca-actions';
        if(!draft.deleteAfter)actions.append(button('Select and recheck', () => recheckExisting(s, draft)));
        if(!draft.deleteAfter){const hide=button(draft.hidden?'Restore':'Hide',()=>manageDraft(s,draft,draft.hidden?'restoreDraft':'hideDraft'));hide.disabled=navigator.onLine===false;actions.append(hide);}
        if(!draft.everPublished){
          const remove=button(draft.deleteAfter?'Retry deletion':'Delete permanently',()=>manageDraft(s,draft,'deleteDraft'));
          remove.className='ca-danger';remove.disabled=navigator.onLine===false;actions.append(remove);
        }else actions.append(node('span','Published version — retained for history'));
        row.append(actions);
        list.append(row);
      }
      section.append(list);
    }
    if (s.validated && !s.busy) {
      if(s.view!=='release')section.append(button('Load verified preview', () => preview(s)));
      section.append(button('Refresh publication status', () => refreshPublication(s)));
      if (s.publication && s.view!=='test') {
        const active = s.publication.activeDraftId === s.draftId;
        section.append(node('p', active ? 'This validated version is public at revision ' + s.publication.revision + '.' : 'Current public revision: ' + s.publication.revision + '. This draft is still private.'));
        if (!active && s.publicationEligible !== false) {
          const pubBtn = button('Publish publicly', () => publishValidated(s));
          pubBtn.className = 'mora-admin-primary';
          section.append(pubBtn);
        }
        if(active&&s.gradingPending)section.append(button('Retry server grading setup',()=>publishValidated(s)));
      }
    }
    if(s.validated && s.publicationRolloutDisabled) section.append(node('p','V2 public release is paused during rollout. Private testing remains available.'));
    else if(s.validated && s.publicationEligible===false) {
      section.append(node('p','This draft is valid for private preview but is not yet eligible for public release. No content was changed.'));
      if (s.publicationReasons?.length) {
        const reasons = node('ul');
        for (const code of s.publicationReasons) reasons.append(node('li', reasonLabels[code]));
        section.append(reasons);
      } else section.append(node('p','The stored validation has no detailed reasons. Select and recheck this draft to get them.'));
    }
    if (s.busy) section.append(button('Cancel request', () => { s.controller.abort(); s.error = true; s.message = 'Stopping. Retry will reconcile completed server work.'; draw(s); }));
    if (s.plan && !s.busy && !s.embedded) section.append(button(s.existingDraft ? 'Close recovered draft' : 'New draft', () => {
      if (!window.confirm('Leave this draft? Uploaded files remain private and continue counting toward storage limits.')) return;
      s.controller.abort(); release(s); if (!s.existingDraft) sessionStorage.removeItem(s.plan.key);
      s.plan = null; s.existingDraft = false; s.draftRecord = null; s.preview = null;
      s.validated = false; s.publication = null; s.error = false; s.message = ''; draw(s);
    }));
    if (s.preview && s.view!=='release') {
      const p=s.preview,index=p.questionIndex,q=p.questions[index];
      const navigation=node('div');
      if(p.renderer){
        for(const mode of ['practice','exam']){
          const label=mode==='practice'?'Practice preview':'Exam preview';
          const control=button(label,()=>{
            if(p.mode===mode)return;
            p.mode=mode;resetPreviewAttempt(p,s.owner);s.message='Preview reset. Nothing was saved.';draw(s);
          });
          control.disabled=s.busy || p.mode===mode;navigation.append(control);
        }
        if(p.attempt.state()!=='complete'){
          const finish = button(p.mode==='exam'?'Submit preview exam':'Finish practice preview',()=>{
            syncPreviewAnswer(p,q);p.attempt.complete();s.message='Preview completed. Nothing was saved.';draw(s);
          });
          finish.disabled = s.busy;
          navigation.append(finish);
        }else{
          p.summaryStatus=node('p',previewSummary(p));p.summaryStatus.setAttribute('role','status');navigation.append(p.summaryStatus);
        }
      }
      navigation.append(node('p','Pack '+(p.packIndex+1)+' / '+p.manifest.packs.length+' · Question '+(index+1)+' / '+p.questions.length));
      for(const [label,action,disabled] of [
        ['Previous question',()=>selectQuestion(s,index-1),index===0],['Next question',()=>selectQuestion(s,index+1),index===p.questions.length-1],
        ['Previous pack',()=>preview(s,p.packIndex-1),p.packIndex===0],['Next pack',()=>preview(s,p.packIndex+1),p.packIndex===p.manifest.packs.length-1],
        ['Retry image',()=>selectQuestion(s,index,true),questionImageIds(p,q).length===0]]) {
        const b=button(label,action);b.disabled=s.busy||disabled;navigation.append(b);
      }
      section.append(navigation);
      if (s.busy) {
        p.responseApi = null;
      } else if(q.body) {
        section.append(node('p','Private preview. Answers are never saved.'),drawV2PreviewQuestion(s,p,q));
      } else {
      const rich=text=>{const n=node('div');if(window.MoraFormatting)n.innerHTML=window.MoraFormatting.html(text,true);else n.textContent=text;return n;};
      const field = node('fieldset');field.className='mora-math-scope'; field.append(node('legend', 'Question ' + (index + 1)), rich(q.text));
      if (q.context) field.append(rich(q.context));
      const ref = s.preview.manifest.questionImages[q.id];
      if (ref && s.preview.images[ref.assetId]) { const image = node('img'); image.src = s.preview.images[ref.assetId]; image.alt = ref.alt; image.style.maxWidth = '100%'; field.append(image); }
      let selected = -1;
      q.opts.forEach((opt, i) => { const label = node('label'); const input = node('input'); input.type='radio'; input.name='upload-preview-'+index; input.addEventListener('change',()=>{selected=i;}); label.append(input,rich(opt)); label.style.display='block'; field.append(label); });
      const result = node('p'); result.setAttribute('role','status');
      field.append(button('Check answer',()=>{result.textContent=selected<0?'Choose an answer.':selected===q.ans?'Correct. Nothing saved.':'Incorrect. Nothing saved.';}),result);
      if (q.exp) { const details=node('details');details.append(node('summary','Explanation'),rich(q.exp));field.append(details); }
      section.append(field);
      }
    }
    s.host.append(section);
    if (s.preview && window.MoraFormatting) window.MoraFormatting.renderMath(section);
  }
  function close() { if (active) { active.controller.abort(); release(active); active.host.replaceChildren(); active = null; } }
  function canLeave() { return !active?.busy || window.confirm('Stop this upload request and leave? You can retry the same files later.'); }
  window.MoraContentUploadAdmin = {
    openPackage({host,manifest,companions,view='test'}) {
      close();if(!allowed())return;
      active={host,owner:getUserId(),generation:generation(),controller:new AbortController(),urls:[],busy:false,embedded:true,view};
      void run(active,manifest,companions);
    },
    setView(view){if(active){active.view=view;draw(active);}},
    isBusy(){return !!active?.busy;},
    open({host,view='standalone',recoveryOnly=false}) {
      close(); if (!allowed()) return;
      active={host,owner:getUserId(),generation:generation(),controller:new AbortController(),urls:[],busy:false,view,recoveryOnly};
      if (recoveryOnly) void loadDrafts(active,false);
      else draw(active);
    },close,canLeave };
  window.addEventListener('mora-auth-ready',()=>{if(active&&!current(active))close();});
  window.addEventListener('beforeunload',e=>{if(active?.busy){e.preventDefault();e.returnValue='';}});
})();
