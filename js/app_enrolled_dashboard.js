// Stage 13.3: confirmed account enrollments joined to published curriculum views.
(function () {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);
  let expansionKey = '';
  let expandedSemesters = new Map();

  function loadExpansion(owner) {
    const key = owner ? 'mora.modules.expanded.'+owner : '';
    if (key===expansionKey) return;
    expansionKey = key;
    expandedSemesters.clear();
    if (!key) return;
    try {
      expandedSemesters = new Map(JSON.parse(window.sessionStorage.getItem(key)||'[]'));
    } catch (_) { /* A blocked tab still keeps its choices in memory. */ }
  }

  window.document?.addEventListener('click', event=>{
    const toggle = event.target.closest?.('[data-dashboard-semester]');
    if (!toggle) return;
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!panel) return;
    const open = toggle.getAttribute('aria-expanded')!=='true';
    expandedSemesters.set(toggle.dataset.dashboardSemester,open);
    try {
      if (expansionKey) window.sessionStorage.setItem(expansionKey,JSON.stringify([...expandedSemesters]));
    } catch (_) { /* The current view still reflects the choice. */ }
    toggle.setAttribute('aria-expanded',String(open));
    panel.hidden = !open;
  });

  function build(enrollment, source, semesterEnrollment) {
    const selected = new Set(enrollment.ids || []), modules = new Map(), seen = new Set();
    for (const semester of source.getSemesters().filter(row => row.active !== false)) {
      const joined=semesterEnrollment?.records?.find(r=>r.semester_id===semester.id);
      if(semesterEnrollment&&(semesterEnrollment.status!=='ready'||!joined))continue;
      const add = (module, department, stream) => {
        if (!selected.has(module.key)) return;
        const placementKey = module.placementId
          ? JSON.stringify([module.placementId,department?.id || ''])
          : JSON.stringify([module.key,semester.id,department?.id,stream?.id]);
        if (seen.has(placementKey)) return;
        seen.add(placementKey);
        if (!modules.has(module.key)) modules.set(module.key, {key:module.key,label:module.label || module.key,color:module.color,locations:[]});
        modules.get(module.key).locations.push({semesterId:semester.id,departmentId:department?.id || '',
          streamId:stream?.id || '', label:[semester.label,department?.label,stream?.label].filter(Boolean).join(' → '),
          available:module.available !== false || !!module.remoteCandidate});
      };
      if ((semester.kind || semester.type) === 'common') source.getModules(semester.id).forEach(module => add(module));
      for (const department of source.getDepartments(semester.id) || []) {
        if(semesterEnrollment&&department.id!==joined.department_id)continue;
        source.getModules(semester.id,department.id).forEach(module => add(module,department));
        for (const stream of source.getStreams(semester.id,department.id) || []) {
          if(semesterEnrollment&&stream.id!==joined.stream_id)continue;
          source.getModules(semester.id,department.id,stream.id).forEach(module => add(module,department,stream));
        }
      }
    }
    return [...modules.values()];
  }

  function render(enrollment, source, _displayName, semesterEnrollment, owner) {
    loadExpansion(owner);
    const browse = '<button type="button" class="btn-home" data-dashboard-catalog>Browse modules</button>';
    const retry = '<button type="button" class="btn-home" data-dashboard-enrollment-retry>Retry</button>';
    const frame = body => `<div class="modules-page enrolled-dashboard"><div class="modules-intro modules-title-row"><h1>My Modules</h1>
      ${browse}</div>${body}</div>`;
    const skeletonCards = msg => `<div class="mora-skel-stack" aria-busy="true"><p class="study-menu-status" role="status">${escape(msg)}</p><div class="mora-skel-card" aria-hidden="true"></div><div class="mora-skel-card is-md" aria-hidden="true"></div><div class="mora-skel-card is-sm" aria-hidden="true"></div></div>`;
    if (enrollment?.status === 'guest') return frame('<div class="lp-empty"><h2>Sign in to view your modules</h2><p>You can browse and practice free quizzes as a guest.</p><div class="lp-action-row"><button type="button" class="btn-home" data-dashboard-sign-in>Sign in</button></div></div>');
    if (!enrollment || ['idle','loading'].includes(enrollment.status)) return frame(skeletonCards('Loading your enrolled modules…'));
    if (enrollment.status !== 'ready') return frame(`<div class="mora-recovery-card"><span class="mora-status-icon" aria-hidden="true"></span><h2>Could not load your modules</h2><p role="status">${escape(enrollment.error || 'Please retry when you are online.')}</p><div class="lp-action-row">${retry}</div></div>`);
    if(semesterEnrollment){
      if(semesterEnrollment.status!=='ready')return frame(semesterEnrollment.error
        ? `<p role="status">${escape(semesterEnrollment.error)} <button type="button" data-semester-retry>Retry</button></p>`
        : skeletonCards('Loading your semesters…'));
      const catalogStatus=source.getStatus?.();
      const curriculumActions='<div class="lp-action-row"><button type="button" class="btn-home" data-dashboard-curriculum-retry>Retry curriculum</button></div>';
      if(!['server','cache'].includes(catalogStatus?.source))return frame(catalogStatus?.loading
        ? skeletonCards('Loading published curriculum…')
        : '<p role="status">Published curriculum is unavailable.</p>'+curriculumActions);
      const groups=source.getSemesters().filter(s=>s.active!==false&&semesterEnrollment.ids.includes(s.id));
      if(!groups.length)return frame(semesterEnrollment.ids.length
        ? '<p role="status">Your enrolled semesters are currently unavailable.</p>'+curriculumActions
        : '<div class="lp-empty mora-empty-guide"><img src="/assets/mascot/v1/mascot.svg" alt="" width="56" height="56" class="mora-empty-mascot"><h2>Join a semester to see your modules</h2><p>Pick your semester and join it in one step. Your existing module selections and quiz progress are kept.</p><div class="mora-empty-steps"><span><strong>1</strong> Pick your semester</span><span><strong>2</strong> Join &amp; start practicing</span></div><div class="lp-action-row"><button type="button" class="mora-cta-primary" data-dashboard-catalog>Browse &amp; join a semester →</button></div></div>');
      const modules=build(enrollment,source,semesterEnrollment);
      const {semesterCard,moduleTile}=window.MoraEnrollmentCatalog;
      return frame(`${semesterEnrollment.error?`<p role="status">${escape(semesterEnrollment.error)}</p>`:''}<div class="modules-semesters">${groups.map((semester,index)=>{
        const selected=modules.filter(m=>m.locations.some(l=>l.semesterId===semester.id));
        const leaving = semesterEnrollment.pending.includes(semester.id);
        const actions = `<button type="button" class="btn-home" data-semester-add-modules="${escape(semester.id)}">Add modules</button>
          <button type="button" class="btn-home" data-semester-toggle="${escape(semester.id)}" data-semester-action="remove" ${leaving?'disabled':''}>${leaving?'Saving…':'Leave semester'}</button>`;
        const body = selected.length?`<div class="modules-grid">${selected.map(module=>{
            const location=module.locations.find(l=>l.semesterId===semester.id);
            const saving=enrollment.pending?.includes(module.key);
            const action=`<button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}" data-enrollment-action="remove" aria-label="Unenroll ${escape(module.label)}" ${saving?'disabled':''}>${saving?'Saving…':'Unenroll'}</button>`;
            const note=module.locations.some(l=>l.semesterId!==semester.id)?'Unenrolling also removes this shared module from your other semesters. Quiz progress is kept.':'';
            return moduleTile({key:module.key,label:module.label,location,action,note,enrolled:true});
          }).join('')}</div>`:'<p>No modules selected in this semester. Choose Add modules.</p>';
        return semesterCard(semester,{open:expandedSemesters.get(semester.id)??(index===0),count:selected.length,
          id:'my-semester-'+escape(semester.id),toggle:`data-dashboard-semester="${escape(semester.id)}"`,actions,body,enrolled:true});
      }).join('')}</div>`);
    }
    if (!enrollment.ids.length) return frame('<div class="lp-empty mora-empty-guide"><h2>You haven’t enrolled in any modules yet</h2><p>Browse published modules to choose what you want to study.</p><div class="lp-action-row"><button type="button" class="mora-cta-primary" data-dashboard-catalog>Browse modules →</button></div></div>');
    const catalogStatus = source.getStatus();
    if (!['server','cache'].includes(catalogStatus?.source)) return frame('<div class="lp-empty"><h2>Published curriculum is unavailable</h2><p role="status">Retry the curriculum before opening enrolled modules.</p><button type="button" class="btn-home" data-dashboard-curriculum-retry>Retry curriculum</button></div>');
    const modules = build(enrollment,source);
    if (!modules.length) return frame('<div class="lp-empty"><h2>Your enrolled modules are currently unavailable</h2><p>Browse published modules to choose what you want to study.</p></div>');
    return frame(`${catalogStatus.source === 'cache'?'<p role="status">Showing cached curriculum. Availability may have changed.</p>':''}
      <section aria-label="Enrolled modules" class="lp-tile-grid">${modules.map(module => {
        const color=/^#[0-9a-fA-F]{6}$/.test(module.color)?module.color:'#6c8bef';
        return `<article class="lp-tile enrolled-module" data-enrolled-module="${escape(module.key)}" style="--tile-color:${color}">${desktopArt(module)}<h2 class="lp-tile-title">${escape(module.label)}</h2>
          <div class="enrolled-module-locations">${module.locations.map(location => location.available
            ? `<button type="button" class="btn-home" data-curriculum-module="${escape(module.key)}" data-curriculum-semester="${escape(location.semesterId)}" data-curriculum-department="${escape(location.departmentId)}" data-curriculum-stream="${escape(location.streamId)}">Open: ${escape(location.label)}</button>`
            : `<p>${escape(location.label)} — No questions yet</p>`).join('')}</div></article>`;
      }).join('')}</section>`);
  }
  function desktopArt(module) {
    const ui = window.MoraDesktopUI;
    return ui?.isDesktop() ? '<span class="enrolled-module-art">'+ui.moduleArtwork(module.key,module.label)+'</span>' : '';
  }
  window.MoraEnrolledDashboard = {build,render};
})();
