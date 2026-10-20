// Local synthetic browser check; no real catalog, question bank or backend.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.argv[2]||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{for(const width of [1280,390]){
  const context=await browser.newContext({viewport:{width,height:900},hasTouch:width<800,isMobile:width<800});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>route.request().url().startsWith('https://fonts.googleapis.com/')
   ?route.fulfill({contentType:'text/css',body:''}):route.abort());
  await page.setContent('<main id="app"></main>');
  await page.addStyleTag({content:fs.readFileSync(path.join(__dirname,'../quiz_style.css'),'utf8')});
  await page.addScriptTag({path:path.join(__dirname,'../js/app_enrollment_catalog.js')});
  await page.evaluate(()=>{
   const row=(id,label,sort_order=0)=>({id,label,sort_order,status:'published',active:true});
   const semesters=[{...row('sem1','Semester 1'),kind:'common'},
    ...Array.from({length:7},(_,i)=>({...row('sem'+(i+2),'Semester '+(i+2),i+2),kind:'departmental'}))];
   const departments=[{...row('mech2','Mechanical'),semester_id:'sem2',identity_id:'mech'},
    {...row('mech3','Mechanical'),semester_id:'sem3',identity_id:'mech'},
    {...row('civil2','Civil'),semester_id:'sem2',identity_id:'civil'}];
   const streams=[{...row('aero2','Aeronautical'),department_id:'mech2',identity_id:'aero'},
    {...row('aero3','Aeronautical'),department_id:'mech3',identity_id:'aero'}];
   const shared={key:'shared_math',label:'Shared Mathematics',color:'#6c8bef',available:true};
   const items=[{...shared,placementId:'math2',semester:'sem2',department:'mech2',stream:'aero2'},
    {...shared,placementId:'math3',semester:'sem3',department:'mech3',stream:'aero3'},
    {key:'common',label:'Common module',color:'#6c8bef',available:true,placementId:'common1',semester:'sem1'}];
   const source={getSemesters:()=>semesters,getDepartments:id=>departments.filter(d=>d.semester_id===id),
    getStreams:(s,d)=>streams.filter(x=>x.department_id===d),
    getModules:(s,d,t)=>items.filter(x=>x.semester===s&&(!d||x.department===d)&&(!x.stream||x.stream===t)),
    getStatus:()=>({source:'server',loading:false})};
   const filters={departmentId:'',semesterId:'',streamId:''};
   let enrollment={status:'guest',ids:[],pending:[],error:''};
   const draw=()=>{document.querySelector('#app').innerHTML=MoraEnrollmentCatalog.render(filters,source,enrollment);};
   window.setSyntheticEnrollment=next=>{enrollment=next;draw();};
   document.querySelector('#app').addEventListener('click',event=>{
    const button=event.target.closest('[data-enrollment-department],[data-enrollment-semester],[data-enrollment-stream]');
    if(!button)return;
    if(button.hasAttribute('data-enrollment-department')){filters.departmentId=button.dataset.enrollmentDepartment;filters.streamId='';}
    else if(button.hasAttribute('data-enrollment-semester'))filters.semesterId=button.dataset.enrollmentSemester;
    else filters.streamId=button.dataset.enrollmentStream;
    draw();
   });draw();
  });
  await page.getByRole('button',{name:'Mechanical',exact:true}).click();
  assert.equal(await page.getByRole('button',{name:'Sign in to enroll Shared Mathematics'}).count(),2);
  assert.equal(await page.locator('.enrollment-semester').count(),7);
  assert.equal(await page.getByText('No published modules in this semester.',{exact:true}).count(),5);
  assert.equal(await page.locator('[data-curriculum-module="shared_math"]').count(),2);
  await page.getByRole('button',{name:'Semester 3',exact:true}).click();
  assert.equal(await page.locator('.enrollment-semester').count(),1);
  assert.equal(await page.locator('[data-curriculum-module="shared_math"]').getAttribute('data-curriculum-stream'),'aero3');
  await page.getByRole('button',{name:'Aeronautical',exact:true}).click();
  assert.equal(await page.locator('[data-curriculum-module="shared_math"]').count(),1);
  await page.getByRole('button',{name:'All semesters',exact:true}).click();
  assert.equal(await page.locator('.enrollment-semester').count(),7);
  await page.evaluate(()=>setSyntheticEnrollment({status:'ready',ids:['shared_math'],pending:[],error:''}));
  assert.equal(await page.getByRole('button',{name:'Unenroll Shared Mathematics'}).count(),2,
    'shared placements show one module selection state');
  await page.evaluate(()=>setSyntheticEnrollment({status:'error',ids:[],pending:[],error:'Enrollment unavailable'}));
  assert.equal(await page.getByRole('button',{name:'Enrollment unavailable Shared Mathematics'}).count(),2);
  assert.equal(await page.getByRole('button',{name:'Enrollment unavailable Shared Mathematics'}).first().isDisabled(),true);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'catalog fits viewport');
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px department-first catalog → optional semester/stream → shared IDs and empty semesters');
  await context.close();
 }}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
