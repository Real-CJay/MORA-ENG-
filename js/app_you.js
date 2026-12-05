// Presentation bridge for the account island. Quiz engines and auth still own mutations.
(function () {
  'use strict';
  let active = null;
  let promptedOwner = null;
  const buckets = ['pastUnit', 'pastPaper', 'targetNormal', 'targetHard'];
  const intakeOptions = [21, 22, 23, 24];

  function moduleLocations(key) {
    const locations = new Map();
    for (const semester of getSemesters()) {
      for (const department of [null, ...(getDepartments(semester.id) || [])]) {
        for (const stream of [null, ...(department ? getStreams(semester.id, department.id) || [] : [])]) {
          const selection = { semesterId: semester.id, departmentId: department?.id, streamId: stream?.id, moduleKey: key };
          if (!getModules(selection.semesterId, selection.departmentId, selection.streamId).some(row => row.key === key)) continue;
          const resolved = resolveModuleSelection(selection);
          if (resolved) locations.set(resolved.placementId || key, { ...selection, placementId: resolved.placementId });
        }
      }
    }
    return [...locations.values()];
  }
  const moduleLocation = key => moduleLocations(key)[0];

  async function loadScope(key, current) {
    const locations = moduleLocations(key), location = locations[0];
    if (!location) return { subject: null, entries: [], texts: new Map(), complete: false };
    const authored = window.MoraCurriculum?.getModuleEntries(key, location.placementId);
    let subject = SUBJECTS[key];
    if (subject && !subject._remoteContent) {
      try { await ensureSubjectData(key); }
      catch (_) { subject = null; }
      current();
    }
    const entries = [], texts = new Map();
    const bundled = subject && !subject._remoteContent && (subject._questionsLoaded || window.MoraSubjectData?.isSubjectLoaded(key)) ? subject : null;
    const complete = locations.length === 1 && (!!authored || !!bundled);
    if (!authored?.units?.length && !authored?.papers?.length) return { subject: bundled, entries, texts, authored, location, complete };
    const groups = await Promise.all(buckets.map(bucket => publishedContentTransport('list', { placementId: location.placementId, bucket })));
    current();
    const allowed = new Map(buckets.map(bucket => [bucket, new Map((bucket === 'pastPaper' ? authored.papers : authored.units).map(row => [row.id, row.label]))]));
    for (const [i, group] of groups.entries()) {
      const bucket = buckets[i];
      if (group?.placementId !== location.placementId || group.moduleKey !== key || !Array.isArray(group.entries)) throw Error('Published inventory unavailable');
      for (const item of group.entries) {
        if (item.bucket !== bucket || !allowed.get(bucket).has(item.entryId) || !item.versionId) throw Error('Published inventory unavailable');
        entries.push({ id: item.entryId, bucket, label: allowed.get(bucket).get(item.entryId),
          placementId: location.placementId, versionId: item.versionId });
      }
    }
    if (entries.length > (window.MoraPublishedContent.maxSources || 100)) throw Error('Published inventory too large');
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(3, entries.length) }, async () => {
      while (next < entries.length) {
        current();
        const row = entries[next++];
        const pack = await window.MoraPublishedContent.loadVersion({
          moduleKey: key, placementId: location.placementId, bucket: row.bucket, entryId: row.id
        }, row.versionId, publishedContentTransport);
        try {
          current();
          Object.assign(row, window.MoraPublishedMenu.summarize(pack));
          for (const question of pack.questions) {
            if (!texts.has(question.id)) texts.set(question.id, question.body?.find(block => block.type === 'text')?.text || '');
          }
        } finally { pack.release(); }
      }
    }));
    return { subject: bundled, entries, texts, authored, location, complete };
  }

  function legacyQuestions(subject) {
    const questions = new Map();
    for (const bucket of ['pastUnit', 'pastPaper', 'allTarget']) {
      for (const q of subject?.[bucket] || []) if (!questions.has(q.id)) questions.set(q.id, q);
    }
    return questions;
  }

  function questionPreview(text, id) {
    // Text remains inert in React, including literal formulas and malformed HTML.
    return String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220) || `Saved question ${id}`;
  }

  async function readIntake(owner) {
    const { data, error } = await dbRun('student intake', () =>
      _sb.from('student_intakes').select('batch,department').eq('user_id', owner).maybeSingle());
    if (error) return { batch: null, department: null, batchAvailable: false };
    return {
      batch: data?.batch ?? null,
      department: typeof data?.department === 'string' ? data.department.trim() || null : null,
      batchAvailable: true
    };
  }

  async function saveIntake(batch, student) {
    if (!intakeOptions.includes(batch)) throw Error('Choose a valid intake batch');
    const owner = getUserId(), generation = authGeneration;
    if (!owner || (student && !isAdmin())) throw Error('Access denied');
    const { data, error } = await dbRun('save student intake', () => {
      if (owner !== getUserId() || generation !== authGeneration) throw Error('Account changed');
      return _sb.rpc('set_student_intake', { p_batch: batch, ...(student ? { p_student: student } : {}) });
    });
    if (error || !intakeOptions.includes(data) || owner !== getUserId() || generation !== authGeneration) throw Error('Intake could not be saved');
    return data;
  }

  function batchDismissed(owner, dismiss = false) {
    try {
      const key = 'mora-intake-prompt:' + owner;
      if (dismiss) localStorage.setItem(key, '1');
      return localStorage.getItem(key) === '1';
    } catch (_) { return false; }
  }

  function mount(app, screen) {
    if (!window.MoraAccount) return false;
    const owner = getUserId(), generation = authGeneration;
    if (active && active.owner === owner && active.generation === generation && active.host.isConnected) {
      active.props.ready = authReady;
      active.props.screen = screen;
      if (screen !== 'history') active.host.querySelector('[slot="attempt-review"]')?.remove();
      window.MoraAccount.mountYou(active.host, active.props);
      return true;
    }
    unmount();
    const host = document.createElement('div');
    host.className = 'mora-account';
    app.replaceChildren(host);
    const current = () => {
      if (owner !== getUserId() || generation !== authGeneration || !host.isConnected) throw Error('Study view changed');
    };
    const scopes = new Map();
    const scope = key => {
      if (!scopes.has(key)) {
        scopes.set(key, loadScope(key, current).catch(error => { scopes.delete(key); throw error; }));
      }
      return scopes.get(key);
    };
    let learning, paperTargets = new Map(), pendingReview = null;

    async function readFlags() {
      if (window._appSettings?.flags_enabled === false) return [];
      const { data, error } = await dbRun('You flags', () =>
        _sb.from('user_flags').select('subject,question_id').eq('user_id', owner).limit(1000));
      current();
      if (error || !Array.isArray(data) || data.length >= 1000) return null;
      const keys = [...new Set([...data.map(row => row.subject), ...Object.keys(SUBJECTS)])];
      const confirmed = [];
      // Existing flag sync merges both pending removals and additions before reading.
      for (const key of keys) {
        const saved = data.filter(row => row.subject === key);
        if (!saved.length && !getFlaggedIds(key).size) continue;
        await dbLoadFlags(key);
        current();
        const ids = [...getFlaggedIds(key)];
        if (!ids.length) continue;
        let inventory;
        try { inventory = await scope(key); } catch (_) { current(); }
        const bundled = legacyQuestions(inventory?.subject);
        const published = new Set(inventory?.entries.flatMap(row => row.questionIndex.map(q => q.id)));
        for (const id of ids) confirmed.push({
          subject: key, id, module: lpSubjectLabel(key),
          title: questionPreview(bundled.get(id)?.text || inventory?.texts.get(id), id),
          canPractice: !!inventory?.location && (bundled.has(id) || (!inventory.subject && published.has(id)))
        });
      }
      return confirmed;
    }

    async function load(retry) {
      current();
      if (retry) scopes.clear();
      const [snapshot, intake, flags, history] = await Promise.all([
        dbLoadLearningSnapshot(retry), readIntake(owner), readFlags(), dbLoadHistory(50)
      ]);
      current();
      learning = snapshot;
      const owned = window.MoraEnrollments?.snapshot();
      const memberships = window.MoraSemesterEnrollments?.snapshot();
      const roster = owned?.status==='ready' && memberships?.status==='ready' ? window.MoraEnrolledDashboard?.build(owned, { getSemesters,getDepartments,getStreams,getModules,
        getStatus:()=>window.MoraCurriculum?.getStatus() }, memberships) || [] : [];
      const keys = [...new Set([...roster.map(module=>module.key), ...Object.keys(snapshot.bySubject)])];
      const attempts = history.map((row, index) => {
        const key = row.module_key || row.subject;
        const label = lpSubjectLabel(key), [color,,tint] = window.MoraDesktopUI.moduleTheme(key, label);
        const total = Number(row._isV2 ? row.client_automatic_total : row.total) || 0;
        const score = Number(row._isV2 ? row.client_automatic_correct : row.score) || 0;
        const mode = { fullpaper:'Full paper', exam:'Exam', target:'Target practice' }[row.app_mode] || 'Practice';
        const review = row._isV2 && /^[a-f0-9-]{36}$/i.test(row.operation_id) ? row.operation_id : null;
        return { id:review || 'attempt-' + (row.id ?? index), title: label + ' · ' + mode, date: row.completed_at,
          score: total ? Math.round(score / total * 100) : null, fullPaper:row.app_mode==='fullpaper', review,
          manual:row.manual_total ? row.manual_completed + '/' + row.manual_total + ' written responses' : '',
          time:Number(row.time_taken || 0), assisted:row.assisted===true,
          verification:window.MoraRegrading?.label(row) || 'Device-reported',
          automatic: total ? score + '/' + total + ' correct' : 'No automatically graded score', subject: key, color, tint };
      });
      paperTargets = new Map(attempts.map(attempt=>[attempt.id,attempt]));
      return { ...intake, profile:snapshot.profile, sessions:snapshot.sessions, flags, attempts,
        papers:attempts.filter(attempt=>attempt.fullPaper),
        avatars:LEARNING_AVATARS.map(({id,label,icon,iconHtml,color,bg,group})=>({
          id,label,color,bg,style:group.toLowerCase(),
          icon:icon ?? new DOMParser().parseFromString(iconHtml,'text/html').body.textContent
        })),
        milestones:snapshot.achievements.map(row=>({ id:row.id,title:row.label||row.title||row.id,progress:row.progress,unlocked:row.unlocked })),
        modules:keys.map(id=>{
          const label=lpSubjectLabel(id), [color,,tint]=window.MoraDesktopUI.moduleTheme(id,label), stats=snapshot.bySubject[id];
          return { id,label,color,tint,accuracy:stats?.attempted>0?stats.accuracy:null,quizzes:stats?.quizzes||0 };
        }) };
    }

    async function loadModule(key) {
      const inventory = await scope(key);
      const published = inventory.entries.length > 0 || learning.homePerformance.publishedModules.includes(key);
      const count = (table, column) => dbRun('verified coverage count', () =>
        _sb.from(table).select('question_id',{ count:'exact',head:true }).eq('user_id',owner).eq(column,key));
      const [history, legacyTotal, publishedTotal] = await Promise.all([
        published ? dbLoadV2History(key) : { answers: [] },
        inventory.subject ? count('question_performance','subject') : null,
        published ? count('v2_answer_history','module_key') : null
      ]);
      current();
      const legacyRows = learning.homePerformance.rows.filter(row=>row.subject===key).length;
      const countsMatch = (!inventory.subject || legacyRows === legacyTotal?.count) &&
        (!published || (Number.isInteger(publishedTotal?.count) && history.answers?.length === publishedTotal.count));
      const historyComplete = countsMatch &&
        !learning.homePerformance.pendingModules.includes(key) && Array.isArray(history.answers) && history.answers.length < 5000;
      return window.MoraHomeModel.detail({ key, ...inventory, learning, answers:history.answers || [],
        publishedComplete:inventory.complete, historyComplete });
    }

    async function loadSmart() {
      const results = await Promise.allSettled(Object.keys(learning.bySubject).map(async key => {
        const inventory = await scope(key);
        current();
        if (!inventory.complete) throw Error('Inventory unavailable');
        const subject = inventory.subject, legacy = [...legacyQuestions(subject).values()];
        const history = inventory.entries.length ? await dbLoadV2History(key) : { answers: [] };
        current();
        if (history.answers.length >= 5000 || !learning.homePerformance.complete) throw Error('History incomplete');
        const legacyProgress = Object.fromEntries(learning.homePerformance.rows.filter(row => row.subject === key).map(row =>
          [row.question_id, { completed:row.correct_count + row.incorrect_count > 0, automatic:true, correct:row.correct_count > 0 }]));
        const publishedProgress = window.MoraPublishedMenu.progress(inventory.entries, history.answers);
        await window.MoraSmart.prepare(legacy);
        await window.MoraSmart.load(key);
        current();
        if (window.MoraSmart.snapshot(key).status !== 'ready') throw Error('Smart Practice unavailable');
        const practice = new Set(['pastUnit','allTarget'].flatMap(bucket=>(subject?.[bucket]||[]).map(q=>q.id)));
        const groups = subject ? Object.entries(subject.units || {}).map(([unit,label])=>({
          unitKey:Number(unit), label, legacy:true,
          questions:legacy.filter(q=>practice.has(q.id)&&(q.unitKeys||[q.unit]).includes(Number(unit)))
        })) : window.MoraPublishedMenu.unitGroups(inventory.entries, inventory.authored, buckets).map(group=>({
          ...group, questions:window.MoraPublishedMenu.index(group.sources,[group.unitKey])
        }));
        return groups.flatMap(group => {
          const priority = window.MoraSmart.topicPriority(key, group.questions,
            group.legacy?legacyProgress:publishedProgress, group.legacy?window.MoraSmart.version:q=>q.versionId);
          return priority?.misses ? [{ subject:key,module:lpSubjectLabel(key),unit:group.unitKey,title:group.label,
            priority:priority.weight,misses:priority.misses,correct:priority.correct }] : [];
        });
      }));
      current();
      return { complete:results.every(result=>result.status==='fulfilled'),topics:results.flatMap(result=>result.status==='fulfilled'?result.value:[])
        .sort((a,b)=>b.priority-a.priority||b.misses-a.misses||a.title.localeCompare(b.title)) };
    }

    function openPaper(id) {
      current();
      pendingReview = id;
      navigateDesktopPage('history');
    }

    function showResponses(id) {
      current();
      if (state.screen !== 'history') return;
      const attempt = paperTargets.get(id);
      if (!attempt?.review) return;
      host.querySelector('[slot="attempt-review"]')?.remove();
      releaseV2HistoryEntries();
      const panel = document.createElement('section');
      panel.slot = 'attempt-review';
      const heading = document.createElement('h3');
      heading.textContent = 'Saved responses';
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'v2-history-review-btn';
      trigger.dataset.v2HistoryReview = attempt.review;
      trigger.textContent = 'Reload saved responses';
      const detail = document.createElement('div');
      detail.className = 'v2-history-detail';
      detail.dataset.v2HistoryDetail = attempt.review;
      detail.setAttribute('aria-live','polite');
      panel.append(heading,trigger,detail);
      host.append(panel);
      trigger.click();
      panel.scrollIntoView({ block:'nearest' });
    }

    const props = { owner, screen, ready:authReady, load, loadSmart, loadModule, setBatch:batch=>{current();return saveIntake(batch);},
      batchPromptDismissed:batchDismissed(owner),dismissBatchPrompt:()=>batchDismissed(owner,true),
      clearFlag:(key,id)=>{current();if(isFlagged(key,id))toggleFlag(key,id);},
      practiceFlags:(key,id)=>{current();startYouPractice(moduleLocation(key),{flagged:true,id});},
      practiceTopic:(key,unit)=>{current();startYouPractice(moduleLocation(key),{smart:true,unitKey:unit});},
      openPaper, showResponses, takeReview:()=>{const id=pendingReview;pendingReview=null;return id;},
      updateProfile:patch=>{current();return updateProfileSetting(patch,true);},
      uploadAvatar:input=>{current();return uploadProfileAvatar(input,true);},
      exportRecovery:()=>{current();return downloadProgressRecovery();},
      navigate:navigateDesktopPage,signIn:()=>showAuthModal('login') };
    active = { host, owner, generation, props };
    window.MoraAccount.mountYou(host, props);
    return true;
  }

  function unmount() {
    if (!active) return;
    window.MoraAccount?.unmount(active.host);
    active = null;
  }

  function promptIntake() {
    const owner = getUserId(), generation = authGeneration;
    if (!owner || owner === promptedOwner || batchDismissed(owner)) return;
    promptedOwner = owner;
    readIntake(owner).then(({batch,batchAvailable}) => {
      if (state.screen !== 'landing' || owner !== getUserId() || generation !== authGeneration ||
          document.getElementById('authModal') || document.querySelector('dialog[open]')) return;
      if (batchAvailable && batch === null) intakeDialog(null,'',true);
    }).catch(() => {});
  }

  function intakeDialog(student = null, name = '', skippable = false) {
    document.querySelector('.mora-intake-dialog')?.remove();
    const dialog = document.createElement('dialog');
    dialog.className = 'mora-study-setup mora-intake-dialog';
    dialog.setAttribute('aria-label', student ? 'Correct intake batch' : 'Choose your intake batch');
    dialog.innerHTML = `<form><div class="mora-study-setup-head"><h2>${student?'Correct intake batch':'Choose your intake batch'}</h2>
      <button type="button" aria-label="Close" data-intake-close>×</button></div>
      <label>${student?lpEscape(name):'Your intake batch'} <select name="batch" required><option value="">Choose a batch</option>
      ${intakeOptions.map(batch=>`<option value="${batch}">Batch ${batch}</option>`).join('')}</select></label>
      <p role="status" data-intake-status></p><div class="mora-study-setup-actions">
      ${skippable?'<button type="button" data-intake-close>Skip for now</button>':''}<button type="submit">Save batch</button></div></form>`;
    document.body.append(dialog);
    const owner = getUserId();
    for (const button of dialog.querySelectorAll('[data-intake-close]')) button.onclick = () => dialog.close();
    dialog.addEventListener('close', () => {
      if (skippable) batchDismissed(owner,true);
      dialog.remove();
    }, { once:true });
    dialog.querySelector('form').onsubmit = async event => {
      event.preventDefault();
      const button=dialog.querySelector('[type=submit]'), status=dialog.querySelector('[data-intake-status]');
      button.disabled=true;
      try {
        const batch=await saveIntake(Number(event.currentTarget.elements.batch.value), student);
        if (dialog.open) dialog.close();
        showAuthToast(`Batch ${batch} saved`);
        if (!student) renderApp();
      } catch (_) {
        status.textContent='Could not save intake batch. Check your connection and permissions, then retry.';
      } finally { button.disabled=false; }
    };
    dialog.showModal();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-admin-intake-user]');
    if (button && isAdmin()) intakeDialog(button.dataset.adminIntakeUser, button.dataset.adminIntakeName);
  });
  window.MoraYou = Object.freeze({ mount,unmount,intakeDialog,promptIntake });
})();
