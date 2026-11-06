const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs'),read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
async function environment(){
 const data=fixture.identitySnapshot();for(const p of data.placements)p.auto_enroll=p.id==='sem1_math';
 const c={SUBJECTS:fixture.subjects(),navigator:{onLine:true},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout};c.window=c;vm.createContext(c);
 for(const f of ['js/curriculum_registry.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js'])vm.runInContext(read(f),c);
 await c.MoraCurriculum.initialize({project:'synthetic-semester-views',rpc:async()=>({data}),accountGeneration:()=>0,navigationGeneration:()=>0,isBusy:()=>false});
 return {c,data,source:{getSemesters:c.getSemesters,getDepartments:c.getDepartments,getStreams:c.getStreams,getModules:c.getModules,getStatus:c.MoraCurriculum.getStatus}};
}
const semester=(...ids)=>({status:'ready',ids,pending:[],records:ids.map(semester_id=>({semester_id,department_id:semester_id==='sem2'?'mechanical':null,stream_id:semester_id==='sem2'?'mechatronics':null}))});
const modules=(...ids)=>({status:'ready',ids,pending:[],error:''});

test('desktop catalogue compacts membership without losing placement, enrollment or retry controls',async()=>{
 const {c,source}=await environment();c.MoraDesktopUI={isDesktop:()=>true,artwork:()=>'<svg aria-hidden="true"></svg>'};
 const {JSDOM}=require('jsdom');
 const dom=new JSDOM(c.MoraEnrollmentCatalog.renderSemester({semesterId:'sem1'},source,modules('math'),semester('sem1')));
 try{const d=dom.window.document;assert(d.querySelector('.demo-catalog-heading [data-enrollment-semester="sem1"]'));
  assert.equal(d.querySelector('.demo-catalog-membership').open,false);assert(d.querySelector('[data-semester-action="remove"]'));
  assert(d.querySelector('[data-curriculum-semester="sem1"][data-curriculum-module]'));assert(d.querySelector('[data-enrollment-toggle]'));
 }finally{dom.window.close()}
 const waiting=new JSDOM(c.MoraEnrollmentCatalog.renderSemester({semesterId:'sem1'},source,modules(),semester()));
 try{assert.equal(waiting.window.document.querySelector('.demo-catalog-membership').open,true);assert(waiting.window.document.querySelector('[data-semester-action="add"]'))}finally{waiting.window.close()}
});

test('home distinguishes pending authentication and membership from confirmed empty enrollment',()=>{
 const app=read('quiz_app.js'),c={SUBJECTS:{},state:{},localStorage:{getItem:()=>null},
  isLoggedIn:()=>false,curriculumHelpersReady:()=>true,escapeHTML:String,
  ensureCurriculumHomeSelection:()=>({semesters:[]}),authReady:false};
 let membership={status:'guest',ids:[]};
 c.window={MoraSemesterEnrollments:{snapshot:()=>membership}};vm.createContext(c);
 vm.runInContext(app.slice(app.indexOf('function renderLanding()'),app.indexOf('function renderEnrollmentCatalog()')),c);
 const pending=()=>{const html=c.renderLanding();assert.match(html,/Loading your semesters/);assert.doesNotMatch(html,/0 enrolled|Join a semester to see/);};
 pending();c.authReady=true;
 for(const status of ['idle','loading']){membership={status,ids:[]};pending();}
 membership={status:'error',ids:[],error:'Enrollment unavailable'};
 assert.match(c.renderLanding(),/Unavailable/);assert.doesNotMatch(c.renderLanding(),/0 enrolled/);
 membership={status:'ready',ids:[]};assert.match(c.renderLanding(),/0 enrolled/);assert.match(c.renderLanding(),/Join a semester to see/);
 c.ensureCurriculumHomeSelection=()=>({semesters:[{id:'sem1',label:'Synthetic semester'}]});
 c.isArchived=()=>false;membership={status:'ready',ids:['sem1']};
 assert.match(c.renderLanding(),/1 enrolled/);assert.match(c.renderLanding(),/Synthetic semester/);
 membership={status:'loading',ids:['sem1']};pending();
 membership={status:'guest',ids:[]};c.isLoggedIn=()=>true;pending();
 c.isLoggedIn=()=>false;membership={status:'ready',ids:['sem1']};
 c.ensureCurriculumHomeSelection=()=>({semesters:[]});
 c.window.MoraCurriculum={getStatus:()=>({loading:true})};pending();
});
test('semester-first catalog retains strict placement defaults and selected department context',async()=>{
 const {c,data,source}=await environment(),api=c.MoraEnrollmentCatalog;
 assert.equal(api.buildSemester({},source).modules.length,0,'choose a semester before modules');
 assert.equal(api.buildSemester({semesterId:'sem1'},source).modules.find(i=>i.module.key==='math').module.autoEnroll,true);
 assert.equal(api.buildSemester({semesterId:'sem2'},source).modules.length,0,'departmental selection requires a department');
 const joined=api.buildSemester({semesterId:'sem2',departmentId:'civil'},source,semester('sem2'));
 assert.equal(joined.departmentId,'mechanical');assert.equal(joined.streamId,'mechatronics');assert.ok(joined.modules.some(i=>i.module.key==='math'));
 const invalid=structuredClone(data);invalid.placements[0].auto_enroll='true';assert.throws(()=>c.MoraCurriculum.validateSnapshot(invalid),/INVALID_CATALOG/);
 const old=structuredClone(data);for(const p of old.placements)delete p.auto_enroll;assert.equal(c.MoraCurriculum.validateSnapshot(old).placements[0].auto_enroll,false);
});
test('personal modules intersect semester membership and canonical module selection without stale-card leaks',async()=>{
 const {c,source}=await environment(),api=c.MoraEnrolledDashboard;
 assert.equal(api.build(modules('math','fluid'),source,semester()).length,0);
 const one=api.build(modules('math'),source,semester('sem2'));assert.equal(one.length,1);assert.equal(one[0].locations.length,1);assert.equal(one[0].locations[0].semesterId,'sem2');
 const both=api.build(modules('math'),source,semester('sem1','sem2'));assert.equal(both.length,1,'same canonical module object');assert.equal(both[0].locations.length,2);
 assert.equal(api.build(modules(),source,semester('sem1','sem2')).length,0,'removed automatic module does not reappear');
 for(const status of ['loading','error']){const html=api.render(modules('math'),source,'Synthetic',{...semester('sem1'),status,error:'Semester unavailable'});assert.doesNotMatch(html,/data-enrolled-module=/);}
 assert.match(api.render(modules('math'),source,'Synthetic',semester('sem1','sem2')),/shared module/);
 assert.match(api.render(modules('math'),source,'Synthetic',semester()),/existing module selections and quiz progress are kept/);
});

test('dashboard never treats unavailable curriculum as absent semester membership',async()=>{
 const {c,source}=await environment(),enrollment=modules('math'),joined=semester('sem1');
 for(const status of [{source:'bundled',loading:true},{source:'bundled',loading:false},{source:'server',loading:false}]){
  const html=c.MoraEnrolledDashboard.render(enrollment,{...source,getSemesters:()=>[],getStatus:()=>status},'Synthetic',joined);
  assert.doesNotMatch(html,/Join a semester to see your modules/);
  assert.match(html,status.loading?/Loading published curriculum/:/unavailable/);
  if(!status.loading)assert.match(html,/data-dashboard-curriculum-retry/);
 }
 const html=c.MoraEnrolledDashboard.render(enrollment,source,'Synthetic',semester());
 assert.match(html,/Join a semester to see your modules/);
});

test('catalog enrollment errors offer a readback retry on both catalog views',async()=>{
 const {c,source}=await environment(),failed={...modules(),status:'error',error:'Request timed out'};
 for(const html of [c.MoraEnrollmentCatalog.render({},source,failed),c.MoraEnrollmentCatalog.renderSemester({semesterId:'sem1'},source,failed,semester('sem1'))])assert.match(html,/data-enrollment-retry/);
 let calls=0;const event={target:{closest:()=>({})},preventDefault(){}};
 const app=read('quiz_app.js'),start=app.indexOf('  const enrollmentRetry=event.target');
 c.window=c;c.MoraEnrollments={refresh:()=>calls++};c.event=event;c.state={screen:'enrollmentCatalog'};
 const handler='(()=>{'+app.slice(start,app.indexOf('  const semesterAdd=',start))+'})()';
 vm.runInContext(handler,c);assert.equal(calls,1);
 c.state.screen='quiz';vm.runInContext(handler,c);assert.equal(calls,1,'retry is limited to enrollment views');
});
