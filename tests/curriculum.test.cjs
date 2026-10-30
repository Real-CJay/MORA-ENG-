const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
function environment(storage=new Map()){
  const events={},c={SUBJECTS:fixture.subjects(),setTimeout,clearTimeout,navigator:{onLine:true},
    localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},addEventListener:(n,f)=>events[n]=f};
  c.window=c;vm.createContext(c);
  vm.runInContext(read('js/curriculum_registry.js')+'\n'+read('js/curriculum_module_adapter.js'),c);
  let reply=fixture.snapshot(),account=0,nav=0,busy=false,rpc=async()=>({data:reply});
  const options={project:'synthetic-project',rpc:(...args)=>rpc(...args),accountGeneration:()=>account,navigationGeneration:()=>nav,isBusy:()=>busy};
  return {c,api:c.MoraCurriculum,storage,options,events,setReply:v=>reply=v,setRpc:v=>rpc=v,account:()=>account++,navigate:()=>nav++,busy:v=>busy=v};
}

test('shared department filter spans semesters, survives renames/cache, rejects broken identities',async()=>{
 const e=environment(),data=fixture.identitySnapshot();
 data.semesters.push({id:'sem3',label:'Semester 3',kind:'departmental',status:'published',sort_order:3});
 data.departments.push({...data.departments[0],id:'mechanical3',semester_id:'sem3'});
 data.placements.push({...data.placements.find(p=>p.id==='shared_math'),id:'shared3',semester_id:'sem3',department_id:'mechanical3',stream_id:null});
 e.setReply(data);await e.api.initialize(e.options);
 assert.deepEqual(Array.from(e.api.departmentModules('identity_mechanical'),g=>g.semester.id),['sem2','sem3']);
 for(const g of e.api.departmentModules('identity_mechanical'))assert.equal(g.modules[0].key,'math');
 data.revision++;data.department_identities[0].label='Renamed';await e.api.refresh();
 assert.equal(e.c.getDepartments('sem3')[0].label,'Renamed');
 const offline=environment(e.storage);offline.setRpc(async()=>{throw Error('offline');});await offline.api.initialize(offline.options);
 assert.equal(offline.api.departmentModules('identity_mechanical').length,2);
 for(const mutate of [d=>d.department_identities[0].status='draft',d=>d.departments[0].identity_id='missing',d=>d.stream_identities[0].department_identity_id='missing',d=>d.departments.push({...d.departments[0],id:'duplicate'})]){
  const invalid=structuredClone(data);mutate(invalid);assert.throws(()=>e.api.validateSnapshot(invalid),/INVALID_CATALOG/);
 }
});
test('read-only enrollment catalog groups stable departments across semesters and keeps shared modules',async()=>{
  const e=environment(),data=fixture.identitySnapshot();
  const row=(id,label,sort_order)=>({id,label,status:'published',sort_order});
  for(const number of [3,4,8])data.semesters.push({...row('sem'+number,'Semester '+number,number),kind:'departmental'});
  data.departments.push({...row('mechanical3','Old Mechanical label',0),semester_id:'sem3',identity_id:'identity_mechanical'});
  data.streams.push({...row('mechatronics3','Old stream label',0),department_id:'mechanical3',identity_id:'identity_mechatronics'});
  data.placements.push({...row('shared_math_sem3','',0),module_id:'math',semester_id:'sem3',department_id:'mechanical3',stream_id:'mechatronics3'});
  e.setReply(data);await e.api.initialize(e.options);
  vm.runInContext(read('js/app_enrollment_catalog.js'),e.c);
  const source={getSemesters:e.c.getSemesters,getDepartments:e.c.getDepartments,getStreams:e.c.getStreams,
    getModules:e.c.getModules,getStatus:e.api.getStatus};
  const catalog=e.c.MoraEnrollmentCatalog;
  const all=catalog.build({departmentId:'identity_mechanical'},source);
  assert.deepEqual(Array.from(all.groups,g=>g.semester.id),['sem2','sem3','sem4','sem8']);
  assert.equal(all.departments.filter(d=>d.id==='identity_mechanical').length,1);
  assert.equal(all.groups.find(g=>g.semester.id==='sem4').modules.length,0);
  assert.equal(all.groups.find(g=>g.semester.id==='sem8').modules.length,0);
  assert.equal(all.groups.find(g=>g.semester.id==='sem2').modules[0].module.key,'math');
  assert.equal(all.groups.find(g=>g.semester.id==='sem3').modules[0].module.key,'math');
  assert.equal(all.common.some(item=>item.module.key==='math'),true);
  const filtered=catalog.build({departmentId:'identity_mechanical',semesterId:'sem3',streamId:'identity_mechatronics'},source);
  assert.deepEqual(Array.from(filtered.groups,g=>g.semester.id),['sem3']);
  assert.equal(filtered.groups[0].modules[0].streamId,'mechatronics3');
  assert.equal(filtered.groups[0].modules[0].module.placementId,'shared_math_sem3');
  data.revision++;data.department_identities[0].label='Renamed Mechanical';data.stream_identities[0].label='Renamed Mechatronics';
  await e.api.refresh();
  const renamed=catalog.build({departmentId:'identity_mechanical',streamId:'identity_mechatronics'},source);
  assert.equal(renamed.departments.find(d=>d.id==='identity_mechanical').label,'Renamed Mechanical');
  assert.equal(renamed.streams[0].label,'Renamed Mechatronics');
  const cached=environment(e.storage);cached.setRpc(async()=>{throw Error('offline');});await cached.api.initialize(cached.options);
  vm.runInContext(read('js/app_enrollment_catalog.js'),cached.c);
  assert.equal(cached.c.MoraEnrollmentCatalog.build({departmentId:'identity_mechanical'},
    {getSemesters:cached.c.getSemesters,getDepartments:cached.c.getDepartments,getStreams:cached.c.getStreams,
      getModules:cached.c.getModules}).groups.length,4);
  const legacy=environment();await legacy.api.initialize(legacy.options);
  vm.runInContext(read('js/app_enrollment_catalog.js'),legacy.c);
  const legacyCatalog=legacy.c.MoraEnrollmentCatalog.build({departmentId:'mechanical'},
    {getSemesters:legacy.c.getSemesters,getDepartments:legacy.c.getDepartments,getStreams:legacy.c.getStreams,
      getModules:legacy.c.getModules});
  assert.equal(legacyCatalog.departments.length,0);
  assert.equal(legacyCatalog.identityUnavailable,true);
});
test('catalog direct route restores filters without changing quiz or progress state',()=>{
  const app=read('quiz_app.js'),slice=(start,end)=>app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));
  const state={screen:'landing',currentSubject:'materials',appMode:null,topics:[1],curriculumRoute:null,
    enrollmentDepartment:'',enrollmentSemester:'',enrollmentStream:'',questions:[]};
  let rendered=0,saves=0;
  const c={state,window:{MoraCurriculum:{applyPending(){}}},location:{pathname:'/catalog'},
    SUBJECTS:{materials:{}},console,history:{replaceState(){}},canUseAppHistory:()=>true,
    routePayloadForState:()=>({}),routeForState:()=>'/catalog',renderApp:()=>{rendered++;},
    loadCurrentSubjectHistory:async()=>{},dbLoadFlags:async()=>{},dbLoadPerformance:async()=>{},
    reportSaveFailure:()=>{},isSyntheticDevSubject:()=>false,finishAppTutorial:()=>{},
    enterQuestionDirectoryBrowseState:()=>{},setupRouteDefaults:()=>{},resolveCurriculumRoute:()=>null,
    _isApplyingRoute:false,_lastRoutePath:'',saveAttempt:()=>{saves++;}};
  vm.createContext(c);
  vm.runInContext(slice('function applyRoute(', 'function confirmLeaveActiveQuiz('),c);
  c.applyRoute('/catalog',{enrollmentDepartment:'identity_mechanical',enrollmentSemester:'sem3',enrollmentStream:'identity_mechatronics'});
  assert.equal(state.screen,'enrollmentCatalog');assert.equal(state.enrollmentDepartment,'identity_mechanical');
  assert.equal(state.enrollmentSemester,'sem3');assert.equal(state.enrollmentStream,'identity_mechatronics');
  assert.equal(rendered,1);assert.equal(saves,0);
  c.routeSubjectKey=()=>state.currentSubject;c.curriculumRouteForSubject=()=>'';
  vm.runInContext(slice('function routeForState()', 'function routePayloadForState()'),c);
  assert.equal(c.routeForState(),'/catalog');
});
test('published placements share original subject/answer identity; streams and unavailable modules',async()=>{
  const e=environment(),q=e.c.SUBJECTS.math.pastUnit;
  await e.api.initialize(e.options);
  const selected=e.c.resolveModuleSelection({semesterId:'sem2',departmentId:'mechanical',streamId:'mechatronics',moduleKey:'math'});
  assert.equal(selected.subjectEntry,e.c.SUBJECTS.math);assert.equal(selected.dataKey,'math');
  assert.equal(e.c.getModules('sem2','mechanical','mechatronics')[0].pastUnit,q);
  assert.equal(e.c.getModules('sem2','mechanical').length,0);
  assert.equal(e.c.resolveModuleSelection({semesterId:'sem2',departmentId:'civil',streamId:'mechatronics',moduleKey:'math'}),null);
  assert.equal(e.c.getStreams('sem2','mechanical').length,1);
  assert.equal(e.c.getModules('sem1').find(m=>m.key==='empty').available,false);
  assert.equal(e.api.isModuleAvailable('empty'),false);
  assert.equal(e.c.SUBJECTS.math.semesterId,'sem1');
  const reordered=fixture.snapshot(2);
  reordered.placements.find(p=>p.module_id==='math'&&p.semester_id==='sem1').sort_order=-1;
  e.setReply(reordered);await e.api.refresh();
  assert.equal(e.c.getModules('sem1')[0].key,'math');
});
test('remote catalog candidate is placement-scoped and never inserted into bundled SUBJECTS',async()=>{
  const e=environment(),data=fixture.contentSnapshot();
  data.units=data.units.filter(row=>row.status==='published');
  data.units.push({id:'empty_unit',placement_id:'empty_module',unit_key:1,label:'Remote synthetic unit',status:'published',sort_order:0});
  e.setReply(data);await e.api.initialize(e.options);
  const card=e.c.getModules('sem1').find(m=>m.key==='empty');
  assert.equal(card.placementId,'empty_module');
  assert.equal(card.remoteCandidate,true);
  assert.equal(card.available,false); // Publication still requires a server list.
  assert.equal(e.c.resolveModuleSelection({semesterId:'sem1',moduleKey:'empty'}).placementId,'empty_module');
  assert.equal(e.c.SUBJECTS.empty,undefined);
  assert.deepEqual(Array.from(e.api.getModuleEntries('empty','empty_module').units,u=>u.id),['empty_unit']);
  assert.deepEqual(Array.from(e.api.getModuleEntries('math','shared_math').units,u=>u.id),['unit_math_sem2']);
});
test('public cache survives outage, corrupt cache falls back, empty snapshots remain empty',async()=>{
  const store=new Map(),e=environment(store);await e.api.initialize(e.options);
  const offline=environment(store);offline.setRpc(async()=>({error:{message:'offline'}}));await offline.api.initialize(offline.options);
  assert.equal(offline.api.getStatus().source,'cache');assert.equal(offline.c.getSemesters().length,2);
  const empty=fixture.snapshot(2);for(const name of ['semesters','departments','streams','modules','placements'])empty[name]=[];
  e.setReply(empty);await e.api.refresh();assert.equal(e.c.getSemesters().length,0);assert.equal(e.api.isModuleAvailable('math'),false);
  const restart=environment(store);restart.setRpc(async()=>{throw Error('offline');});await restart.api.initialize(restart.options);
  assert.equal(restart.c.getModules('sem1').length,0);
  store.set('mora_curriculum_v1:synthetic-project','corrupt');const corrupt=environment(store);corrupt.setRpc(async()=>({error:{}}));await corrupt.api.initialize(corrupt.options);
  assert.equal(corrupt.api.getStatus().source,'bundled');assert.equal(corrupt.c.getModules('sem1').length,4);
});
test('drafts, malicious styles, duplicate placements and broken parents cannot enter cache',async()=>{
  const e=environment();await e.api.initialize(e.options);const saved=e.storage.values().next().value;
  for(const mutate of [s=>s.visibility='admin',s=>s.modules[0].status='draft',s=>s.modules[0].color='red; bad',s=>s.modules[0].icon='<svg onload=bad>',s=>s.placements.push({...s.placements[0],id:'duplicate'}),s=>s.streams[0].department_id='missing']){
    const bad=fixture.snapshot(2);mutate(bad);e.setReply(bad);await e.api.refresh();
    assert.equal(e.api.getStatus().revision,1);assert.equal(e.storage.values().next().value,saved);
  }
});
test('stale requests and account/navigation changes cannot replace current catalog',async()=>{
  const e=environment();await e.api.initialize(e.options);
  let release;e.setRpc(()=>new Promise(r=>release=r));let pending=e.api.refresh();
  e.setReply(fixture.snapshot(3));e.setRpc(async()=>({data:fixture.snapshot(3)}));await e.api.refresh();
  release({data:fixture.snapshot(2)});await pending;assert.equal(e.api.getStatus().revision,3);
  for(const invalidate of [()=>{e.account();e.api.invalidate();},()=>e.navigate()]){
    e.setRpc(()=>new Promise(r=>release=r));pending=e.api.refresh();invalidate();release({data:fixture.snapshot(4)});await pending;
    assert.equal(e.api.getStatus().revision,3);
  }
});
test('refresh during an attempt is deferred; admin data never becomes a public cache',async()=>{
  const e=environment();await e.api.initialize(e.options);e.busy(true);
  const next=fixture.snapshot(2);next.placements=next.placements.filter(p=>p.module_id!=='math');e.setReply(next);await e.api.refresh();
  assert.equal(e.api.isModuleAvailable('math'),true);e.busy(false);e.api.applyPending();assert.equal(e.api.isModuleAvailable('math'),false);
  const saved=e.storage.values().next().value;
  e.setRpc(async(name,args)=>({data:{...fixture.snapshot(3),visibility:args.p_admin?'admin':'published'}}));
  assert.equal((await e.api.adminSnapshot()).visibility,'admin');assert.equal(e.storage.values().next().value,saved);
  e.c.navigator.onLine=false;await assert.rejects(e.api.write('modules','archive','math',{},2),/OFFLINE/);
  e.c.navigator.onLine=true;e.setRpc(async()=>({error:{message:'CATALOG_CONFLICT'}}));await assert.rejects(e.api.write('modules','archive','math',{},2),/CONFLICT/);
});
test('old and new curriculum URLs resolve through actual placement adapter',async()=>{
  const e=environment();await e.api.initialize(e.options);
  const app=read('quiz_app.js');
  const section=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)));
  vm.runInContext(section('function curriculumPathForSelection(','function curriculumRouteForSubject(')+section('function resolveCurriculumRoute(','function applyRoute('),e.c);
  assert.equal(e.c.curriculumPathForSelection('sem1',null,'math'),'/semester/sem1/math');
  const url=e.c.curriculumPathForSelection('sem2','mechanical','math','mechatronics');
  assert.equal(e.c.resolveCurriculumRoute(url.split('/').filter(Boolean)).dataKey,'math');
  assert.equal(e.c.resolveCurriculumRoute(['semester','sem2','civil','mechatronics','math']).ok,false);
  assert.ok(app.indexOf('await window.MoraCurriculum.initialize')<app.lastIndexOf('initRouter();'));
  const loaded=[];
  Object.assign(e.c,{state:{currentSubject:'materials',questions:[]},location:{pathname:'/'},
    setupRouteDefaults:()=>{},renderApp:()=>{},isSyntheticDevSubject:()=>false,
    isRemoteModule:()=>false,loadRemoteCatalog:()=>{},
    loadCurrentSubjectHistory:async()=>loaded.push(e.c.state.currentSubject),reportSaveFailure:()=>{},
    dbLoadFlags:async()=>{},dbLoadPerformance:async()=>{}});
  vm.runInContext(section('function applyRoute(','function confirmLeaveActiveQuiz()')
    +section('function backToCurriculumModules()','function openCurriculumModule('),e.c);
  e.c.applyRoute(url,null);
  assert.equal(e.c.state.screen,'subjectHome');assert.equal(loaded.at(-1),'math');
  e.c.writeCurriculumRootState=()=>{};e.c.backToCurriculumModules();
  assert.equal(e.c.state.curriculumStream,'mechatronics');
  e.c.applyRoute('/',{screen:'curriculumModules',curriculumSemester:'sem2',curriculumDepartment:'mechanical',curriculumStream:'mechatronics',subject:'math'});
  assert.equal(e.c.state.screen,'curriculumModules');assert.equal(e.c.state.curriculumStream,'mechatronics');
  e.c.applyRoute('/semester/sem1/fluid',null);assert.equal(loaded.at(-1),'fluid');
  const archived=fixture.snapshot(2);archived.placements=archived.placements.filter(p=>p.module_id!=='math');
  e.setReply(archived);await e.api.refresh();
  e.c.applyRoute('/subjects/math/target',null);assert.equal(e.c.state.screen,'landing');
  assert.match(e.c.state.curriculumError,/unavailable/);
});

test('unchanged catalog refresh still notifies views when loading finishes',async()=>{
 const e=environment();let notifications=0;e.options.onChange=()=>notifications++;
 await e.api.initialize(e.options);let release;const before=notifications;
 e.setRpc(()=>new Promise(r=>release=r));const pending=e.api.refresh();
 assert.equal(e.api.getStatus().loading,true);release({data:fixture.snapshot()});await pending;
 assert.equal(e.api.getStatus().loading,false);assert.equal(notifications,before+1);
});
