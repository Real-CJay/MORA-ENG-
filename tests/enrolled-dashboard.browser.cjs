// Synthetic enrollment/dashboard and progress-preservation workflow; no live backend.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.argv[2]||'playwright');
const fixture=require('./curriculum-fixture.cjs');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const app=read('quiz_app.js'),auth=read('auth.js');
const clickCode=app.slice(app.indexOf('  const catalogFilter = event.target'),app.indexOf('  const semesterBtn = event.target',app.indexOf('  const catalogFilter = event.target')));
const dashboardCode=auth.slice(auth.indexOf('async function renderDashboard()'),auth.indexOf('async function renderProfilePage()'));
const progressCode=auth.slice(auth.indexOf('async function dbLoadAnswerHistory('),auth.indexOf('// V2 personal progress is separate'))+
  auth.slice(auth.indexOf('// V2 personal progress is separate'),auth.indexOf('// ── Load quiz history'));
const syntheticUrl='http://localhost:4173/__enrollment-progress-test';
(async()=>{
  const browser=await chromium.launch(process.argv[3]?{executablePath:process.argv[3],headless:true}:{channel:'msedge',headless:true});
  try{for(const width of [1280,390]){
    const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));await page.route('**/*',route=>
      route.request().url()===syntheticUrl?route.fulfill({contentType:'text/html',body:'<main id="app"></main>'}):
      route.request().url().startsWith('https://fonts.googleapis.com/')?route.fulfill({contentType:'text/css',body:''}):route.abort());
    await page.goto(syntheticUrl);
    await page.addStyleTag({content:read('quiz_style.css')});
    await page.evaluate(subjects=>{window.SUBJECTS=subjects;},fixture.subjects());
    for(const file of ['js/app_progress_outbox.js','js/curriculum_registry.js','js/curriculum_module_adapter.js','js/app_enrollments.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js'])
      await page.addScriptTag({content:read(file)});
    await page.addScriptTag({content:dashboardCode+progressCode});
    await page.evaluate(async catalog=>{
      window.state={screen:'dashboard',enrollmentDepartment:'',enrollmentSemester:'',enrollmentStream:''};
      let owner='account-a',draw=0;
      window.authGeneration=0;window._learningSnapshotCache=null;
      const rows=new Map([['account-a',new Set(['math'])],['account-b',new Set(['math'])]]);
      window.failEnrollmentRead=false;window.getUserId=()=>owner;window.getDisplayName=()=> 'Synthetic student';
      window.isGuest=()=>!owner;
      window.curriculumHelpersReady=()=>true;window.writeRouteForCurrentState=()=>{};
      window.showAuthModal=()=>{window.signInPrompted=true;};
      window.openCurriculumModule=(semesterId,departmentId,moduleKey,streamId)=>{
        window.opened=resolveModuleSelection({semesterId,departmentId:departmentId||null,moduleKey,streamId});
      };
      window.renderApp=async()=>{
        const serial=++draw;
        const html=state.screen==='dashboard'?await renderDashboard():MoraEnrollmentCatalog.render({},
          {getSemesters,getDepartments,getStreams,getModules,getStatus:MoraCurriculum.getStatus},MoraEnrollments.snapshot());
        if(serial===draw)document.querySelector('#app').innerHTML=html;
      };
      window.switchAccount=next=>{owner=next;authGeneration++;window.dispatchEvent(new Event('mora-auth-ready'));};
      window.renameSyntheticCatalog=async()=>{catalog.revision++;catalog.modules.find(m=>m.id==='math').label='Renamed synthetic module';
        catalog.department_identities[0].label='Renamed department';await MoraCurriculum.refresh();};
      const client={from:table=>({
        select:()=>({eq:async(_,id)=>window.failEnrollmentRead?{error:{code:'OFFLINE'}}:
          {data:table==='user_module_enrollments'?[...(rows.get(id)||[])].map(module_id=>({module_id})):[]}}),
        insert:async row=>{const selected=rows.get(row.user_id)||new Set();selected.add(row.module_id);rows.set(row.user_id,selected);return {};},
        delete:()=>{let id;return {eq(key,value){if(key==='user_id'){id=value;return this;}rows.get(id)?.delete(value);return Promise.resolve({});}};}
      })};
      // Progress queries need the normal fluent chain, while enrollment uses a single owner filter.
      const originalFrom=client.from;
      client.from=table=>['answer_history','v2_answer_history','v2_quiz_sessions'].includes(table)
        ? {select(){return this;},eq(){return this;},order(){return this;},limit(){return this;},then(resolve,reject){return Promise.resolve({data:[]}).then(resolve,reject);}}
        : originalFrom(table);
      window._sb=client;window.dbRun=async(_,build)=>build();
      await MoraCurriculum.initialize({project:'synthetic-dashboard-browser',rpc:async()=>({data:catalog}),
        accountGeneration:()=>authGeneration,navigationGeneration:()=>0,isBusy:()=>false,onChange:renderApp});
      MoraEnrollments.configure({client,userId:getUserId,accountGeneration:()=>authGeneration,onChange:renderApp});
      await dbSaveAnswer('math','__dev_synthetic_shared',1,true,{answerFormat:'canonical-v1'});
      await dbSaveSession('math','pastpaper',1,1,12,0);
      await dbSaveV2Answer('math',{formatVersion:2,contentVersionId:'synthetic_version_one',questionId:'__dev_synthetic_v2',mode:'single',value:'a'});
      await dbSaveV2Session('math','synthetic_version_one','exam',{automaticCorrect:0,automaticTotal:1,manualTotal:0,manualCompleted:0},17);
      window.verifySyntheticProgress=async()=>({legacy:(await dbLoadAnswerHistory('math')).__dev_synthetic_shared.selected,
        v2:(await dbLoadV2History('math')).answers[0].response.value,pending:(await MoraProgressOutbox.pending('account-a')).length});
    },fixture.identitySnapshot());
    await page.addScriptTag({content:'document.addEventListener("click",event=>{'+clickCode+'});'});
    await page.locator('[data-enrolled-module="math"]').waitFor();
    assert.equal(await page.locator('[data-enrolled-module]').count(),1);
    assert.equal(await page.locator('[data-curriculum-module="math"]').count(),2);
    await page.locator('[data-curriculum-stream="mechatronics"]').click();
    assert.equal(await page.evaluate(()=>opened.placementId),'shared_math');
    await page.getByRole('button',{name:'Browse modules',exact:true}).click();
    await page.getByRole('heading',{name:'Browse modules',exact:true}).waitFor();
    await page.getByRole('button',{name:'Unenroll Synthetic math',exact:true}).click();
    await page.getByRole('button',{name:'Enroll Synthetic math',exact:true}).waitFor();
    await page.evaluate(()=>{state.screen='dashboard';renderApp();});
    await page.getByRole('heading',{name:'You haven’t enrolled in any modules yet',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>verifySyntheticProgress()),{legacy:1,v2:'a',pending:4});
    await page.evaluate(()=>MoraEnrollments.set('fluid',true));
    await page.locator('[data-enrolled-module="fluid"]').waitFor();
    assert.equal(await page.locator('[data-enrolled-module="math"]').count(),0);
    await page.evaluate(()=>switchAccount('account-b'));
    await page.locator('[data-enrolled-module="math"]').waitFor();
    assert.equal(await page.locator('[data-enrolled-module="fluid"]').count(),0);
    assert.equal(await page.evaluate(()=>MoraProgressOutbox.pending('account-b').then(rows=>rows.length)),0);
    await page.evaluate(()=>{failEnrollmentRead=true;return MoraEnrollments.refresh();});
    await page.getByRole('heading',{name:'Could not load your modules',exact:true}).waitFor();
    assert.equal(await page.locator('[data-enrolled-module]').count(),0);
    await page.evaluate(()=>{failEnrollmentRead=false;});
    await page.getByRole('button',{name:'Retry',exact:true}).click();
    await page.locator('[data-enrolled-module="math"]').waitFor();
    await page.evaluate(()=>switchAccount('account-a'));
    await page.locator('[data-enrolled-module="fluid"]').waitFor();
    await page.evaluate(()=>renameSyntheticCatalog());
    assert.deepEqual(await page.evaluate(()=>verifySyntheticProgress()),{legacy:1,v2:'a',pending:4});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'dashboard fits viewport');
    await page.evaluate(()=>switchAccount(null));
    await page.getByRole('button',{name:'Sign in',exact:true}).click();
    assert.equal(await page.evaluate(()=>signInPrompted),true);
    await page.reload();
    await page.addScriptTag({content:read('js/app_progress_outbox.js')});
    assert.equal(await page.evaluate(()=>MoraProgressOutbox.pending('account-a').then(rows=>rows.length)),4,
      'native IndexedDB keeps pending answers and sessions after real page reload');
    assert.deepEqual(errors,[]);console.log('PASS '+width+'px enrollment/dashboard workflow + preserved legacy/V2 pending progress through unenroll, rename, account switch and reload');
    await context.close();
  }}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
