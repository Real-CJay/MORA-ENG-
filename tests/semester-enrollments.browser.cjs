// Real classic-script views/services and click handlers, synthetic accounts/catalog only.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.argv[2]||'playwright'),fixture=require('./curriculum-fixture.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),app=read('quiz_app.js');
const slice=(from,to)=>app.slice(app.indexOf(from),app.indexOf(to,app.indexOf(from)));
const click=slice('  const catalogFilter = event.target','  const semesterBtn = event.target');
const views=slice('function renderLanding()','function renderCategorySubjects()');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
 for(const width of [1280,390]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<800,hasTouch:width<800}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url()==='http://localhost:4173/__semester-enrollment-test'
    ?r.fulfill({contentType:'text/html',body:'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><main id="app"></main></body></html>'}):r.request().url().startsWith('https://fonts.googleapis.com/')?r.fulfill({contentType:'text/css',body:''}):r.abort());
  await page.goto('http://localhost:4173/__semester-enrollment-test');await page.addStyleTag({content:read('quiz_style.css')});
  await page.evaluate(subjects=>{window.SUBJECTS=subjects;},fixture.subjects());
  for(const file of ['js/curriculum_registry.js','js/curriculum_module_adapter.js','js/app_enrollments.js','js/app_semester_enrollments.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js'])await page.addScriptTag({content:read(file)});
  await page.addScriptTag({content:views});
  await page.evaluate(async catalog=>{
   for(const p of catalog.placements)p.auto_enroll=p.id==='sem1_math'||p.id==='shared_math';
   let owner='a';window.authGeneration=0;window.state={screen:'landing',enrollmentSemester:'',enrollmentDepartment:'',enrollmentStream:'',curriculumSemester:'sem1',curriculumDepartment:'',curriculumStream:''};
   window.subjectTotalCount=()=>1;window.isLoggedIn=()=>false;window.escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   window.isAdmin=()=>false;window.curriculumHelpersReady=()=>true;window.getUserId=()=>owner;window.openJanudaChat=()=>{};window.writeRouteForCurrentState=()=>{};
   window.showAuthModal=()=>{window.signInRequested=true;};window.openCurriculumModule=(s,d,m,t)=>{window.opened=resolveModuleSelection({semesterId:s,departmentId:d,moduleKey:m,streamId:t});};
   window.ensureCurriculumHomeSelection=()=>({semesters:getSemesters(),semesterId:state.curriculumSemester,departmentId:state.curriculumDepartment,streamId:state.curriculumStream,departments:getDepartments(state.curriculumSemester),streams:getStreams(state.curriculumSemester,state.curriculumDepartment)});
   window.curriculumPathForSelection=()=>'/synthetic-module';
   window.renderApp=()=>{document.querySelector('#app').innerHTML=state.screen==='landing'?renderLanding():state.screen==='curriculumModules'?renderCurriculumModules():state.screen==='enrollmentCatalog'?renderEnrollmentCatalog():MoraEnrolledDashboard.render(MoraEnrollments.snapshot(),{getSemesters,getDepartments,getStreams,getModules,getStatus:MoraCurriculum.getStatus},'Synthetic student',MoraSemesterEnrollments.snapshot());};
   const semesters=new Map(),modules=new Map([['a',new Set(['fluid'])]]);
   window.syntheticModules=modules;window.syntheticSemesters=semesters;
   const client={from(table){return {
    select(){return {eq:async(_k,id)=>({data:table==='user_module_enrollments'?[...(modules.get(id)||[])].map(module_id=>({module_id})):[...(semesters.get(id)||[])]})};},
    async insert(row){const set=modules.get(row.user_id)||new Set();set.add(row.module_id);modules.set(row.user_id,set);return {};},
    delete(){let id;return {eq(k,v){if(k==='user_id'){id=v;return this;}if(table==='user_module_enrollments')modules.get(id)?.delete(v);else semesters.set(id,(semesters.get(id)||[]).filter(r=>r.semester_id!==v));return Promise.resolve({});}};}
   };},async rpc(_name,p){const rows=semesters.get(owner)||[];if(!rows.some(r=>r.semester_id===p.p_semester_id)){
    rows.push({semester_id:p.p_semester_id,department_id:p.p_department_id,stream_id:p.p_stream_id});semesters.set(owner,rows);
    const set=modules.get(owner)||new Set();for(const place of catalog.placements.filter(r=>r.auto_enroll&&r.semester_id===p.p_semester_id&&(!r.department_id||r.department_id===p.p_department_id)&&(!r.stream_id||r.stream_id===p.p_stream_id)))set.add(place.module_id);modules.set(owner,set);
   }return {};}};
   await MoraCurriculum.initialize({project:'synthetic-semester-browser',rpc:async()=>({data:catalog}),accountGeneration:()=>authGeneration,navigationGeneration:()=>0,isBusy:()=>false});
   MoraEnrollments.configure({client,userId:getUserId,accountGeneration:()=>authGeneration,onChange:renderApp});await MoraEnrollments.refresh();
   MoraSemesterEnrollments.configure({client,userId:getUserId,accountGeneration:()=>authGeneration,onChange:renderApp,onJoined:()=>MoraEnrollments.refresh()});await MoraSemesterEnrollments.refresh();
   window.switchSyntheticAccount=async id=>{owner=id;authGeneration++;await MoraEnrollments.refresh();await MoraSemesterEnrollments.refresh();};
   renderApp();
  },fixture.identitySnapshot());
  await page.addScriptTag({content:'document.addEventListener("click",event=>{'+click+'});document.addEventListener("click",event=>{if(event.defaultPrevented)return;const b=event.target.closest("[data-curriculum-semester]");if(b){state.curriculumSemester=b.dataset.curriculumSemester;state.screen="curriculumModules";renderApp();}});'});
  const activate=async selector=>width<800?page.locator(selector).tap():page.locator(selector).click();
  assert.equal(await page.locator('#subjectCards [data-curriculum-semester]').count(),0);
  assert.equal(await page.evaluate(()=>innerWidth),width,'fixture uses a real responsive viewport');
  await page.screenshot({path:'.local-reports/semester-home-'+width+'.png',fullPage:true});
  assert.equal(await page.locator('.lp-hero-actions').getByRole('button',{name:'Browse Modules',exact:true}).count(),0);
  await page.getByRole('button',{name:'Browse Modules',exact:false}).first().click();
  await page.getByRole('button',{name:'Synthetic common semester',exact:true}).click();
  await page.getByRole('button',{name:'Join Synthetic common semester',exact:true}).click();
  await page.getByRole('button',{name:'Leave semester',exact:true}).waitFor();
  await page.screenshot({path:'.local-reports/semester-catalog-'+width+'.png',fullPage:true});
  assert.equal(await page.getByRole('button',{name:'Unenroll Synthetic math',exact:true}).count(),1);
  await page.evaluate(()=>{state.screen='dashboard';renderApp();});
  assert.equal(await page.locator('[data-enrolled-semester="sem1"]').count(),1);
  await activate('[data-enrollment-toggle="math"]');await page.locator('[data-enrolled-module="math"]').waitFor({state:'detached'});
  await page.evaluate(()=>MoraSemesterEnrollments.refresh());assert.equal(await page.locator('[data-enrolled-module="math"]').count(),0,'refresh does not restore removed automatic module');
  await page.evaluate(()=>{state.screen='landing';renderApp();});assert.equal(await page.locator('#subjectCards [data-curriculum-semester]').count(),1);
  await activate('#subjectCards [data-curriculum-semester="sem1"]');
  assert.equal(await page.locator('[data-curriculum-module="math"]').count(),0);assert.equal(await page.locator('[data-curriculum-module="fluid"]').count(),1);
  await activate('[data-semester-add-modules]');await page.getByRole('button',{name:'Leave semester',exact:true}).click();
  await page.waitForFunction(()=>MoraSemesterEnrollments.snapshot().ids.length===0,null,{polling:100});
  assert.equal(await page.evaluate(()=>syntheticModules.get('a').has('fluid')),true,'leaving keeps module selections');
  await page.getByRole('button',{name:'Synthetic departmental semester',exact:true}).click();await page.getByRole('button',{name:'Mechanical',exact:true}).click();await page.getByRole('button',{name:'Mechatronics',exact:true}).click();
  await page.getByRole('button',{name:'Join Synthetic departmental semester',exact:true}).click();await page.getByRole('button',{name:'Leave semester',exact:true}).waitFor();
  await page.evaluate(()=>{state.screen='dashboard';renderApp();});assert.equal(await page.locator('[data-enrolled-semester="sem1"]').count(),0);assert.equal(await page.locator('[data-enrolled-module="math"]').count(),1);
  await page.evaluate(()=>switchSyntheticAccount('b'));await page.getByRole('heading',{name:'Join a semester to see your modules',exact:true}).waitFor();assert.equal(await page.locator('[data-enrolled-module]').count(),0);
  await page.evaluate(()=>switchSyntheticAccount('a'));await page.locator('[data-enrolled-module="math"]').waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);
  assert.ok(await page.locator('[data-enrolled-module]').first().evaluate(el=>{const box=el.getBoundingClientRect();return [...el.querySelectorAll('button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=box.left&&r.right<=box.right;});}),'module controls fit inside their card');
  assert.ok(await page.locator('[data-enrolled-module]').first().evaluate(el=>[...el.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+2)),'button labels are not clipped');
  await page.screenshot({path:'.local-reports/semester-enrollments-'+width+'.png',fullPage:true});
  console.log('PASS '+width+'px semester-first browse → automatic removable module → personal semester/module filtering → leave/rejoin → department/stream → account isolation');await context.close();
 }
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
