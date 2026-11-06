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

  function moduleCard(item, enrollment, semesterEnrollment) {
    const {module,semesterId,departmentId,streamId,streamLabel}=item;
    const unavailable=module.available === false && !module.remoteCandidate;
    const enrolled=enrollment.ids.includes(module.key);
    const saving=enrollment.pending.includes(module.key);
    const ready=enrollment.status === 'ready';
    const needsSemester=semesterEnrollment&&(!semesterEnrollment.ids?.includes(semesterId)||semesterEnrollment.status!=='ready');
    const actionLabel=saving?'Saving…':enrollment.status === 'guest'?'Sign in to enroll':needsSemester?'Join semester first':
      !ready?'Enrollment unavailable':enrolled?'Unenroll':'Enroll';
    const color=/^#[0-9a-fA-F]{6}$/.test(module.color)?module.color:'#6c8bef';
    const attributes=unavailable?' aria-disabled="true"':
      ` type="button" data-curriculum-module="${escape(module.key)}" data-curriculum-semester="${escape(semesterId)}" data-curriculum-department="${escape(departmentId)}" data-curriculum-stream="${escape(streamId)}"`;
    const tag=unavailable?'div':'button';
    if(window.MoraDesktopUI?.isDesktop())return `<article class="enrollment-card demo-catalog-module"><details><summary><span class="demo-art">${window.MoraDesktopUI.artwork(module.key)}</span><span class="demo-catalog-label"><small>${escape(semesterId.replace(/^sem/i,'Semester '))}</small><strong>${escape(module.label||module.key)}</strong><span>${unavailable?'No published questions yet':'Papers & topic practice'}</span></span><span class="demo-expand" aria-hidden="true">+</span></summary><div class="demo-topic-shelf"><${tag}${attributes} class="lp-tile demo-topic"><span class="demo-topic-art">${window.MoraDesktopUI.artwork(module.key)}</span><strong>Papers & practice</strong><small>${unavailable?'Unavailable':'Open module'}</small></${tag}></div></details><button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}" data-enrollment-action="${enrolled?'remove':'add'}" ${(!ready&&enrollment.status!=='guest')||saving||(needsSemester&&enrollment.status!=='guest')?'disabled':''} aria-label="${escape(actionLabel+' '+(module.label||module.key))}">${escape(actionLabel)}</button></article>`;
    return `<div class="enrollment-card"><${tag}${attributes} class="lp-tile${unavailable?' lp-tile-empty':''}" style="text-align:left;font-family:inherit;--tile-color:${color}">
      <h3 class="lp-tile-title">${escape(module.label || module.key)}</h3>
      ${module.autoEnroll?'<p class="lp-tile-desc">Auto-enroll enabled · removable by students</p>':''}
      ${streamLabel?`<p class="lp-tile-desc">${escape(streamLabel)}</p>`:''}
      <div class="lp-tile-footer"><span class="lp-tile-status ${unavailable?'status-coming-soon':'status-available'}">${unavailable?'No questions yet':'Open module'}</span></div>
    </${tag}><button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}"
      data-enrollment-action="${enrolled?'remove':'add'}" ${(!ready && enrollment.status !== 'guest') || saving || (needsSemester&&enrollment.status!=='guest')?'disabled':''}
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
      ${enrollment.error?`<p role="status" class="enrollment-error">${escape(enrollment.error)} <button type="button" data-enrollment-retry>Retry enrollment</button></p>`:''}
      <section class="lp-section"><h2 class="lp-section-title">Departments</h2>${departmentChoices}
        ${data.identityUnavailable?'<p role="status">Some departments cannot be grouped across semesters until their published identity is available.</p>':''}</section>
      ${groups}
      ${data.common.length?`<section class="lp-section"><h2 class="lp-section-title">Common modules</h2><div class="lp-tile-grid">${data.common.map(item=>moduleCard(item,enrollment)).join('')}</div></section>`:''}
    </div>`;
  }

  function buildSemester(filters,source,semesterEnrollment){
    const semesters=source.getSemesters().filter(s=>s.active!==false);
    const semester=semesters.find(s=>s.id===filters.semesterId),semesterId=semester?.id||'';
    const joined=semesterEnrollment?.records?.find(r=>r.semester_id===semesterId);
    const departments=semesterId?(source.getDepartments(semesterId)||[]):[];
    const departmentChoice=joined?joined.department_id:filters.departmentId;
    const department=departments.find(d=>d.id===departmentChoice||d.identity_id===departmentChoice);
    const departmentId=department?.id||'';
    const streams=departmentId?source.getStreams(semesterId,departmentId)||[]:[];
    const streamChoice=joined?joined.stream_id:filters.streamId;
    const streamId=streams.find(s=>s.id===streamChoice||s.identity_id===streamChoice)?.id||'';
    const canShow=semester&&((semester.kind||semester.type)==='common'||departmentId||!departments.length);
    const modules=canShow?source.getModules(semesterId,departmentId,streamId).map(module=>({module,semesterId,departmentId,streamId,streamLabel:''})):[];
    return {semesters,semester,semesterId,departments,departmentId,streams,streamId,joined,
      common:modules,groups:[],modules,status:source.getStatus?.()};
  }
  function renderSemester(filters,source,enrollment,semesterEnrollment){
    const data=buildSemester(filters,source,semesterEnrollment),se=semesterEnrollment||{status:'loading',ids:[],pending:[]};
    const choices=(rows,selected,attribute,locked=false)=>`<div class="enrollment-filter" role="group">${rows.map(r=>
      `<button type="button" ${attribute}="${escape(r.id)}" aria-pressed="${selected===r.id}" ${locked?'disabled':''}>${escape(r.label)}</button>`).join('')}</div>`;
    const semesterChoices=choices(data.semesters,data.semesterId,'data-enrollment-semester');
    const pending=se.pending?.includes(data.semesterId),ready=se.status==='ready',joined=!!data.joined;
    const pickDepartment=data.departments.length&&!data.departmentId;
    const canJoin=!pickDepartment&&['server','cache'].includes(data.status?.source);
    const join=data.semester?`<div class="lp-action-row"><button type="button" class="btn-home" data-semester-toggle="${escape(data.semesterId)}" data-semester-action="${joined?'remove':'add'}" ${pending||(!ready&&se.status!=='guest')||(!joined&&!canJoin)?'disabled':''}>${pending?'Saving…':se.status==='guest'?'Sign in to join semester':joined?'Leave semester':'Join '+escape(data.semester.label)}</button></div>`:'';
    if(window.MoraDesktopUI?.isDesktop())return `<main class="enrollment-catalog demo-catalog"><header class="demo-catalog-heading"><div><h1>Browse modules</h1><p>Choose a semester to find its papers and topic practice.</p></div><div aria-label="Semesters">${semesterChoices}</div></header>
      ${se.error?`<p role="status">${escape(se.error)} <button type="button" data-semester-retry>Retry</button></p>`:''}
      ${enrollment?.error?`<p role="status">${escape(enrollment.error)} <button type="button" data-enrollment-retry>Retry enrollment</button></p>`:''}
      ${data.semester?`<details class="demo-catalog-membership" ${joined?'':'open'}><summary>${escape(data.semester.label)} · ${joined?'Joined':'Choose your enrollment'}</summary>
        ${data.departments.length?'<h3>Department</h3>'+choices(data.departments,data.departmentId,'data-enrollment-department',joined):''}
        ${data.streams.length?'<h3>Stream</h3><button type="button" data-enrollment-stream="" '+(joined?'disabled':'')+'>Common modules</button>'+choices(data.streams,data.streamId,'data-enrollment-stream',joined):''}
        <p>${joined?'Your module selections and quiz progress are kept when you leave. Leave this semester before changing department or stream.':'Join this semester, then select your modules. Automatic modules can be removed.'}</p>${join}</details>
        ${pickDepartment?'<p>Choose a department to see its modules.</p>':`<div class="lp-tile-grid">${data.modules.map(item=>moduleCard(item,enrollment||{status:'loading',ids:[],pending:[]},se)).join('')||'<p>No published modules in this semester selection.</p>'}</div>`}`:'<p>Choose a semester to browse its modules.</p>'}</main>`;
    return `<div class="lp-page enrollment-catalog"><div class="lp-page-head"><div><h1>Browse Modules</h1><p>Choose a semester, join it, then select your modules. Automatic modules can be removed.</p></div></div>
      ${se.error?`<p role="status">${escape(se.error)} <button type="button" data-semester-retry>Retry</button></p>`:''}
      ${enrollment?.error?`<p role="status">${escape(enrollment.error)} <button type="button" data-enrollment-retry>Retry enrollment</button></p>`:''}
      <section class="lp-section"><h2 class="lp-section-title">Semesters</h2>${semesterChoices||'<p>No published semesters are available.</p>'}</section>
      ${data.semester?`<section class="lp-section"><h2 class="lp-section-title">${escape(data.semester.label)}</h2>
        ${data.departments.length?'<h3>Department</h3>'+choices(data.departments,data.departmentId,'data-enrollment-department',joined):''}
        ${data.streams.length?'<h3>Stream</h3><button type="button" data-enrollment-stream="" '+(joined?'disabled':'')+'>Common modules</button>'+choices(data.streams,data.streamId,'data-enrollment-stream',joined):''}
        ${joined?'<p>Semester joined. Leave it before changing your department or stream. Your module selections and quiz progress will be kept.</p>':''}
        ${join}${pickDepartment?'<p>Choose a department to see its modules.</p>':
          `<div class="lp-tile-grid">${data.modules.map(item=>moduleCard(item,enrollment||{status:'loading',ids:[],pending:[]},se)).join('')||'<p>No published modules in this semester selection.</p>'}</div>`}
      </section>`:'<p>Choose a semester to browse its modules.</p>'}</div>`;
  }
  // Keep the earlier pure helpers available to older tooling; the app uses the semester-first view.
  window.MoraEnrollmentCatalog={build,render,buildSemester,renderSemester};
})();
