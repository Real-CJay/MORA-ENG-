const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
async function environment(){
  let data=fixture.identitySnapshot();
  const c={SUBJECTS:fixture.subjects(),navigator:{onLine:true},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout};
  c.window=c;vm.createContext(c);
  vm.runInContext(read('js/curriculum_registry.js')+read('js/curriculum_module_adapter.js')+read('js/app_enrolled_dashboard.js'),c);
  await c.MoraCurriculum.initialize({project:'synthetic-dashboard',rpc:async()=>({data}),accountGeneration:()=>0,navigationGeneration:()=>0,isBusy:()=>false});
  const source={getSemesters:c.getSemesters,getDepartments:c.getDepartments,getStreams:c.getStreams,getModules:c.getModules,getStatus:c.MoraCurriculum.getStatus};
  return {c,source,api:c.MoraEnrolledDashboard,data,replace:async next=>{data=next;await c.MoraCurriculum.refresh();}};
}
const ready=ids=>({status:'ready',ids,error:''});
test('dashboard joins enrollment IDs to published placements once per module, preserving route context',async()=>{
  const e=await environment(),modules=e.api.build(ready(['math']),e.source);
  assert.equal(modules.length,1);assert.equal(modules[0].key,'math');assert.equal(modules[0].locations.length,2);
  for(const location of modules[0].locations){
    const resolved=e.c.resolveModuleSelection({...location,moduleKey:'math'});
    assert.equal(resolved.dataKey,'math');
  }
  const html=e.api.render(ready(['math']),e.source,'Student <A>');
  assert.doesNotMatch(html,/Student|continue learning/);
  assert.match(html,/<h1>My Modules<\/h1>\s*<button [^>]+data-dashboard-catalog>Browse modules<\/button>/);
  assert.equal((html.match(/data-enrolled-module=/g)||[]).length,1);
  assert.doesNotMatch(html,/Synthetic fluid|Synthetic materials|Synthetic mechanics/);
  assert.match(html,/data-curriculum-stream="mechatronics"/);
  const next=fixture.identitySnapshot();next.revision=2;
  next.modules.find(m=>m.id==='math').label='Renamed module';
  next.department_identities[0].label='Renamed department';
  await e.replace(next);
  assert.match(e.api.render(ready(['math']),e.source,'Student'),/Renamed module/);
  assert.match(e.api.render(ready(['math']),e.source,'Student'),/Renamed department/);
});
test('dashboard distinguishes empty, failed, loading, guest and unavailable curriculum without leaking stale cards',async()=>{
  const e=await environment();
  assert.match(e.api.render(ready([]),e.source,'Student'),/haven’t enrolled/);
  for(const status of ['guest','loading','error']){
    const html=e.api.render({status,ids:['math'],error:'Unavailable'},e.source,'Student');
    assert.doesNotMatch(html,/data-enrolled-module=/);
    assert.doesNotMatch(html,/haven’t enrolled/);
  }
  assert.match(e.api.render({status:'error',ids:['math'],error:'Unavailable'},e.source,'Student'),/data-dashboard-enrollment-retry/);
  assert.doesNotMatch(e.api.render(ready(['math']),{...e.source,getStatus:()=>({source:'bundled'})},'Student'),/data-enrolled-module=/);
  assert.match(e.api.render(ready(['math']),{...e.source,getStatus:()=>({source:'cache'})},'Student'),/Showing cached curriculum/);
  const next=fixture.identitySnapshot();next.revision=2;
  next.modules=next.modules.filter(m=>m.id!=='math');next.placements=next.placements.filter(p=>p.module_id!=='math');
  await e.replace(next);
  const html=e.api.render(ready(['math']),e.source,'Student');
  assert.match(html,/currently unavailable/);assert.doesNotMatch(html,/Synthetic math/);
});
test('semester-wide shared placements use valid department routes and deduplicate inherited stream entries',async()=>{
  const e=await environment(),next=fixture.identitySnapshot();next.revision=2;
  next.placements.push({id:'all_sem2_fluid',module_id:'fluid',semester_id:'sem2',department_id:null,stream_id:null,status:'published',sort_order:0});
  await e.replace(next);
  const modules=e.api.build(ready(['fluid']),e.source);
  assert.equal(modules.length,1);assert.equal(modules[0].locations.length,3);
  for(const location of modules[0].locations){
    if(location.semesterId==='sem2')assert.ok(location.departmentId);
    assert.equal(e.c.resolveModuleSelection({...location,moduleKey:'fluid'}).dataKey,'fluid');
  }
});
test('production dashboard wrapper renders account enrollment without reading or writing progress',async()=>{
  const e=await environment(),auth=read('auth.js');
  e.c.getDisplayName=()=> 'Student';e.c.getUserId=()=> 'synthetic-student';e.c.MoraEnrollments={snapshot:()=>ready(['fluid'])};
  e.c.dbLoadLearningSnapshot=()=>{throw Error('Dashboard must not load global progress');};
  vm.runInContext(auth.slice(auth.indexOf('async function renderDashboard()'),auth.indexOf('async function renderProfilePage()')),e.c);
  const html=await e.c.renderDashboard();assert.match(html,/Synthetic fluid/);assert.doesNotMatch(html,/Synthetic math/);
});
test('Modules views wait for enrollment and avoid duplicate reads',()=>{
  const app=read('quiz_app.js');
  const start=app.indexOf("  if (studyLayout === 'modules')");
  const branch=app.slice(start,app.indexOf("  if (state.screen === 'landing')",start));
  const pending=app.slice(app.indexOf('function enrollmentReadPending('),app.indexOf('function renderAsyncPage('));
  let status='idle',refreshes=0,loading=0,commits=0;
  const c={state:{screen:'enrollmentCatalog'},studyLayout:'modules',_navigationEpoch:1,authGeneration:1,_moduleEnrollmentRefreshKey:'',
    window:{MoraEnrollments:{snapshot:()=>({status}),refresh:()=>{refreshes++;status='loading';}}},
    app:{},showStudyMenuLoading(){loading++;},commitStudyMenu(){commits++;},
    renderEnrollmentCatalog(){},renderDashboard(){},renderAsyncPage(html,commit){commit(html);}};
  vm.createContext(c);vm.runInContext(pending+'function drawModules(){'+branch+'}',c);
  c.drawModules();c.drawModules();assert.equal(refreshes,1);assert.equal(loading,2);assert.equal(commits,0);
  status='ready';c.drawModules();assert.equal(commits,1);
  c.state.screen='dashboard';c._navigationEpoch++;c.drawModules();assert.equal(refreshes,2);
  c.authGeneration++;c.drawModules();assert.equal(refreshes,2);
  status='error';c.drawModules();assert.equal(commits,2);
});
