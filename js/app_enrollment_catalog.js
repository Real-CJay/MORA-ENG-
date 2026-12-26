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
    if(window.MoraDesktopUI?.isDesktop())return `<article class="enrollment-card demo-catalog-module"><details><summary><span class="demo-art">${window.MoraDesktopUI.moduleArtwork(module.key,module.label)}</span><span class="demo-catalog-label"><small>${escape(semesterId.replace(/^sem/i,'Semester '))}</small><strong>${escape(module.label||module.key)}</strong><span>${unavailable?'No published questions yet':'Papers & topic practice'}</span></span><span class="demo-expand" aria-hidden="true">+</span></summary><div class="demo-topic-shelf"><${tag}${attributes} class="lp-tile demo-topic"><span class="demo-topic-art">${window.MoraDesktopUI.moduleArtwork(module.key,module.label)}</span><strong>Papers & practice</strong><small>${unavailable?'Unavailable':'Open module'}</small></${tag}></div></details><button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}" data-enrollment-action="${enrolled?'remove':'add'}" ${(!ready&&enrollment.status!=='guest')||saving||(needsSemester&&enrollment.status!=='guest')?'disabled':''} aria-label="${escape(actionLabel+' '+(module.label||module.key))}">${escape(actionLabel)}</button></article>`;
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
      : (data.status?.loading
          ? '<div class="mora-skel-stack" aria-busy="true"><p class="study-menu-status" role="status">Loading published departments…</p><div class="mora-skel-card is-sm" aria-hidden="true"></div></div>'
          : '<p role="status">No published department catalog is available yet.</p>');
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

  const outlineIcons = {
    mechanics: ['yellow', '<path d="M9 18h6M10 22h4M8.1 14.2a6 6 0 1 1 7.8 0c-.6.5-.9 1.1-.9 1.8H9c0-.7-.3-1.3-.9-1.8Z"/>'],
    cs: ['purple', '<path d="m8 6-6 6 6 6m8-12 6 6-6 6"/>'],
    electrical: ['orange', '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>'],
    fluid: ['blue', '<path d="M2 8c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2M2 13c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2M2 18c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2"/>'],
    materials: ['emerald', '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10"/>'],
    math: ['pink', '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 17h1c1 0 1.5-.6 1.7-1.6l1.6-6.8C12.5 7.6 13 7 14 7h2M8 11h7"/>']
  };
  const artworkKeys = {
    'statics-and-dynamics':'mechanics', 'computer-science':'cs', computerscience:'cs', computing:'cs',
    'electrical-engineering':'electrical', 'fluid-mechanics':'fluid', 'fluid-dynamics':'fluid',
    'material-science':'materials', 'materials-science':'materials', maths:'math', mathematics:'math'
  };
  const normalizeArtKey = value => String(value||'').trim().toLowerCase().replace(/[\s_]+/g,'-');
  function moduleIcon(key,label) {
    const normalized = normalizeArtKey(key);
    const labelKey = normalizeArtKey(label);
    const artKey = [normalized,artworkKeys[normalized],labelKey,artworkKeys[labelKey]]
      .find(candidate=>Object.hasOwn(outlineIcons,candidate));
    const [tone, glyph] = artKey ? outlineIcons[artKey] : ['neutral','<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>'];
    return `<span class="modules-outline modules-outline--${tone}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg></span>`;
  }
  function moduleTile({key,label,location,action,note='',enrolled=false}) {
    const name = escape(label||key);
    const tag = location.available?'button':'div';
    const route = location.available
      ? `type="button" data-curriculum-module="${escape(key)}" data-curriculum-semester="${escape(location.semesterId)}" data-curriculum-department="${escape(location.departmentId)}" data-curriculum-stream="${escape(location.streamId)}"`
      : '';
    return `<article class="modules-tile${enrolled?' enrolled-module':''}" ${enrolled?`data-enrolled-module="${escape(key)}"`:''}>
      <${tag} class="modules-tile-entry" ${route}>
        ${moduleIcon(key,label)}
        <span class="modules-tile-copy"><strong>${name}</strong><small>${location.available?'Papers &amp; practice':'No questions yet'}</small>${note?`<small class="modules-tile-note">${escape(note)}</small>`:''}</span>
      </${tag}>
      ${action?`<div class="modules-tile-actions">${action}</div>`:''}
    </article>`;
  }
  function semesterCard(semester,{open,id,toggle,count,body,actions='',enrolled=false}) {
    const art = window.MoraDesktopUI?.semesterArtwork?.(semester.id) || '';
    const subtitle = count===null?'Choose a department':count+' '+(count===1?'module':'modules');
    return `<section class="modules-semester" ${enrolled?`data-enrolled-semester="${escape(semester.id)}"`:''}>
      <div class="modules-semester-head"><h2><button type="button" class="modules-semester-toggle" ${toggle} aria-expanded="${open}" aria-controls="${id}" aria-labelledby="${id}-label" aria-describedby="${id}-count">
        ${art}<span class="modules-semester-copy"><strong id="${id}-label">${escape(semester.label||semester.id)}</strong><small id="${id}-count">${subtitle}</small></span>
      </button></h2>${actions?`<div class="modules-semester-actions">${actions}</div>`:''}</div>
      <div class="modules-semester-body" id="${id}" ${open?'':'hidden'}>${body}</div>
    </section>`;
  }
  function browseTile(item,enrollment,se,canJoin=false) {
    const {module,semesterId,departmentId,streamId}=item;
    const label = module.label||module.key;
    const enrolled = enrollment.ids.includes(module.key);
    const saving = enrollment.pending.includes(module.key);
    const ready = enrollment.status==='ready';
    const guest = enrollment.status==='guest';
    const joined = se.status==='ready' && se.ids.includes(semesterId);
    const quickJoin = !guest && ready && !enrolled && !joined && canJoin && se.status==='ready';
    const actionLabel = saving?'Saving…':guest?'Sign in to enroll':!ready?'Enrollment unavailable':
      enrolled?'Unenroll':quickJoin?'Join & Enroll':!joined?'Join semester first':'Enroll';
    const action = guest
      ? '<button type="button" class="enrollment-action" data-catalog-sign-in>Sign in to enroll</button>'
      : quickJoin
        ? `<button type="button" class="enrollment-action enrollment-action--join" data-join-and-enroll="${escape(module.key)}" data-join-semester="${escape(semesterId)}" aria-label="${escape('Join semester and enroll '+label)}">Join &amp; Enroll</button>`
        : `<button type="button" class="enrollment-action" data-enrollment-toggle="${escape(module.key)}"
        data-enrollment-action="${enrolled?'remove':'add'}" ${!ready||saving||(!enrolled&&!joined)?'disabled':''}
        aria-label="${escape(actionLabel+' '+label)}">${actionLabel}</button>`;
    return moduleTile({key:module.key,label,location:{semesterId,departmentId,streamId,available:module.available!==false||!!module.remoteCandidate},
      action,note:module.autoEnroll?'Automatic enrollment · removable':item.streamLabel});
  }

  function renderSemester(filters,source,enrollment,semesterEnrollment){
    const data=buildSemester(filters,source,semesterEnrollment),se=semesterEnrollment||{status:'loading',ids:[],pending:[]};
    const choices=(rows,selected,attribute,locked=false)=>`<div class="enrollment-filter" role="group">${rows.map(r=>
      `<button type="button" ${attribute}="${escape(r.id)}" aria-pressed="${selected===r.id}" ${locked?'disabled':''}>${escape(r.label)}</button>`).join('')}</div>`;
    const pending=se.pending?.includes(data.semesterId),ready=se.status==='ready',joined=!!data.joined;
    const pickDepartment=data.departments.length&&!data.departmentId;
    const canJoin=!pickDepartment&&['server','cache'].includes(data.status?.source);
    const join=data.semester?`<button type="button" class="btn-home${!joined&&canJoin?' mora-cta-primary':''}" data-semester-toggle="${escape(data.semesterId)}" data-semester-action="${joined?'remove':'add'}" ${pending||(!ready&&se.status!=='guest')||(!joined&&!canJoin)?'disabled':''}>${pending?'Saving…':se.status==='guest'?'Sign in to join semester':joined?'Leave semester':'Join '+escape(data.semester.label)}</button>`:'';
    const guideBanner = !joined && data.semester
      ? `<div class="mora-semester-guide">${
          pickDepartment
            ? `<strong>Step 1:</strong> Choose your department below to see modules, then click <strong>Join ${escape(data.semester.label)}</strong>.`
            : se.status==='guest'
              ? `Sign in to join <strong>${escape(data.semester.label)}</strong> and enroll in modules.`
              : `<strong>Ready to start?</strong> Click <strong>Join ${escape(data.semester.label)}</strong> above, or tap <strong>Join &amp; Enroll</strong> on any module below.`
        }</div>`
      : '';
    const content = `
      <div class="modules-semester-options">
        ${data.departments.length?'<h3>Department</h3>'+choices(data.departments,data.departmentId,'data-enrollment-department',joined):''}
        ${data.streams.length?'<h3>Stream</h3><button type="button" data-enrollment-stream="" '+(joined?'disabled':'')+'>Common modules</button>'+choices(data.streams,data.streamId,'data-enrollment-stream',joined):''}
        ${joined?'<p>Semester joined. Leave it before changing your department or stream. Your module selections and quiz progress will be kept.</p>':''}
      </div>
      ${guideBanner}
      ${pickDepartment?'<p>Choose a department to see its modules.</p>':
        data.modules.length?`<div class="modules-grid">${data.modules.map(item=>browseTile(item,enrollment||{status:'loading',ids:[],pending:[]},se,canJoin)).join('')}</div>`:
        '<p>No published modules in this semester selection.</p>'}`;
    const cards = data.semesters.map(semester=>{
      const open = semester.id===data.semesterId;
      const model = open?data:buildSemester({semesterId:semester.id},source,se);
      const count = model.departments.length&&!model.departmentId?null:model.modules.length;
      return semesterCard(semester,{open,count,id:'browse-semester-'+escape(semester.id),
        toggle:`data-enrollment-semester="${escape(semester.id)}" aria-pressed="${open}"`,actions:open?join:'',body:open?content:''});
    }).join('');
    const published = ['server','cache'].includes(data.status?.source);
    const curriculumNotice = data.status?.loading&&!published
      ? '<div class="mora-skel-stack" aria-busy="true"><p class="study-menu-status" role="status">Loading published curriculum…</p><div class="mora-skel-card" aria-hidden="true"></div><div class="mora-skel-card is-md" aria-hidden="true"></div><div class="mora-skel-card is-sm" aria-hidden="true"></div></div>':
      !published||data.status?.error?`<div class="mora-fallback"><span class="mora-status-icon" aria-hidden="true"></span>
        <span class="mora-status-copy" role="status">${cards?'Showing available offline curriculum.':'Published curriculum is unavailable.'}</span>
        <button type="button" data-catalog-curriculum-retry>Retry curriculum</button></div>`:'';
    return `<div class="modules-page enrollment-catalog"><div class="modules-intro"><a class="modules-return mora-back-icon-btn" href="/dashboard" data-catalog-dashboard aria-label="Back to My Modules" title="Back"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a><h1>Browse Modules</h1><p>Choose a semester, join it, then select your modules. Automatic modules can be removed.</p></div>
      ${se.error?`<div class="mora-fallback"><span class="mora-status-icon" aria-hidden="true"></span><span class="mora-status-copy" role="status">${escape(se.error)}</span><button type="button" data-semester-retry>Retry</button></div>`:''}
      ${enrollment?.error?`<div class="mora-fallback"><span class="mora-status-icon" aria-hidden="true"></span><span class="mora-status-copy" role="status">${escape(enrollment.error)}</span><button type="button" data-enrollment-retry>Retry enrollment</button></div>`:''}
      ${curriculumNotice}<div class="modules-semesters">${cards||(curriculumNotice?'':'<p>No published semesters are available.</p>')}</div></div>`;
  }
  // Keep the earlier pure helpers available to older tooling; the app uses the semester-first view.
  window.MoraEnrollmentCatalog={build,render,buildSemester,renderSemester,semesterCard,moduleTile,moduleIcon};
})();
