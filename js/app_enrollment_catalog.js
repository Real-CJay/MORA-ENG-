// Enrollment catalog view over the published curriculum registry.
(function () {
  'use strict';

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);
  const semesterNumber = semester => Number(/^sem([2-8])$/.exec(semester.id)?.[1] || 0);
  const compare = (a,b) => (a.sort_order ?? 0)-(b.sort_order ?? 0) || a.label.localeCompare(b.label);

  function build(filters, source) {
    const semesters = source.getSemesters().filter(s => s.active !== false && semesterNumber(s))
      .sort((a,b) => semesterNumber(a)-semesterNumber(b));
    const commonSemester = source.getSemesters().find(s => s.active !== false && (s.kind === 'common' || s.type === 'common'));
    const common = commonSemester ? source.getModules(commonSemester.id).map(module => ({
      module, semesterId:commonSemester.id, departmentId:'', streamId:'', streamLabel:''
    })) : [];
    const departmentMap = new Map();
    let identityUnavailable = false;
    for (const semester of semesters) for (const department of source.getDepartments(semester.id) || []) {
      if (!department.identity_id) { identityUnavailable = true; continue; }
      if (!departmentMap.has(department.identity_id)) departmentMap.set(department.identity_id, {
        id:department.identity_id,label:department.label,sort_order:department.sort_order
      });
    }
    const departments = [...departmentMap.values()].sort(compare);
    const departmentId = departmentMap.has(filters.departmentId) ? filters.departmentId : '';
    const semesterId = semesters.some(s => s.id === filters.semesterId) ? filters.semesterId : '';
    const streamMap = new Map();
    if (departmentId) for (const semester of semesters) {
      const department = (source.getDepartments(semester.id) || []).find(d => d.identity_id === departmentId);
      if (!department) continue;
      for (const stream of source.getStreams(semester.id,department.id) || []) {
        if (stream.identity_id && !streamMap.has(stream.identity_id)) streamMap.set(stream.identity_id, {
          id:stream.identity_id,label:stream.label,sort_order:stream.sort_order
        });
      }
    }
    const streams = [...streamMap.values()].sort(compare);
    const streamId = streamMap.has(filters.streamId) ? filters.streamId : '';
    const groups = departmentId ? semesters.filter(s => !semesterId || s.id === semesterId).map(semester => {
      const department = (source.getDepartments(semester.id) || []).find(d => d.identity_id === departmentId);
      const modules = new Map();
      if (department) {
        const add = (module, stream) => {
          const key = `${module.key}:${module.placementId || ''}`;
          if (!modules.has(key)) modules.set(key, {module,semesterId:semester.id,departmentId:department.id,
            streamId:stream?.id || '',streamLabel:stream?.label || ''});
        };
        for (const module of source.getModules(semester.id,department.id)) add(module,null);
        for (const stream of source.getStreams(semester.id,department.id) || []) {
          if (streamId && stream.identity_id !== streamId) continue;
          for (const module of source.getModules(semester.id,department.id,stream.id)) add(module,stream);
        }
      }
      return {semester,modules:[...modules.values()]};
    }) : [];
    return {semesters,common,departments,departmentId,semesterId,streams,streamId,groups,
      identityUnavailable,status:source.getStatus?.() || null};
  }

  function moduleCard(item, enrollment) {
    const {module,semesterId,departmentId,streamId,streamLabel}=item;
    const unavailable=module.available === false && !module.remoteCandidate;
    const enrolled=enrollment.ids.includes(module.key);
    const saving=enrollment.pending.includes(module.key);
    const ready=enrollment.status === 'ready';
    const actionLabel=saving?'Saving…':enrollment.status === 'guest'?'Sign in to enroll':
      !ready?'Enrollment unavailable':enrolled?'Unenroll':'Enroll';
    const color=/^#[0-9a-fA-F]{6}$/.test(module.color)?module.color:'#6c8bef';
    const attributes=unavailable?' aria-disabled="true"':
      ` type="button" data-curriculum-module="${escape(module.key)}" data-curriculum-semester="${escape(semesterId)}" data-curriculum-department="${escape(departmentId)}" data-curriculum-stream="${escape(streamId)}"`;
    const tag=unavailable?'div':'button';
    return `<div class="enrollment-card"><${tag}${attributes} class="lp-tile${unavailable?' lp-tile-empty':''}" style="text-align:left;font-family:inherit;--tile-color:${color}">
      <h3 class="lp-tile-title">${escape(module.label || module.key)}</h3>
      ${streamLabel?`<p class="lp-tile-desc">${escape(streamLabel)}</p>`:''}
      <div class="lp-tile-footer"><span class="lp-tile-status ${unavailable?'status-coming-soon':'status-available'}">${unavailable?'No questions yet':'Open module'}</span></div>
    </${tag}><button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}"
      data-enrollment-action="${enrolled?'remove':'add'}" ${(!ready && enrollment.status !== 'guest') || saving?'disabled':''}
      aria-label="${escape(actionLabel+' '+(module.label||module.key))}">${escape(actionLabel)}</button></div>`;
  }

  function render(filters,source,enrollment={status:'guest',ids:[],pending:[],error:''}) {
    const data=build(filters,source);
    const choices=(values,selected,attribute,allLabel) =>
      `<div class="enrollment-filter" role="group" aria-label="${escape(allLabel)}"><button type="button" ${attribute}="" aria-pressed="${!selected}">${escape(allLabel)}</button>`+
      values.map(value=>`<button type="button" ${attribute}="${escape(value.id)}" aria-pressed="${value.id===selected}">${escape(value.label)}</button>`).join('')+'</div>';
    const departmentChoices=data.departments.length
      ? choices(data.departments,data.departmentId,'data-enrollment-department','Choose a department')
      : `<p role="status">${data.status?.loading?'Loading published departments…':'No published department catalog is available yet.'}</p>`;
    const groups=data.departmentId
      ? `<div class="lp-section"><h2 class="lp-section-title">${escape(data.departments.find(d=>d.id===data.departmentId)?.label)}</h2>
          ${choices(data.semesters,data.semesterId,'data-enrollment-semester','All semesters')}
          ${data.streams.length?choices(data.streams,data.streamId,'data-enrollment-stream','All streams'):''}
          ${data.groups.map(group=>`<section class="enrollment-semester"><h3>${escape(group.semester.label)}</h3>
            ${group.modules.length?`<div class="lp-tile-grid">${group.modules.map(item=>moduleCard(item,enrollment)).join('')}</div>`:'<p>No published modules in this semester.</p>'}</section>`).join('')}
        </div>` : '';
    return `<div class="lp-page enrollment-catalog"><div class="lp-page-head"><div><h1>Browse modules</h1>
      <p>Choose a department to see modules across semesters. Semester and stream filters are optional.</p></div></div>
      ${enrollment.error?`<p role="status" class="enrollment-error">${escape(enrollment.error)}</p>`:''}
      <section class="lp-section"><h2 class="lp-section-title">Departments</h2>${departmentChoices}
        ${data.identityUnavailable?'<p role="status">Some departments cannot be grouped across semesters until their published identity is available.</p>':''}</section>
      ${groups}
      ${data.common.length?`<section class="lp-section"><h2 class="lp-section-title">Common modules</h2><div class="lp-tile-grid">${data.common.map(item=>moduleCard(item,enrollment)).join('')}</div></section>`:''}
    </div>`;
  }

  window.MoraEnrollmentCatalog={build,render};
})();
