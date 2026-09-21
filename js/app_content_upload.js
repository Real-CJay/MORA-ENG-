(function () {
  'use strict';
  let active = null;
  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId();
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() && s.owner === getUserId() && s.generation === generation();
  const node = (tag, text) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; return e; };
  function button(text, action) { const b = node('button', text); b.type = 'button'; b.addEventListener('click', action); return b; }
  function assertCurrent(s) { if (!current(s) || s.controller.signal.aborted) throw new DOMException('Upload cancelled', 'AbortError'); }
  async function hash(file) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer())), x => x.toString(16).padStart(2, '0')).join(''); }
  async function rpc(s, action, payload, binary) {
    assertCurrent(s);
    if (!navigator.onLine) throw new Error('Offline. Reconnect and use Retry.');
    // auth.js declares a classic-script lexical binding, not window._sb.
    const { data, error } = await _sb.auth.getSession();
    assertCurrent(s);
    if (error || !data.session?.access_token || data.session.user.id !== s.owner) throw new Error('Sign in again before uploading.');
    const response = await fetch(SUPABASE_URL + '/functions/v1/content-upload', {
      method: 'POST', signal: s.controller.signal,
      headers: { Authorization: 'Bearer ' + data.session.access_token, apikey: SUPABASE_ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload })
    });
    assertCurrent(s);
    if (!response.ok) { const result = await response.json().catch(() => ({})); const error = new Error(result.error || 'Upload service unavailable.'); error.code = result.error; throw error; }
    const result = binary ? await response.blob() : await response.json(); assertCurrent(s); return result;
  }
  function release(s) { for (const url of s.urls) URL.revokeObjectURL(url); s.urls = []; }
  function notify(s, message) { if (current(s)) { s.message = message; draw(s); } }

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
    const key = 'mora-upload-receipt-v1:' + s.owner + ':' + fingerprint;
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
    const response = await fetch(slot.putUrl, { method: 'PUT', body: file, headers: slot.putHeaders, signal: s.controller.signal });
    assertCurrent(s);
    // A lost PUT response can leave an immutable object already present.
    if (!response.ok && response.status !== 412) throw new Error('File transfer interrupted. Use Retry.');
    await rpc(s, 'complete', { uploadId: slot.uploadId });
  }
  async function run(s, manifestFile, companions) {
    if (s.busy || !current(s)) return;
    s.busy = true; s.error = false; s.validated = false; s.publication = null; s.controller = new AbortController(); release(s); s.preview = null;
    notify(s, 'Preparing upload…');
    try {
      if (!s.plan) await prepare(s, manifestFile, companions);
      const p = s.plan;
      const draft = await rpc(s, 'begin', { operationId: p.receipt.operationId, moduleKey: p.template.moduleKey });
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
      try { s.publication = await rpc(s, 'publishStatus', { moduleKey: p.template.moduleKey }); }
      catch (_) { s.publication = null; }
      notify(s, s.publication ? 'Validated. Preview and test it, then publish explicitly when ready.' : 'Validated. Preview is ready; publication status is temporarily unavailable.');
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
      assertCurrent(s); s.preview = { manifest, questions:JSON.parse(await blob.text()).questions, images:{}, packIndex, questionIndex:0, byName };
      await previewImage(s);
    } catch (e) { if (current(s)) { release(s); s.message = e.message; } }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function refreshPublication(s) {
    if (s.busy || !s.validated) return;
    s.busy = true; s.controller = new AbortController(); draw(s);
    try {
      s.publication = await rpc(s, 'publishStatus', { moduleKey: s.plan.template.moduleKey });
      s.message = 'Publication status refreshed.';
    } catch (error) { if (current(s)) s.message = error.message; }
    finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function publishValidated(s) {
    if (s.busy || !s.validated || !s.publication) return;
    if (!window.confirm('Publish this exact validated version publicly? Existing students will not load it until Stage 12.4 delivery is enabled.')) return;
    const receipt = s.plan.receipt;
    if (!receipt.publication || receipt.publication.draftId !== s.draftId || receipt.publication.expectedRevision !== s.publication.revision) {
      receipt.publication = { operationId: crypto.randomUUID(), draftId: s.draftId, expectedRevision: s.publication.revision };
      sessionStorage.setItem(s.plan.key, JSON.stringify(receipt));
    }
    s.busy = true; s.controller = new AbortController(); draw(s);
    try {
      const p = receipt.publication;
      const result = await rpc(s, 'publish', { draftId: p.draftId, operationId: p.operationId, expectedRevision: p.expectedRevision });
      s.publication = await rpc(s, 'publishStatus', { moduleKey: s.plan.template.moduleKey });
      s.message = 'Published revision ' + result.revision + '. Previous versions remain available for recovery.';
    } catch (error) {
      if (current(s) && error.code === 'CONTENT_PUBLICATION_CONFLICT') {
        try { s.publication = await rpc(s, 'publishStatus', { moduleKey: s.plan.template.moduleKey }); } catch (_) {}
        receipt.publication = null; sessionStorage.setItem(s.plan.key, JSON.stringify(receipt));
        s.message = 'Publication changed elsewhere. Review the refreshed version before publishing again.';
      } else if (current(s)) s.message = error.message;
    } finally { if (current(s)) { s.busy = false; draw(s); } }
  }
  async function previewImage(s) {
    const p=s.preview, ref=p.manifest.questionImages[p.questions[p.questionIndex].id];
    if(!ref || p.images[ref.assetId])return;
    const a=p.manifest.assets.find(a=>a.assetId===ref.assetId), extension={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[a.mime];
    const blob=await rpc(s,'preview',{uploadId:p.byName.get(a.assetId+'.'+extension).uploadId},true);assertCurrent(s);
    const url=URL.createObjectURL(blob);s.urls.push(url);p.images[a.assetId]=url;
  }
  async function selectQuestion(s,index) {
    if(s.busy)return;s.busy=true;s.controller=new AbortController();s.preview.questionIndex=index;draw(s);
    try{await previewImage(s);}catch(e){if(current(s))s.message=e.message;}
    finally{if(current(s)){s.busy=false;draw(s);}}
  }
  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();
    const section = node('section'); section.id = 'mora-curriculum-admin';
    section.append(node('h2', 'Upload content'), node('p', 'Upload and validate privately, test the exact server copy, then use the separate publication control.'));
    if (s.message) { const message = node('p', s.message); message.setAttribute('role','status'); section.append(message); }
    if (!s.plan && !s.busy) {
      const form = node('form'); form.className = 'ca-editor';
      const manifest = node('input'); manifest.type = 'file'; manifest.accept = '.json'; manifest.required = true;
      const files = node('input'); files.type = 'file'; files.multiple = true; files.accept = '.json,.png,.jpg,.jpeg,.webp'; files.required = true;
      const first = node('label','Manifest JSON'); first.append(manifest);
      const second = node('label','All companion files (exclude manifest.json)'); second.append(files);
      const submit = node('button','Upload and validate'); submit.type = 'submit'; form.append(first, second, submit);
      form.addEventListener('submit', e => { e.preventDefault(); run(s, manifest.files[0], Array.from(files.files)); }); section.append(form);
    }
    if (s.plan && !s.busy && s.error) section.append(button('Retry same draft', () => run(s)));
    if (s.validated && !s.busy) {
      section.append(button('Load verified preview', () => preview(s)));
      section.append(button('Refresh publication status', () => refreshPublication(s)));
      if (s.publication) {
        const active = s.publication.activeDraftId === s.draftId;
        section.append(node('p', active ? 'This validated version is public at revision ' + s.publication.revision + '.' : 'Current public revision: ' + s.publication.revision + '. This draft is still private.'));
        if (!active) section.append(button('Publish publicly', () => publishValidated(s)));
      }
    }
    if (s.busy) section.append(button('Cancel request', () => { s.controller.abort(); s.error = true; s.message = 'Stopping. Retry will reconcile completed server work.'; draw(s); }));
    if (s.plan && !s.busy) section.append(button('New draft', () => {
      if (!window.confirm('Leave this draft? Uploaded files remain private and continue counting toward storage limits.')) return;
      s.controller.abort(); release(s); sessionStorage.removeItem(s.plan.key); s.plan = null; s.preview = null; s.validated = false; s.publication = null; s.error = false; s.message = ''; draw(s);
    }));
    if (s.preview) {
      const p=s.preview,index=p.questionIndex,q=p.questions[index];
      const navigation=node('div');
      navigation.append(node('p','Pack '+(p.packIndex+1)+' / '+p.manifest.packs.length+' · Question '+(index+1)+' / '+p.questions.length));
      for(const [label,action,disabled] of [
        ['Previous question',()=>selectQuestion(s,index-1),index===0],['Next question',()=>selectQuestion(s,index+1),index===p.questions.length-1],
        ['Previous pack',()=>preview(s,p.packIndex-1),p.packIndex===0],['Next pack',()=>preview(s,p.packIndex+1),p.packIndex===p.manifest.packs.length-1],
        ['Retry image',()=>selectQuestion(s,index),!p.manifest.questionImages[q.id]]]) {
        const b=button(label,action);b.disabled=s.busy||disabled;navigation.append(b);
      }
      section.append(navigation);
      const field = node('fieldset'); field.append(node('legend', 'Question ' + (index + 1)), node('p', q.text));
      if (q.context) field.append(node('p',q.context));
      const ref = s.preview.manifest.questionImages[q.id];
      if (ref && s.preview.images[ref.assetId]) { const image = node('img'); image.src = s.preview.images[ref.assetId]; image.alt = ref.alt; image.style.maxWidth = '100%'; field.append(image); }
      let selected = -1;
      q.opts.forEach((opt, i) => { const label = node('label'); const input = node('input'); input.type='radio'; input.name='upload-preview-'+index; input.addEventListener('change',()=>{selected=i;}); label.append(input,document.createTextNode(opt)); label.style.display='block'; field.append(label); });
      const result = node('p'); result.setAttribute('role','status');
      field.append(button('Check answer',()=>{result.textContent=selected<0?'Choose an answer.':selected===q.ans?'Correct. Nothing saved.':'Incorrect. Nothing saved.';}),result);
      if (q.exp) { const details=node('details');details.append(node('summary','Explanation'),node('p',q.exp));field.append(details); }
      section.append(field);
    }
    s.host.append(section);
    if (s.preview && typeof renderMathInElement === 'function') renderMathInElement(section,{throwOnError:false,delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}]});
  }
  function close() { if (active) { active.controller.abort(); release(active); active.host.replaceChildren(); active = null; } }
  function canLeave() { return !active?.busy || window.confirm('Stop this upload request and leave? You can retry the same files later.'); }
  window.MoraContentUploadAdmin = { open({host}) { close(); if (!allowed()) return; active={host,owner:getUserId(),generation:generation(),controller:new AbortController(),urls:[],busy:false};draw(active); },close,canLeave };
  window.addEventListener('mora-auth-ready',()=>{if(active&&!current(active))close();});
  window.addEventListener('beforeunload',e=>{if(active?.busy){e.preventDefault();e.returnValue='';}});
})();
