// Stage 12.2: curriculum management. Content delivery and progress stay registry-owned.
(function () {
  'use strict';
  let active=null;
  const entities=['semesters','departments','streams','modules','department_identities','stream_identities'];
  const contentEntity=entity=>entity==='units'||entity==='papers';
  const allowed=()=>typeof isAdmin==='function'&&isAdmin()&&!!getUserId()&&(!window.MoraAdminSecurity||window.MoraAdminSecurity.canAccess());
  const generation=()=>typeof authGeneration==='number'?authGeneration:0;
  const current=s=>active===s&&s.host.isConnected&&allowed()&&s.owner===getUserId()&&s.generation===generation();
  const node=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;};
  function button(text,fn){const b=node('button',text);b.type='button';b.addEventListener('click',fn);return b;}
  const entityNames={semesters:'semester',departments:'department in this semester',streams:'stream in this department',modules:'module',module_placements:'department module',placements:'module appearance',department_identities:'shared department',stream_identities:'shared stream',units:'unit',papers:'past paper'};
  function record(s,type,id){return s.catalog?.[type]?.find(r=>r.id===id);}
  function locationLabel(s,row){return [record(s,'semesters',row?.semester_id)?.label,record(s,'departments',row?.department_id)?.label,record(s,'streams',row?.stream_id)?.label].filter(Boolean).join(' → ');}
  function visibility(s,entity,row){
    if(!row||row.status==='draft')return 'Draft — hidden from students';
    if(row.status==='archived')return 'Archived — hidden, history preserved';
    const dep=record(s,'departments',row.department_id),stream=record(s,'streams',row.stream_id);
    const parents=[record(s,'semesters',row.semester_id),dep,stream,record(s,'modules',row.module_id),record(s,'department_identities',dep?.identity_id),record(s,'stream_identities',stream?.identity_id)];
    if(entity==='departments')parents.push(record(s,'department_identities',row.identity_id));
    if(entity==='streams'){const d=record(s,'departments',row.department_id);parents.push(record(s,'semesters',d?.semester_id),record(s,'department_identities',d?.identity_id),record(s,'stream_identities',row.identity_id));}
    if(entity==='stream_identities')parents.push(record(s,'department_identities',row.department_identity_id));
    const hidden=parents.find(p=>p&&p.status!=='published');
    return hidden?'Published, but hidden: '+hidden.label+' is '+hidden.status:'Published — required parents are published';
  }
  function selectStyle(s,b,entity,id){const selected=s.draft?.entity===entity&&s.draft?.id===id;b.setAttribute('aria-pressed',String(selected));if(selected)b.classList.add('ca-selected');}
  function dirty(s){return !!s?.draft&&(s.pending||s.uncertain||JSON.stringify(s.draft.values)!==JSON.stringify(s.draft.initial));}
  function canLeave(){
    const s=active;if(!s||!current(s))return true;
    if(dirty(s)&&!window.confirm(s.pending||s.uncertain?'A save may still complete. Leave and discard this local form?':'Discard unsaved curriculum edits?'))return false;
    s.draft=null;return true;
  }
  function close(){if(active){active.host.replaceChildren();active=null;}}
  function checkAccess(){if(active&&!current(active))close();}
  function validateSnapshot(data){
    if(!data||data.visibility!=='admin'||data.schemaVersion!==1||!Number.isSafeInteger(data.revision)||data.revision<1)throw Error('Invalid catalog response');
    if(data.identityVersion!==1)throw Error('Stage 12.2 migration required');
    for(const e of [...entities,'placements']){
      if(!Array.isArray(data[e])||data[e].length>10000)throw Error('Invalid catalog response');
      const ids=new Set();
      for(const r of data[e]){
        if(!r||typeof r.id!=='string'||! /^[a-z][a-z0-9_-]{0,63}$/.test(r.id)||ids.has(r.id)||!['draft','published','archived'].includes(r.status))throw Error('Invalid catalog response');
        if(e!=='placements'&&(typeof r.label!=='string'||!r.label.trim()||[...r.label].length>160))throw Error('Invalid catalog response');
        if(e==='modules'&&(typeof r.description!=='string'||[...r.description].length>2000))throw Error('Invalid catalog response');
        ids.add(r.id);
      }
    }
    window.MoraCurriculumContent.validate(data);
    return data;
  }
  async function bounded(promise){let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Request timed out')),10000);})]);}finally{clearTimeout(timer);}}
  function message(s,text){s.message=text;draw(s);}
  async function load(s,reconcile=false){
    if(!current(s)||s.loading||s.pending)return;
    s.loading=true;draw(s);
    try{
      const data=validateSnapshot(await bounded(window.MoraCurriculum.adminSnapshot()));
      if(!current(s))return;
      s.catalog=data;s.message='';
      if(reconcile&&s.draft){
        const d=s.draft,composite=d.entity==='module_placements',row=composite?data.modules.find(r=>r.id===d.id):data[d.entity].find(r=>r.id===d.id),placed=composite&&data.placements.find(r=>r.id===d.placementId);
        if(composite&&row&&placed){d.entity='modules';d.create=false;d.row=row;d.parent=null;d.initial=values('modules',row);d.values={...d.initial};d.blocked=row.status==='archived';s.message='Department module and its first placement were created together.';s.uncertain=false;s.needsReload=false;}
        else if(s.uncertain&&row&&Object.entries(d.attempt||{}).every(([k,v])=>row[k]===v)){
          d.create=false;d.row=row;d.blocked=row.status==='archived';d.initial=values(d.entity,row);d.values={...d.initial};s.message='Saved values confirmed in the current catalog.';
        }else if(!d.create&&!row){s.message='This record is no longer available. Close the form.';d.blocked=true;}
        else if(row){
          d.create=false;d.row=row;d.initial=values(d.entity,row);
          if(contentEntity(d.entity))d.values={label:d.values.label,sort_order:d.values.sort_order};
          s.message='Catalog reloaded. Review current values below against your retained edits, then save explicitly.';
          d.review=true;d.blocked=row.status==='archived';
        }else{s.message='The record was not found. Review and explicitly retry with the same ID.';}
        s.uncertain=false;s.needsReload=false;
      }
    }catch(e){if(current(s))s.message=String(e.message).includes('12.2')?'Stage 12.2 backend migration is required. No writes were made.':'Could not load curriculum. Check connectivity and backend availability, then Retry.';}
    finally{if(current(s)){s.loading=false;draw(s);}}
  }
  function values(entity,row){const v={sort_order:row.sort_order||0};if(entity!=='placements'&&!['departments','streams'].includes(entity))v.label=row.label||'';if(entity==='modules'||entity==='module_placements')v.description=row.description||'';if(entity==='placements'&&typeof row.auto_enroll==='boolean')v.auto_enroll=row.auto_enroll;return v;}
  function edit(s,entity,row,parent){
    if(!current(s)||s.pending||s.loading||!canLeave())return;
    const create=!row;
    const id=row?.id||(entity==='module_placements'?'module':entity.slice(0,-1))+'_'+crypto.randomUUID();
    const initial=values(entity,row||{});
    if(create&&entity==='semesters')initial.kind='common';
    if((create||!row?.identity_id)&&['departments','streams'].includes(entity))initial.identity_id='';
    if(create&&entity==='placements')initial.module_id='';
    if(create&&contentEntity(entity))initial[entity==='units'?'unit_key':'paper_key']='';
    s.draft={entity,id,placementId:entity==='module_placements'?'placement_'+crypto.randomUUID():null,create,row:row||null,parent,initial,values:{...initial},blocked:row?.status==='archived'};
    s.message='';s.needsReload=false;s.uncertain=false;draw(s);
    const heading=s.host.querySelector('.ca-editor h3');heading?.focus({preventScroll:true});
    if(window.matchMedia?.('(max-width: 900px)').matches)heading?.scrollIntoView({block:'start'});
  }
  async function save(s){
    if(!current(s)||s.pending||s.loading||s.needsReload||!s.draft||s.draft.blocked||s.draft.parentArchived||navigator.onLine===false)return;
    const d=s.draft,v=d.values;
    const labelLimit=contentEntity(d.entity)?120:160;
    if((v.label!==undefined&&(!v.label.trim()||[...v.label.trim()].length>labelLimit))||(v.description!==undefined&&[...v.description].length>2000)||!Number.isInteger(v.sort_order)||Math.abs(v.sort_order)>2147483647){message(s,'Enter a label (1–'+labelLimit+' characters), description up to 2000 characters, and integer order.');return;}
    if(contentEntity(d.entity)&&d.create){
      const key=d.entity==='units'?'unit_key':'paper_key';
      if(d.entity==='units'?(!Number.isInteger(v[key])||v[key]<1||v[key]>2147483647):(typeof v[key]!=='string'||!v[key].trim()||v[key]!==v[key].trim()||[...v[key]].length>120)){message(s,'Enter a positive whole unit number, or a paper key of 1–120 characters without surrounding spaces.');return;}
      if(s.catalog[d.entity].some(r=>r.placement_id===d.parent&&r[key]===v[key])){message(s,'This content key already exists in this semester module, including archived entries. Choose another key.');return;}
    }
    if(('identity_id' in v&&!v.identity_id)||('module_id' in v&&!v.module_id)){message(s,'Select an existing identity or module first.');return;}
    const patch={};
    for(const [k,value] of Object.entries(v)){const next=k==='label'?value.trim():value;if(d.create||next!==d.initial[k])patch[k]=next;}
    if(d.create){patch.status='draft';if(d.entity==='departments')patch.semester_id=d.parent;if(d.entity==='streams')patch.department_id=d.parent;if(d.entity==='stream_identities')patch.department_identity_id=d.parent;if(d.entity==='placements')Object.assign(patch,d.parent);if(d.entity==='module_placements')Object.assign(patch,d.parent,{placement_id:d.placementId});if(contentEntity(d.entity))patch.placement_id=d.parent;}
    if(patch.identity_id&&!window.confirm('Link this semester entry to the selected shared identity? Its canonical name will be used. This link cannot be reassigned.'))return;
    if(!Object.keys(patch).length){message(s,'No changes to save.');return;}
    if(d.row?.status==='published'&&!window.confirm('These metadata changes become public immediately after a successful save. Save changes?'))return;
    await persist(s,patch,d.create?'create':'update');
  }
  async function persist(s,patch,action){
    const d=s.draft;d.attempt=patch;s.pending=true;draw(s);
    try{
      await bounded(window.MoraCurriculum.write(d.entity,action,d.id,patch,s.catalog.revision));
      if(!current(s))return;
      s.pending=false;s.uncertain=true;s.needsReload=true;
      await load(s,true);
    }catch(e){
      if(!current(s))return;
      s.pending=false;s.needsReload=true;s.uncertain=!String(e.message).includes('CATALOG_CONFLICT');
      s.message=s.uncertain?'Save outcome is unconfirmed. Reload to reconcile before retrying.':'Another edit changed the catalog. Reload and review before saving again.';
      draw(s);
    }
  }
  async function setStatus(s,status){
    if(!current(s)||!s.draft||s.draft.create||s.draft.blocked||s.pending||s.loading||s.needsReload||navigator.onLine===false)return;
    if(s.draft.parentArchived&&status!=='archived')return;
    if(dirty(s)){message(s,'Save or discard metadata edits before changing publication.');return;}
    if(!window.confirm(status==='archived'?'Archive this record? Public descendants disappear; progress is preserved. Archived records are read-only.':status==='published'?'Publish this record? All required parents and shared identities must be published. Modules without content remain unavailable.':'Return to draft? Public descendants will be hidden; progress is preserved.'))return;
    await persist(s,{status},status==='archived'?'archive':'update');
  }
  async function permanentDelete(s){
    const d=s.draft,ds=d?.deleteState;
    if(!current(s)||!d||d.create||!contentEntity(d.entity)||!ds?.open||s.pending||s.loading||s.needsReload||navigator.onLine===false)return;
    if(dirty(s)){message(s,'Save or discard metadata edits before deleting permanently.');return;}
    if(String(ds.text||'').trim()!=='DELETE'){message(s,'Type DELETE to confirm permanent deletion.');return;}
    if(ds.history&&!ds.force){message(s,'Check the force-delete box if you want to remove saved student attempts too.');return;}
    if(typeof SUPABASE_URL!=='string'||typeof SUPABASE_ANON!=='string'||typeof _sb==='undefined'){
      message(s,'Upload service is unavailable in this environment.');return;
    }
    const label=d.row?.label||d.id, kindName=entityNames[d.entity]||'entry';
    s.pending=true;s.message='Deleting '+kindName+' and R2 files…';draw(s);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try{
      const {data:sessionData,error:sessionError}=await _sb.auth.getSession();
      if(!current(s))return;
      if(sessionError||!sessionData?.session?.access_token||sessionData.session.user?.id!==s.owner){
        s.pending=false;s.message='Sign in again before deleting.';draw(s);return;
      }
      const response=await fetch(SUPABASE_URL+'/functions/v1/content-upload',{
        method:'POST',
        signal:controller.signal,
        headers:{
          Authorization:'Bearer '+sessionData.session.access_token,
          apikey:SUPABASE_ANON,
          'Content-Type':'application/json'
        },
        body:JSON.stringify({
          action:'deleteEntry',
          payload:{entity:d.entity,id:d.id,revision:s.catalog.revision,force:Boolean(ds.force)}
        })
      });
      if(!current(s))return;
      const body=await response.json().catch(()=>({}));
      if(!response.ok){
        const code=body.error||'UPLOAD_MANAGEMENT_UNAVAILABLE';
        s.pending=false;
        if(code==='CATALOG_CONFLICT'){
          s.needsReload=true;
          s.message='Another edit changed the catalog. Reload and review before deleting.';
        }else if(code==='ADMIN_MFA_REQUIRED'||code==='UPLOAD_ADMIN_REQUIRED'){
          s.message='Admin MFA verification required. Re-verify in Admin → Security.';
        }else if(code==='CATALOG_NOT_FOUND'){
          s.draft=null;
          await load(s);
          if(current(s)){s.message='This '+kindName+' was already deleted.';draw(s);}
          return;
        }else if(code==='UPLOAD_MANAGEMENT_UNAVAILABLE'||code==='INVALID_ACTION'){
          s.message='Permanent delete is not yet enabled on the hosted backend. Apply the new migration and redeploy content-upload first.';
        }else{
          s.message='Permanent delete failed ('+code+'). Reload the catalog to verify the result before retrying.';
        }
        draw(s);return;
      }
      if(body.blocked&&body.reason==='ENTRY_HAS_HISTORY'){
        s.pending=false;
        ds.history={
          answerCount:Number(body.answerCount)||0,
          sessionCount:Number(body.sessionCount)||0,
          draftCount:Number(body.draftCount)||0,
          uploadCount:Number(body.uploadCount)||0
        };
        ds.force=false;
        s.message='Deletion paused: saved student attempts exist for this '+kindName+'. Review the warning below to force delete or cancel.';
        draw(s);return;
      }
      s.pending=false;
      s.draft=null;
      s.uncertain=false;s.needsReload=false;
      window.MoraCurriculum?.refresh?.().catch(()=>{});
      await load(s);
      if(!current(s))return;
      const parts=[];
      if(body.removedDrafts)parts.push(body.removedDrafts+' draft'+(body.removedDrafts===1?'':'s'));
      if(body.removedUploads&&!body.cleanupPending)parts.push(body.removedUploads+' R2 file'+(body.removedUploads===1?'':'s'));
      if(body.removedAnswers)parts.push(body.removedAnswers+' saved answer'+(body.removedAnswers===1?'':'s'));
      if(body.removedSessions)parts.push(body.removedSessions+' session'+(body.removedSessions===1?'':'s'));
      s.message='Permanently deleted "'+label+'"'+(parts.length?' ('+parts.join(', ')+')':'')+'. Its key is now free for clean re-import.';
      if(body.cleanupPending)s.message+=' File cleanup is queued. Reopen the draft list to retry.';
      draw(s);
    }catch(e){
      if(!current(s))return;
      s.pending=false;s.needsReload=true;
      s.message=e?.name==='AbortError'
        ?'Permanent delete timed out. Reload the catalog to verify current state before retrying.'
        :'Permanent delete could not complete. Reload the catalog to verify state before retrying.';
      draw(s);
    }finally{clearTimeout(timer);}
  }
  function draw(s){
    if(!current(s))return;
    s.host.replaceChildren();
    const section=node('section');section.id='mora-curriculum-admin';
    const title=node('h2','Curriculum');title.className='mora-admin-page-title';
    const description=node('p','Manage semester structure, shared modules and where they appear.');description.className='mora-admin-description';
    const toolbar=node('header');toolbar.className='ca-toolbar';
    const intro=node('div');intro.append(title,description);toolbar.append(intro);
    section.append(toolbar);
    const status=node('p',s.loading?'Loading curriculum…':s.message);status.setAttribute('role','status');section.append(status);
    const retry=button(s.needsReload?'Reload and review':'Retry / refresh',()=>{if(s.draft&&!s.needsReload&&!canLeave())return;load(s,!!s.draft);});retry.disabled=s.loading||s.pending;toolbar.append(retry);
    if(navigator.onLine===false)section.append(node('p','Offline: writes disabled. Drafts are kept only while this interface stays open.'));
    if(s.catalog){
      const layout=node('div');layout.className='ca-layout';
      const tree=node('nav');tree.setAttribute('aria-label','Curriculum hierarchy');tree.className='ca-tree';
      tree.append(node('h3','Browse curriculum'));
      const folder=(parent,key,label,status)=>{const el=node('details');el.className='ca-folder';el.open=s.expanded.has(key);el.addEventListener('toggle',()=>{if(el.open)s.expanded.add(key);else s.expanded.delete(key);});const summary=node('summary',label);if(status){const badge=node('span',status[0].toUpperCase()+status.slice(1));badge.className='mora-admin-status is-'+({published:'ready',draft:'pending',archived:'blocked'}[status]);summary.append(badge);}el.append(summary);parent.append(el);return el;};
      const item=(parent,e,r)=>{const owner=e==='modules'&&r.department_identity_id?record(s,'department_identities',r.department_identity_id)?.label:null;const b=button(r.label+' ['+r.status+']'+(e==='modules'?' — '+(owner?'Department: '+owner:r.content_kind==='none'?'Shared · No content':'Shared · Bundled content'):''),()=>edit(s,e,r));b.dataset.record=r.id;b.dataset.entity=e;b.classList.add('ca-record');selectStyle(s,b,e,r.id);parent.append(b);};
      const add=(parent,text,e,id)=>{const b=button(text,()=>edit(s,e,null,id));b.dataset.create=e;if(id)b.dataset.parent=id;b.disabled=s.pending||s.loading||navigator.onLine===false;parent.append(b);};
      const placements=(parent,sem,dep,stream)=>{
        for(const p of s.catalog.placements.filter(p=>p.semester_id===sem&&(p.department_id||null)===dep&&(p.stream_id||null)===stream)){
          const m=s.catalog.modules.find(m=>m.id===p.module_id);if(m){const line=folder(parent,'placement-'+p.id,m.label,p.status);line.classList.add('ca-appearance');
            const actions=node('div');actions.className='ca-placement-actions';
            const manage=button('Manage appearance',()=>edit(s,'placements',p));manage.dataset.placement=p.id;manage.setAttribute('aria-label','Manage '+m.label+' in '+locationLabel(s,p));selectStyle(s,manage,'placements',p.id);
            const shared=button(m.department_identity_id?'Edit department module':'Edit shared module',()=>edit(s,'modules',m));shared.setAttribute('aria-label','Edit module '+m.label);actions.append(manage,shared);line.append(actions);
            if(s.catalog.contentMetadataVersion===2)for(const [type,title] of [['units','Units'],['papers','Past papers']]){
              const group=folder(line,type+'-'+p.id,title);for(const row of s.catalog[type].filter(r=>r.placement_id===p.id))item(group,type,row);
              if(p.status!=='archived')add(group,type==='units'?'New unit':'New past paper',type,p.id);
            }
          }
        }
        if(dep&&s.catalog.departments.find(r=>r.id===dep)?.identity_id&&s.catalog.semesters.find(r=>r.id===sem)?.status!=='archived'&&s.catalog.departments.find(r=>r.id===dep)?.status!=='archived'&&(!stream||s.catalog.streams.find(r=>r.id===stream)?.status!=='archived')){
          const department=s.catalog.departments.find(r=>r.id===dep);add(parent,'New department module','module_placements',{semester_id:sem,department_id:dep,stream_id:stream,department_identity_id:department.identity_id});
        }
        if(s.catalog.semesters.find(r=>r.id===sem)?.status!=='archived'&&(!dep||s.catalog.departments.find(r=>r.id===dep)?.status!=='archived')&&(!stream||s.catalog.streams.find(r=>r.id===stream)?.status!=='archived'))add(parent,'Place existing module','placements',{semester_id:sem,department_id:dep,stream_id:stream});
      };
      for(const sem of s.catalog.semesters){
        const f=folder(tree,sem.id,sem.label,sem.status);f.classList.add('ca-semester');item(f,'semesters',sem);placements(f,sem.id,null,null);
        if(sem.kind==='departmental'&&sem.status!=='archived')add(f,'Link department','departments',sem.id);
        for(const dep of s.catalog.departments.filter(d=>d.semester_id===sem.id)){
          const g=folder(f,dep.id,dep.label+' ['+dep.status+']');item(g,'departments',dep);placements(g,sem.id,dep.id,null);
          if(dep.status!=='archived'&&sem.status!=='archived'&&dep.identity_id)add(g,'Link stream','streams',dep.id);
          for(const stream of s.catalog.streams.filter(t=>t.department_id===dep.id)){
            const h=folder(g,stream.id,stream.label+' ['+stream.status+']');item(h,'streams',stream);placements(h,sem.id,dep.id,stream.id);
          }
        }
      }
      const all=folder(tree,'all-modules','All modules');all.classList.add('ca-root-list');add(all,'New module','modules');
      for(const m of s.catalog.modules){const line=node('div');item(line,'modules',m);all.append(line);}
      if(s.catalog.contentMetadataVersion!==2)tree.append(node('p','Unit and past-paper controls require the placement-owned database update. Existing curriculum controls remain available.'));
      const identities=folder(tree,'identities','Shared departments and streams');identities.classList.add('ca-root-list');add(identities,'New shared department','department_identities');
      for(const identity of s.catalog.department_identities){const f=folder(identities,identity.id,identity.label+' ['+identity.status+']');item(f,'department_identities',identity);
        if(identity.status!=='archived')add(f,'New shared stream','stream_identities',identity.id);
        for(const stream of s.catalog.stream_identities.filter(r=>r.department_identity_id===identity.id))item(f,'stream_identities',stream);
      }
      add(tree,'New semester','semesters');
      layout.append(tree);
      if(s.draft){const d=s.draft,form=node('form');form.className='ca-editor';
        const contentPlacement=contentEntity(d.entity)&&record(s,'placements',d.parent||d.row?.placement_id);
        d.parentArchived=contentEntity(d.entity)&&(contentPlacement?.status==='archived'||record(s,'modules',contentPlacement?.module_id)?.status==='archived');
        const heading=node('h3',d.entity==='placements'?(record(s,'modules',d.row?.module_id)?.label||'Add module')+' → '+locationLabel(s,d.row||d.parent):(d.create?'New ':'Edit ')+(d.row?.label||entityNames[d.entity]));heading.tabIndex=-1;form.append(heading);
        const path=d.entity==='departments'?locationLabel(s,{semester_id:d.parent||d.row?.semester_id}):d.entity==='streams'?locationLabel(s,{...record(s,'departments',d.parent||d.row?.department_id),department_id:d.parent||d.row?.department_id}):'';
        if(path)form.append(node('p','Location: '+path));
        const visible=node('p',visibility(s,d.entity,d.row));visible.className='ca-visibility';form.append(visible);
        if(d.entity==='placements')form.append(node('p','These controls affect this semester appearance only. The shared module and its questions stay unchanged.'));
        const technical=node('details');technical.className='ca-technical';technical.append(node('summary','Technical details'),node('p','ID: '+d.id),node('p','Parent: '+JSON.stringify(d.parent||{semester:d.row?.semester_id,department:d.row?.department_id,stream:d.row?.stream_id})));form.append(technical);
        if(d.entity==='modules')form.append(node('p',(d.row?.department_identity_id?'This module is restricted to '+(record(s,'department_identities',d.row.department_identity_id)?.label||'its department')+'. ':'This is a shared module. ')+'Creating a module does not add questions or make it available to students.'));
        if(d.entity==='module_placements')form.append(node('p','Location: '+locationLabel(s,d.parent)),node('p','This creates a department-owned module and its first draft appearance together. It can later be reused only in this department.'));
        if(contentEntity(d.entity)){
          const placement=record(s,'placements',d.parent||d.row?.placement_id),module=record(s,'modules',placement?.module_id),key=d.entity==='units'?'unit_key':'paper_key';
          form.append(node('p','Location: '+locationLabel(s,placement)+' → '+(module?.label||'Unavailable')),node('p','This defines a semester-specific content folder. Creating or publishing it does not upload questions or release private content.'));
          if(d.create){
            const label=node('label',d.entity==='units'?'Unit number':'Paper key (year and optional batch/session)'),input=node('input');
            input.name=key;input.type=d.entity==='units'?'number':'text';if(d.entity==='units'){input.min='1';input.step='1';}else input.maxLength=120;
            input.value=d.values[key];input.disabled=s.pending||s.loading||s.needsReload;
            input.addEventListener('input',()=>{d.values[key]=d.entity==='units'?(input.value===''?'':Number(input.value)):input.value;});label.append(input);form.append(label);
          }else form.append(node('p',(d.entity==='units'?'Unit number: ':'Paper key: ')+d.row[key]+' (cannot be changed)'));
          if(module?.status==='archived')form.append(node('p','The parent module is archived. Only archiving this entry is allowed.'));
        }
        if(d.review){const review=node('div');review.className='ca-review';review.append(node('strong','Review current saved values before retrying'));for(const [key,value] of Object.entries(d.initial))review.append(node('p',(key==='sort_order'?'Position':key==='label'?'Name':key)+': '+value));form.append(review);}
        const field=(name,multiline)=>{const label=node('label',name==='label'?'Label':'Description'),input=node(multiline?'textarea':'input');input.name=name;input.value=d.values[name];input.disabled=d.blocked||s.pending||s.loading||s.needsReload;input.addEventListener('input',()=>{d.values[name]=input.value;});label.append(input);form.append(label);};
        if(d.values.label!==undefined)field('label',false);if(d.entity==='modules'||d.entity==='module_placements')field('description',true);
        if(d.entity==='placements'){
          if('auto_enroll' in d.values){
            const label=node('label','Auto-enroll students'),toggle=node('input');toggle.type='checkbox';toggle.name='auto_enroll';toggle.checked=d.values.auto_enroll;
            toggle.disabled=d.blocked||s.pending||s.loading||s.needsReload;
            toggle.addEventListener('change',()=>{d.values.auto_enroll=toggle.checked;});label.prepend(toggle);form.append(label,
              node('p','Add this module when a student joins this semester and applicable department/stream. Students can remove it. Changes apply to future joins; existing selections and progress stay intact.'));
          }else form.append(node('p','Auto-enrollment settings require the semester enrollment database update.'));
        }
        const order=node('label','Position in list'),number=node('input');number.type='number';number.name='sort_order';number.value=d.values.sort_order;number.disabled=d.blocked||s.pending||s.loading||s.needsReload;number.addEventListener('input',()=>{d.values.sort_order=number.value===''?NaN:Number(number.value);});order.append(number);form.append(order,node('small','Lower numbers appear first. Save changes to apply the position.'));
        const choose=(name,rows)=>{const label=node('label',name==='identity_id'?'Shared identity':'Existing module'),select=node('select');select.name=name;const blank=node('option','Choose…');blank.value='';select.append(blank);for(const row of rows.filter(r=>r.status!=='archived')){const option=node('option',row.label+' ['+row.status+']');option.value=row.id;select.append(option);}select.value=d.values[name];select.disabled=d.blocked||s.pending||s.loading||s.needsReload;select.addEventListener('change',()=>{d.values[name]=select.value;});label.append(select);form.append(label);};
        if('identity_id' in d.values){const dep=s.catalog.departments.find(r=>r.id===(d.parent||d.row?.department_id));choose('identity_id',d.entity==='departments'?s.catalog.department_identities:s.catalog.stream_identities.filter(i=>i.department_identity_id===dep?.identity_id));}
        if('module_id' in d.values){const dep=record(s,'departments',d.parent?.department_id||d.row?.department_id),rows=s.catalog.modules.filter(m=>!m.department_identity_id||m.department_identity_id===dep?.identity_id);choose('module_id',rows);}
        if(d.row?.identity_id)form.append(node('p','Shared name: '+(record(s,d.entity==='departments'?'department_identities':'stream_identities',d.row.identity_id)?.label||'Unavailable')+' — edit it under Shared departments and streams.'));
        if(d.create&&d.entity==='semesters'){const label=node('label','Semester type'),select=node('select');select.name='kind';for(const kind of ['common','departmental']){const o=node('option',kind);o.value=kind;select.append(o);}select.value=d.values.kind;select.disabled=s.pending;select.addEventListener('change',()=>{d.values.kind=select.value;});label.append(select);form.append(label);}
        if(d.blocked)form.append(node('p','Read-only: archived or unavailable record.'));
        if(d.parentArchived)for(const input of form.querySelectorAll('input,textarea,select'))input.disabled=true;
        const submit=node('button',s.pending?'Saving…':d.create?'Create draft':d.entity==='placements'?'Save appearance':'Save changes');submit.type='submit';submit.className='ca-primary';submit.disabled=d.blocked||d.parentArchived||s.pending||s.loading||s.needsReload||navigator.onLine===false;
        const actions=node('div');actions.className='ca-actions';actions.append(submit,button('Close form',()=>{if(canLeave())draw(s);}));form.append(actions);
        if(!d.create&&!d.blocked){const publishing=node('section');publishing.className='ca-publication';publishing.append(node('h4','Visibility & archive'),node('p',d.entity==='placements'?'Publish or hide this appearance. Archiving preserves the module and history.':'Publishing requires published parents. Archiving hides descendants and preserves history.'));
          const controls=node('div');controls.className='ca-actions';for(const target of ['draft','published','archived'].filter(status=>status!==d.row.status&&(!d.parentArchived||status==='archived'))){const b=button(target==='published'?'Publish':target==='archived'?'Archive':'Return to draft',()=>setStatus(s,target));if(target==='archived')b.className='ca-danger';b.disabled=s.pending||s.loading||s.needsReload||navigator.onLine===false;controls.append(b);}publishing.append(controls);form.append(publishing);}
        if(!d.create&&contentEntity(d.entity)){
          const danger=node('section');danger.className='ca-publication ca-permanent-delete';
          danger.append(
            node('h4','Permanent deletion'),
            node('p','Permanently deletes this '+(d.entity==='papers'?'past paper':'unit')+', its uploaded drafts, published versions, question ID claims, and Cloudflare R2 files. Frees its key for clean re-import.')
          );
          const ds=d.deleteState;
          if(!ds?.open){
            const openDel=button('Delete permanently',()=>{
              if(s.pending||s.loading||s.needsReload)return;
              d.deleteState={open:true,text:'',force:false,history:null};
              draw(s);
              s.host.querySelector('.ca-delete-confirm-input')?.focus?.({preventScroll:true});
            });
            openDel.className='ca-danger';
            openDel.disabled=s.pending||s.loading||s.needsReload||navigator.onLine===false;
            const actionsWrap=node('div');actionsWrap.className='ca-actions';actionsWrap.append(openDel);
            danger.append(actionsWrap);
          }else{
            const box=node('div');box.className='ca-delete-box';
            const keyVal=d.entity==='papers'?d.row?.paper_key:d.row?.unit_key;
            box.append(node('p','Target: '+(d.row?.label||d.id)+(keyVal!==undefined?' (key: '+keyVal+')':'')+'. This cannot be undone.'));
            const confirmBtn=button(s.pending?'Deleting…':'Confirm permanent delete',()=>permanentDelete(s));
            confirmBtn.className='ca-danger ca-danger-solid';
            const syncConfirmDisabled=()=>{
              const typed=String(ds.text||'').trim()==='DELETE';
              const historyOk=!ds.history||Boolean(ds.force);
              confirmBtn.disabled=!typed||!historyOk||s.pending||s.loading||s.needsReload||navigator.onLine===false;
            };
            if(ds.history){
              const warn=node('div');warn.className='ca-delete-history-warn';
              warn.append(node('p','Saved student history found: '+ds.history.answerCount+' answer'+(ds.history.answerCount===1?'':'s')+' across '+ds.history.sessionCount+' session'+(ds.history.sessionCount===1?'':'s')+'.'));
              const forceLabel=node('label');forceLabel.className='ca-delete-force';
              const forceChk=node('input');forceChk.type='checkbox';forceChk.checked=Boolean(ds.force);forceChk.disabled=s.pending;
              forceChk.addEventListener('change',()=>{ds.force=forceChk.checked;syncConfirmDisabled();});
              forceLabel.append(forceChk,node('span','Force delete including these saved student attempts'));
              warn.append(forceLabel);
              box.append(warn);
            }
            const inputLabel=node('label','Type DELETE to confirm');
            const input=node('input');input.type='text';input.className='ca-delete-confirm-input';
            input.placeholder='DELETE';input.autocomplete='off';input.value=ds.text||'';input.disabled=s.pending;
            input.addEventListener('input',()=>{ds.text=input.value;syncConfirmDisabled();});
            inputLabel.append(input);
            box.append(inputLabel);
            syncConfirmDisabled();
            const cancelBtn=button('Cancel',()=>{if(s.pending)return;d.deleteState=null;draw(s);});
            cancelBtn.disabled=s.pending;
            const delActions=node('div');delActions.className='ca-actions';delActions.append(confirmBtn,cancelBtn);
            box.append(delActions);
            danger.append(box);
          }
          form.append(danger);
        }
        form.addEventListener('submit',e=>{e.preventDefault();save(s);});layout.append(form);
      }else{
        const empty=node('aside');empty.className='ca-editor ca-empty';empty.append(node('h3','Select an item to begin'),node('p','Expand a semester to see its modules. Choose Manage appearance to control where a module is shown, or Edit shared module to change its name everywhere.'));layout.append(empty);
      }
      section.append(layout);
    }
    s.host.append(section);
  }
  function open({host}){close();if(!allowed()){host.textContent='Access denied.';return;}const s={host,owner:getUserId(),generation:generation(),catalog:null,draft:null,expanded:new Set(['all-modules']),message:'',loading:false,pending:false};active=s;load(s);}
  window.addEventListener('mora-auth-ready',checkAccess);
  window.addEventListener('online',()=>{if(active)draw(active);});
  window.addEventListener('offline',()=>{if(active)draw(active);});
  window.addEventListener('beforeunload',event=>{if(current(active||{})&&dirty(active)){event.preventDefault();event.returnValue='';}});
  window.MoraCurriculumAdmin={open,close,canLeave,checkAccess};
})();
