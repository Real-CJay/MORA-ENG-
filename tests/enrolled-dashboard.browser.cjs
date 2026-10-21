// Synthetic browser workflow using production renderers, enrollment client and click handlers.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.argv[2]||'playwright');
const fixture=require('./curriculum-fixture.cjs');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const app=read('quiz_app.js'),auth=read('auth.js');
const clickCode=app.slice(app.indexOf('  const catalogFilter = event.target'),app.indexOf('  const semesterBtn = event.target',app.indexOf('  const catalogFilter = event.target')));
const dashboardCode=auth.slice(auth.indexOf('async function renderDashboard()'),auth.indexOf('async function renderProfilePage()'));
(async()=>{
  const browser=await chromium.launch(process.argv[3]?{executablePath:process.argv[3],headless:true}:{channel:'msedge',headless:true});
  try{for(const width of [1280,390]){
    const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));await page.route('**/*',route=>
      route.request().url().startsWith('https://fonts.googleapis.com/')?route.fulfill({contentType:'text/css',body:''}):route.abort());
    await page.setContent('<main id="app"></main>');
    await page.addStyleTag({content:read('quiz_style.css')});
    await page.evaluate(subjects=>{window.SUBJECTS=subjects;},fixture.subjects());
    for(const file of ['js/curriculum_registry.js','js/curriculum_module_adapter.js','js/app_enrollments.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js'])
      await page.addScriptTag({content:read(file)});
    await page.addScriptTag({content:dashboardCode});
    await page.evaluate(async catalog=>{
      window.state={screen:'dashboard',enrollmentDepartment:'',enrollmentSemester:'',enrollmentStream:''};
      let owner='account-a',generation=0,draw=0;
      const rows=new Map([['account-a',new Set(['math'])],['account-b',new Set(['math'])]]);
      window.failEnrollmentRead=false;window.getUserId=()=>owner;window.getDisplayName=()=> 'Synthetic student';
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
      window.switchAccount=next=>{owner=next;generation++;window.dispatchEvent(new Event('mora-auth-ready'));};
      const client={from:()=>({
        select:()=>({eq:async(_,id)=>window.failEnrollmentRead?{error:{code:'OFFLINE'}}:
          {data:[...(rows.get(id)||[])].map(module_id=>({module_id}))}}),
        insert:async row=>{const selected=rows.get(row.user_id)||new Set();selected.add(row.module_id);rows.set(row.user_id,selected);return {};},
        delete:()=>{let id;return {eq(key,value){if(key==='user_id'){id=value;return this;}rows.get(id)?.delete(value);return Promise.resolve({});}};}
      })};
      await MoraCurriculum.initialize({project:'synthetic-dashboard-browser',rpc:async()=>({data:catalog}),
        accountGeneration:()=>generation,navigationGeneration:()=>0,isBusy:()=>false,onChange:renderApp});
      MoraEnrollments.configure({client,userId:getUserId,accountGeneration:()=>generation,onChange:renderApp});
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
    await page.evaluate(()=>MoraEnrollments.set('fluid',true));
    await page.locator('[data-enrolled-module="fluid"]').waitFor();
    assert.equal(await page.locator('[data-enrolled-module="math"]').count(),0);
    await page.evaluate(()=>switchAccount('account-b'));
    await page.locator('[data-enrolled-module="math"]').waitFor();
    assert.equal(await page.locator('[data-enrolled-module="fluid"]').count(),0);
    await page.evaluate(()=>{failEnrollmentRead=true;return MoraEnrollments.refresh();});
    await page.getByRole('heading',{name:'Could not load your modules',exact:true}).waitFor();
    assert.equal(await page.locator('[data-enrolled-module]').count(),0);
    await page.evaluate(()=>{failEnrollmentRead=false;});
    await page.getByRole('button',{name:'Retry',exact:true}).click();
    await page.locator('[data-enrolled-module="math"]').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'dashboard fits viewport');
    await page.evaluate(()=>switchAccount(null));
    await page.getByRole('button',{name:'Sign in',exact:true}).click();
    assert.equal(await page.evaluate(()=>signInPrompted),true);
    assert.deepEqual(errors,[]);console.log('PASS '+width+'px enrollment → dashboard → shared location → unenroll/empty → account switch → error/retry → guest');
    await context.close();
  }}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
