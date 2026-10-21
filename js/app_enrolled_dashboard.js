// Stage 13.3: confirmed account enrollments joined to published curriculum views.
(function () {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);

  function build(enrollment, source) {
    const selected = new Set(enrollment.ids || []), modules = new Map(), seen = new Set();
    for (const semester of source.getSemesters().filter(row => row.active !== false)) {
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
        source.getModules(semester.id,department.id).forEach(module => add(module,department));
        for (const stream of source.getStreams(semester.id,department.id) || []) {
          source.getModules(semester.id,department.id,stream.id).forEach(module => add(module,department,stream));
        }
      }
    }
    return [...modules.values()];
  }

  function render(enrollment, source, displayName) {
    const browse = '<button type="button" class="btn-home" data-dashboard-catalog>Browse modules</button>';
    const retry = '<button type="button" class="btn-home" data-dashboard-enrollment-retry>Retry</button>';
    const frame = body => `<div class="lp-page enrolled-dashboard"><div class="lp-page-head"><div><h1>Your modules</h1>
      <p>${escape(displayName)}, continue with a module you enrolled in.</p></div></div>${body}</div>`;
    if (enrollment?.status === 'guest') return frame('<div class="lp-empty"><h2>Sign in to view your modules</h2><p>You can browse and practice free quizzes as a guest.</p><button type="button" class="primary" data-dashboard-sign-in>Sign in</button>'+browse+'</div>');
    if (!enrollment || ['idle','loading'].includes(enrollment.status)) return frame('<p role="status">Loading your enrolled modules…</p>');
    if (enrollment.status !== 'ready') return frame(`<div class="lp-empty"><h2>Could not load your modules</h2><p role="status">${escape(enrollment.error || 'Please retry when you are online.')}</p>${retry}${browse}</div>`);
    if (!enrollment.ids.length) return frame('<div class="lp-empty"><h2>You haven’t enrolled in any modules yet</h2><p>Browse published modules to choose what you want to study.</p>'+browse+'</div>');
    const catalogStatus = source.getStatus();
    if (!['server','cache'].includes(catalogStatus?.source)) return frame('<div class="lp-empty"><h2>Published curriculum is unavailable</h2><p role="status">Retry the curriculum before opening enrolled modules.</p><button type="button" class="btn-home" data-dashboard-curriculum-retry>Retry curriculum</button>'+browse+'</div>');
    const modules = build(enrollment,source);
    if (!modules.length) return frame(`<div class="lp-empty"><h2>Your enrolled modules are currently unavailable</h2><p>Browse published modules to choose what you want to study.</p>${browse}</div>`);
    return frame(`${catalogStatus.source === 'cache'?'<p role="status">Showing cached curriculum. Availability may have changed.</p>':''}
      <div class="lp-action-row">${browse}</div><section aria-label="Enrolled modules" class="lp-tile-grid">${modules.map(module => {
        const color=/^#[0-9a-fA-F]{6}$/.test(module.color)?module.color:'#6c8bef';
        return `<article class="lp-tile enrolled-module" data-enrolled-module="${escape(module.key)}" style="--tile-color:${color}"><h2 class="lp-tile-title">${escape(module.label)}</h2>
          <div class="enrolled-module-locations">${module.locations.map(location => location.available
            ? `<button type="button" class="btn-home" data-curriculum-module="${escape(module.key)}" data-curriculum-semester="${escape(location.semesterId)}" data-curriculum-department="${escape(location.departmentId)}" data-curriculum-stream="${escape(location.streamId)}">Open: ${escape(location.label)}</button>`
            : `<p>${escape(location.label)} — No questions yet</p>`).join('')}</div></article>`;
      }).join('')}</section>`);
  }
  window.MoraEnrolledDashboard = {build,render};
})();
