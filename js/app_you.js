// Presentation bridge for the account island. Quiz engines and auth still own mutations.
(function () {
  'use strict';
  let active = null;
  let promptedOwner = null;
  let intakeTableMissing = false;
  let pendingIntake = null;
  let cachedIntake = null;
  let cachedYouData = null;
  const intakeMissingKey = () => typeof SUPABASE_URL === 'string' && SUPABASE_URL ? 'mora_unapplied_intake_v1:' + SUPABASE_URL : '';
  const buckets = ['pastUnit', 'pastPaper', 'targetNormal', 'targetHard'];
  const intakeOptions = [21, 22, 23, 24, 25];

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

  function extractV2PreviewText(question, fallbackLabel) {
    const blocks = Array.isArray(question?.body) ? question.body : [];
    const textBlocks = blocks
      .filter(block => block && block.type === 'text')
      .map(block => String(block.value ?? block.text ?? '').trim())
      .filter(Boolean);
    const nonGiven = textBlocks.filter(text => !/^given\s*:/i.test(text));
    const chosen = (nonGiven.length ? nonGiven : textBlocks).join(' ').trim();
    if (chosen) return chosen;
    const mathBlock = blocks.find(block => block && block.type === 'math' && String(block.value ?? block.latex ?? '').trim());
    if (mathBlock) return String(mathBlock.value ?? mathBlock.latex ?? '').trim();
    return fallbackLabel ? `${fallbackLabel} question` : '';
  }

  async function loadScope(key, current, location = moduleLocation(key)) {
    const locations = moduleLocations(key);
    if (!location) return { subject: null, entries: [], texts: new Map(), complete: false };
    const authored = window.MoraCurriculum?.getModuleEntries(key, location.placementId);
    const hasBundled = typeof hasBundledSubjectQuestions === 'function'
      ? hasBundledSubjectQuestions(key)
      : Boolean(SUBJECTS[key] && !SUBJECTS[key]._remoteContent);
    let subject = hasBundled ? SUBJECTS[key] : null;
    if (subject && !subject._remoteContent) {
      try { await ensureSubjectData(key); }
      catch (_) { subject = null; }
      current();
    }
    const entries = [], texts = new Map();
    const bundled = subject && !subject._remoteContent && (subject._questionsLoaded || window.MoraSubjectData?.isSubjectLoaded(key)) &&
      (typeof hasBundledSubjectQuestions !== 'function' || hasBundledSubjectQuestions(key)) ? subject : null;
    const complete = locations.length === 1 && (!!authored || !!bundled);
    const localBlocked = window.location?.protocol === 'http:' && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
      typeof SUPABASE_URL === 'string' && /^https:\/\//.test(SUPABASE_URL) && /[?&]remoteContent=0(?:&|$)/.test(window.location.search || '');
    if (!authored?.units?.length && !authored?.papers?.length || (localBlocked && bundled)) return { subject: bundled, entries, texts, authored, location, complete };
    const groups = typeof publishedContentTransport.listPlacement === 'function'
      ? await publishedContentTransport.listPlacement(location.placementId, buckets)
      : await Promise.all(buckets.map(bucket => publishedContentTransport('list', { placementId: location.placementId, bucket })));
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
        const scope = {
          project: typeof SUPABASE_URL === 'undefined' ? undefined : SUPABASE_URL,
          moduleKey: key, placementId: location.placementId, bucket: row.bucket, entryId: row.id
        };
        if (typeof window.MoraPublishedMenu?.loadVersionSummary === 'function') {
          const summary = await window.MoraPublishedMenu.loadVersionSummary(scope, row.versionId, publishedContentTransport);
          current();
          row.questionCount = summary.questionCount;
          row.questionIndex = summary.questionIndex;
          for (const question of summary.questionIndex || []) {
            if (!texts.has(question.id)) {
              const preview = summary.previewTexts?.[question.id] || (row.label ? `${row.label} question` : '');
              if (preview) texts.set(question.id, preview);
            }
          }
        } else {
          const pack = await window.MoraPublishedContent.loadVersion(scope, row.versionId, publishedContentTransport);
          try {
            current();
            Object.assign(row, window.MoraPublishedMenu.summarize(pack));
            for (const question of pack.questions) {
              if (!texts.has(question.id)) texts.set(question.id, extractV2PreviewText(question, row.label));
            }
          } finally { pack.release(); }
        }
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
    const key = intakeMissingKey();
    let storedMissing = false;
    try { storedMissing = Boolean(key && sessionStorage.getItem(key) === '1'); } catch (_) {}
    if (intakeTableMissing || storedMissing) {
      intakeTableMissing = true;
      return { batch: null, department: null, batchAvailable: false };
    }
    if (pendingIntake?.owner === owner) return pendingIntake.promise;
    const generation = typeof authGeneration === 'number' ? authGeneration : 0;
    const promise = (async () => {
      const { data, error } = await _sb.from('student_intakes').select('batch,department').eq('user_id', owner).maybeSingle();
      if (error) {
        if (error.code === 'PGRST205' || /student_intakes|schema cache/i.test(String(error.message || ''))) {
          intakeTableMissing = true;
          try { if (key) sessionStorage.setItem(key, '1'); } catch (_) {}
        } else {
          dbWarnOnce?.('student intake', error);
        }
        return { batch: null, department: null, batchAvailable: false };
      }
      const value = {
        batch: data?.batch ?? null,
        department: typeof data?.department === 'string' ? data.department.trim() || null : null,
        batchAvailable: true
      };
      if (owner === getUserId() && generation === authGeneration) {
        cachedIntake = { owner, generation, value };
      }
      return value;
    })().finally(() => {
      if (pendingIntake?.promise === promise) pendingIntake = null;
    });
    pendingIntake = { owner, promise };
    return promise;
  }

  async function saveIntake(batch, student) {
    if (!intakeOptions.includes(batch)) throw Error('Choose a valid intake batch');
    const owner = getUserId(), generation = authGeneration;
    if (!owner || (student && !isAdmin())) throw Error('Access denied');
    const { data, error } = await dbRun('save student intake', () => {
      if (owner !== getUserId() || generation !== authGeneration) throw Error('Account changed');
      return _sb.rpc('set_student_intake', { p_batch: batch, ...(student ? { p_student: student } : {}) });
    });
    if (error) {
      if (error.code === 'PGRST202' || error.code === 'PGRST205' || /set_student_intake|student_intakes|schema cache/i.test(String(error.message || ''))) {
        throw Error('Batch setup needs the student_intakes Supabase migration to be applied first.');
      }
      throw Error('Intake could not be saved');
    }
    if (!intakeOptions.includes(data) || owner !== getUserId() || generation !== authGeneration) throw Error('Intake could not be saved');
    intakeTableMissing = false;
    try { const k = intakeMissingKey(); if (k) sessionStorage.removeItem(k); } catch (_) {}
    if (!student && owner === getUserId() && generation === authGeneration) {
      cachedIntake = {
        owner,
        generation,
        value: {
          batch: data,
          department: cachedIntake?.owner === owner && cachedIntake.generation === generation ? cachedIntake.value.department : null,
          batchAvailable: true
        }
      };
      if (cachedYouData?.owner === owner && cachedYouData.generation === generation) {
        cachedYouData = { ...cachedYouData, data: { ...cachedYouData.data, batch: data, batchAvailable: true } };
      }
    }
    return data;
  }

  function buildAvatarsList() {
    if (typeof LEARNING_AVATARS === 'undefined' || !Array.isArray(LEARNING_AVATARS)) return [];
    return LEARNING_AVATARS.map(({id,label,icon,iconHtml,color,bg,group})=>({
      id,label,color,bg,style:String(group||'').toLowerCase(),
      icon:icon ?? (typeof DOMParser === 'function' ? new DOMParser().parseFromString(iconHtml || '','text/html').body.textContent : '')
    }));
  }

  function buildSnapshotProjection(snapshot) {
    const owned = window.MoraEnrollments?.snapshot();
    const memberships = window.MoraSemesterEnrollments?.snapshot();
    const roster = owned?.status==='ready' && memberships?.status==='ready' ? window.MoraEnrolledDashboard?.build(owned, { getSemesters,getDepartments,getStreams,getModules,
      getStatus:()=>window.MoraCurriculum?.getStatus() }, memberships) || [] : [];
    const bySubject = snapshot?.bySubject || {};
    const keys = [...new Set([...roster.map(module=>module.key), ...Object.keys(bySubject)])];
    return {
      profile: lpProfileAppearance(snapshot?.profile),
      sessions: Array.isArray(snapshot?.sessions) ? snapshot.sessions : [],
      avatars: buildAvatarsList(),
      milestones: (snapshot?.achievements || []).map(row=>({ id:row.id,title:row.label||row.title||row.id,progress:row.progress,unlocked:row.unlocked })),
      modules: keys.map(id=>{
        const label=lpSubjectLabel(id), [color,,tint]=window.MoraDesktopUI.moduleTheme(id,label), stats=bySubject[id];
        return { id,label,color,tint,accuracy:stats?.attempted>0?stats.accuracy:null,quizzes:stats?.quizzes||0 };
      })
    };
  }

  function buildInitialYouData(owner, generation, screen) {
    if (!owner || !authReady) return null;
    const liveSnap = typeof _learningSnapshotCache !== 'undefined' ? _learningSnapshotCache : null;
    const cached = cachedYouData && cachedYouData.owner === owner && cachedYouData.generation === generation ? cachedYouData : null;
    if (cached) {
      if (liveSnap && liveSnap !== cached.snapshotRef && typeof lpProfileAppearance === 'function' && window.MoraDesktopUI?.moduleTheme) {
        return { ...cached.data, ...buildSnapshotProjection(liveSnap) };
      }
      return cached.data;
    }
    if (screen === 'history') return null;
    if (!liveSnap || typeof lpProfileAppearance !== 'function' || typeof lpSubjectLabel !== 'function' || !window.MoraDesktopUI?.moduleTheme) return null;
    const intake = cachedIntake && cachedIntake.owner === owner && cachedIntake.generation === generation
      ? cachedIntake.value
      : { batch: null, department: null, batchAvailable: false };
    return { ...intake, ...buildSnapshotProjection(liveSnap), flags: [], attempts: [], papers: [] };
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
    if (!owner || (cachedYouData && (cachedYouData.owner !== owner || cachedYouData.generation !== generation))) {
      cachedYouData = null;
    }
    if (!owner || (cachedIntake && (cachedIntake.owner !== owner || cachedIntake.generation !== generation))) {
      cachedIntake = null;
    }
    if (active && active.owner === owner && active.generation === generation && active.host.isConnected) {
      active.props.ready = authReady;
      active.props.screen = screen;
      active.props.initialData = buildInitialYouData(owner, generation, screen);
      active.host.classList.toggle('mora-account-settings', Boolean(owner && screen === 'profile'));
      if (screen !== 'history') active.host.querySelector('[slot="attempt-review"]')?.remove();
      window.MoraAccount.mountYou(active.host, active.props);
      return true;
    }
    unmount();
    const host = document.createElement('div');
    host.className = 'mora-account';
    host.classList.toggle('mora-account-settings', Boolean(owner && screen === 'profile'));
    app.replaceChildren(host);
    const current = () => {
      if (owner !== getUserId() || generation !== authGeneration || !host.isConnected) throw Error('Study view changed');
    };
    const scopes = new Map(), flagLocations = new Map();
    const scope = key => {
      if (!scopes.has(key)) {
        scopes.set(key, loadScope(key, current).catch(error => { scopes.delete(key); throw error; }));
      }
      return scopes.get(key);
    };
    let learning = (owner && authReady && typeof _learningSnapshotCache !== 'undefined' && _learningSnapshotCache) ? _learningSnapshotCache : null;
    let paperTargets = new Map(), pendingReview = null;

    async function syncFlagKeys() {
      if (window._appSettings?.flags_enabled === false) return [];
      const { data, error } = await dbRun('You flags', () =>
        _sb.from('user_flags').select('subject,question_id').eq('user_id', owner).limit(1000));
      current();
      if (error || !Array.isArray(data) || data.length >= 1000) return null;
      const localKeys = [];
      try {
        const prefix = `mora_flags_v2_${owner}:`;
        for (let i = 0; i < localStorage.length; i++) {
          const storageKey = localStorage.key(i);
          if (storageKey && storageKey.startsWith(prefix)) localKeys.push(storageKey.slice(prefix.length));
        }
      } catch (_) {}
      const keys = [...new Set([...data.map(row => row.subject), ...localKeys, ...Object.keys(SUBJECTS)])];
      const activeKeys = keys.filter(key => data.some(row => row.subject === key) || getFlaggedIds(key).size > 0);
      // Sync all flagged subjects in parallel so flag reconciliation never stalls sequentially.
      await Promise.all(activeKeys.map(key => dbLoadFlags(key)));
      current();
      return activeKeys.map(key => ({ key, ids: [...getFlaggedIds(key)] })).filter(group => group.ids.length > 0);
    }

    // Fast metadata-only flag stubs (zero published pack downloads) so History, Streaks,
    // Milestones, and Settings render immediately without waiting on V2 content packs.
    async function readFlagStubs() {
      const groups = await syncFlagKeys();
      if (groups === null) return null;
      const confirmed = [];
      flagLocations.clear();
      for (const { key, ids } of groups) {
        const subject = SUBJECTS[key] && !SUBJECTS[key]._remoteContent &&
          (SUBJECTS[key]._questionsLoaded || window.MoraSubjectData?.isSubjectLoaded(key)) ? SUBJECTS[key] : null;
        const bundled = legacyQuestions(subject);
        const location = moduleLocation(key);
        const destinations = new Map();
        if (location) {
          for (const id of ids) if (bundled.has(id)) destinations.set(id, location);
        }
        flagLocations.set(key, destinations);
        for (const id of ids) {
          const bundledQuestion = bundled.get(id);
          confirmed.push({
            subject: key, id, module: lpSubjectLabel(key),
            title: bundledQuestion ? questionPreview(bundledQuestion.text, id) : '',
            canPractice: destinations.has(id),
            previewPending: !bundledQuestion
          });
        }
      }
      return confirmed;
    }

    async function readFlags(withPreview = true) {
      const groups = await syncFlagKeys();
      if (groups === null) return null;
      const confirmed = [];
      if (withPreview) flagLocations.clear();
      if (!withPreview) {
        for (const { key, ids } of groups) {
          for (const id of ids) confirmed.push({ subject: key, id });
        }
        return confirmed;
      }
      // Existing flag sync merges both pending removals and additions before reading.
      for (const { key, ids } of groups) {
        let inventory;
        try { inventory = await scope(key); } catch (_) { current(); }
        const bundled = legacyQuestions(inventory?.subject);
        // Absence from a delivery snapshot is never proof of retirement.
        const matches = new Map();
        const collect = source => {
          if (!source?.location) return;
          for (const entry of source.entries) for (const question of entry.questionIndex) {
            if (!matches.has(question.id)) matches.set(question.id, source);
          }
        };
        collect(inventory);
        for (const location of moduleLocations(key).slice(1)) {
          if (ids.every(id => bundled.has(id) || matches.has(id))) break;
          try { collect(await loadScope(key, current, location)); } catch (_) { current(); }
        }
        const destinations = new Map();
        flagLocations.set(key, destinations);
        for (const id of ids) {
          const source = matches.get(id) || (bundled.has(id) ? inventory : null);
          if (source?.location) destinations.set(id, source.location);
          confirmed.push({
            subject: key, id, module: lpSubjectLabel(key),
            title: questionPreview(bundled.get(id)?.text || source?.texts.get(id), id),
            canPractice: destinations.has(id),
            previewPending: false
          });
        }
      }
      return confirmed;
    }

    function readSettingsAccount() {
      const identity = authUser?.identities?.find(row => row.provider === 'google');
      const semesters = window.MoraSemesterEnrollments?.snapshot();
      const ids = semesters?.status === 'ready' ? [...new Set((semesters.records || []).map(row => row.semester_id))] : [];
      const semester = ids.length === 1 ? /^sem([1-8])$/i.exec(ids[0]) : null;
      return { email:authUser?.email || '', googleConnected:Boolean(identity), googleOnly:Boolean(identity && authUser.identities.length === 1), googleEmail:identity?.identity_data?.email || identity?.email,
        semester:semester ? 'Semester ' + semester[1] : '' };
    }

    function settingsAuth(work) {
      return runAuthMutation(async () => {
        current();
        if (!owner) throw Error('Sign in to manage your account.');
        return work();
      });
    }

    function updateSettingsEmail(email) {
      return settingsAuth(async () => {
        const cleanEmail = String(email || '').trim().toLowerCase();
        if (typeof UOM_EMAIL_RE !== 'undefined' && !UOM_EMAIL_RE.test(cleanEmail)) {
          const [statusRes, allowRes] = await Promise.all([
            _sb.rpc('uom_verification_status').catch(() => ({ data: null })),
            _sb.rpc('can_signup_with_email', { p_email: cleanEmail }).catch(() => ({ data: false }))
          ]);
          current();
          const method = statusRes?.data?.method;
          const keepVerified = allowRes?.data === true || method === 'uom_code' || method === 'admin' || method === 'allowlist';
          if (!keepVerified) {
            throw Error('Keep a @uom.lk university email on this account so your student verification stays active.');
          }
        }
        const { data, error } = await _sb.auth.updateUser({email: cleanEmail}, {emailRedirectTo:location.origin + '/'});
        current();
        if (error) throw Error(_friendlyAuthError(error));
        if (data?.user?.id === owner) setAuthUser(data.user);
        return data?.user?.email !== cleanEmail;
      });
    }

    function changeSettingsPassword(currentPassword, password) {
      return settingsAuth(async () => {
        const { error } = await _sb.auth.updateUser({current_password:currentPassword,password});
        current();
        if (error) throw Error(_friendlyAuthError(error));
      });
    }

    function toggleSettingsGoogle() {
      return settingsAuth(async () => {
        const { data, error } = await _sb.auth.getUser();
        current();
        if (error || data?.user?.id !== owner) throw Error('Could not verify your sign-in methods. Try again.');
        const identities = data.user.identities || [];
        const google = identities.find(row => row.provider === 'google');
        if (google) {
          if (identities.length < 2) throw Error('Add another sign-in method before disconnecting Google.');
          const { error:unlinkError } = await _sb.auth.unlinkIdentity(google);
          current();
          if (unlinkError) throw Error(_friendlyAuthError(unlinkError));
          setAuthUser({...data.user,identities:identities.filter(row => row !== google)});
          return false;
        }
        const { data:link, error:linkError } = await _sb.auth.linkIdentity({
          provider:'google', options:{redirectTo:location.origin + '/',skipBrowserRedirect:true}
        });
        current();
        if (linkError || !link?.url) throw Error(linkError ? _friendlyAuthError(linkError) : 'Google connection is unavailable.');
        location.assign(link.url);
        return null;
      });
    }

    async function clearSettingsFlags() {
      current();
      if (window._appSettings?.flags_enabled === false) throw Error('Question flags are unavailable.');
      const flags = await readFlags(false);
      current();
      if (!flags) throw Error('Could not verify all flagged questions. Try again.');
      const subjects = new Set();
      for (const { subject, id } of flags) {
        if (!isFlagged(subject,id)) continue;
        toggleFlag(subject,id);
        subjects.add(subject);
      }
      await Promise.all([...subjects].map(key => dbLoadFlags(key)));
      current();
    }

    async function load(retry) {
      current();
      if (retry) scopes.clear();
      const [snapshot, intake, flags, history] = await Promise.all([
        dbLoadLearningSnapshot(retry), readIntake(owner), readFlagStubs(), dbLoadHistory(50)
      ]);
      current();
      learning = snapshot;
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
      const result = { ...intake, ...buildSnapshotProjection(snapshot), flags, attempts,
        papers:attempts.filter(attempt=>attempt.fullPaper) };
      cachedYouData = { owner, generation, snapshotRef: snapshot, data: result };
      return result;
    }

    async function loadModule(key) {
      if (!learning) {
        learning = await dbLoadLearningSnapshot();
        current();
      }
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
        !learning.homePerformance.pendingModules.includes(key) && Array.isArray(history.answers) && (history.complete === true || history.answers.length < 5000);
      return window.MoraHomeModel.detail({ key, ...inventory, learning, answers:history.answers || [],
        publishedComplete:inventory.complete, historyComplete });
    }

    async function loadSmart() {
      if (!learning) {
        learning = await dbLoadLearningSnapshot();
        current();
      }
      const results = await Promise.allSettled(Object.keys(learning.bySubject).map(async key => {
        const inventory = await scope(key);
        current();
        if (!inventory.complete) throw Error('Inventory unavailable');
        const subject = inventory.subject, legacy = [...legacyQuestions(subject).values()];
        const history = inventory.entries.length ? await dbLoadV2History(key) : { answers: [] };
        current();
        if ((!history.complete && history.answers.length >= 5000) || !learning.homePerformance.complete) throw Error('History incomplete');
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

    async function loadLeaderboard({ scope = 'batch', metric = 'overall', semesterId = null } = {}) {
      current();
      if (!owner || typeof _sb?.rpc !== 'function') {
        throw Error('Sign in to view leaderboards.');
      }
      let timer;
      try {
        const res = await Promise.race([
          dbRun('competitive leaderboard', () => _sb.rpc('get_competitive_leaderboard', {
            p_scope: scope,
            p_metric: metric,
            p_semester_id: semesterId || null,
            p_limit: 25
          })),
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(Error('Leaderboard timed out. Retry when online.')), 10000);
          })
        ]);
        current();
        if (res?.error || !res?.data?.ok) {
          throw Error(res?.error?.message || 'Could not load rankings.');
        }
        return res.data;
      } finally {
        clearTimeout(timer);
      }
    }

    const initialData = buildInitialYouData(owner, generation, screen);
    const props = { owner, screen, ready:authReady, initialData, load, loadFlags:()=>readFlags(true), loadSmart, loadModule, loadLeaderboard, setBatch:batch=>{current();return saveIntake(batch);},
      batchPromptDismissed:batchDismissed(owner),dismissBatchPrompt:()=>batchDismissed(owner,true),
      clearFlag:(key,id)=>{current();if(isFlagged(key,id))toggleFlag(key,id);},
      practiceFlags:(key,id)=>{
        current();
        const destinations = flagLocations.get(key);
        const location = id ? destinations?.get(id) : destinations?.values().next().value;
        if (location) startYouPractice(location,{flagged:true,id});
      },
      practiceTopic:(key,unit)=>{current();startYouPractice(moduleLocation(key),{smart:true,unitKey:unit});},
      openPaper, showResponses, takeReview:()=>{const id=pendingReview;pendingReview=null;return id;},
      updateProfile:async patch=>{
        current();
        const profile=await updateProfileSetting(patch,true);
        return profile&&lpProfileAppearance(profile);
      },
      uploadAvatar:input=>{current();return uploadProfileAvatar(input,true);},
      exportRecovery:()=>{current();return downloadProgressRecovery();},
      requestPasswordSetup: () => settingsAuth(async () => {
        const {data,error} = await _sb.auth.getUser();
        current();
        if (error || data?.user?.id !== owner || !data.user.email) throw Error('Could not confirm your account.');
        await authResetPassword(data.user.email);
      }),
      readSettingsAccount, updateEmail:updateSettingsEmail, changePassword:changeSettingsPassword,
      toggleGoogle:toggleSettingsGoogle, clearFlags:clearSettingsFlags,
      signOut:()=>{current();return authSignOut();},
      navigate:navigateDesktopPage,signIn:()=>showAuthModal('login'),signUp:()=>showAuthModal('signup') };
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
        const requested=Number(event.currentTarget.elements.batch.value);
        const batch=await saveIntake(requested, student);
        if(batch!==requested){
          status.textContent='Your saved intake is Batch '+batch+'. Contact an administrator for a correction.';
          return;
        }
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
