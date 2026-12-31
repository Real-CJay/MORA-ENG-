const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
function fixture(){
  const dom=new JSDOM('<div id="app"></div>');dom.window.matchMedia=()=>({matches:true,addEventListener(){}});
  dom.window.requestAnimationFrame=callback=>dom.window.setTimeout(callback,0);dom.window.cancelAnimationFrame=id=>dom.window.clearTimeout(id);
  const visits=[],opens=[],c={window:dom.window,document:dom.window.document,Promise,
    navigateDesktopPage:route=>visits.push(route),openCurriculumModule:(...args)=>opens.push(args),openHomePractice:(m,t)=>opens.push([m.key,t?.key])};
  vm.createContext(c);for(const name of ['app_enrolled_dashboard','app_home_model','app_desktop_home'])vm.runInContext(fs.readFileSync('js/'+name+'.js','utf8'),c);
  const win=c.window,source={getSemesters:()=>[{id:'sem1',label:'Semester 1',type:'common'},{id:'sem2',label:'Semester 2',type:'common'}],getDepartments:()=>null,
    getModules:()=>[{key:'math',label:'Mathematics'},{key:'fluid',label:'Fluid Mechanics'}]};
  const subjects={math:{_questionsLoaded:true,units:{1:'Synthetic topic'},pastUnit:[{id:'q1',unit:1},{id:'q2',unit:1}],pastPaper:[{id:'q1'}]},fluid:{_questionsLoaded:true,pastUnit:[]}};
  const learning={homePerformance:{complete:true,rows:[{subject:'math',question_id:'q1',correct_count:5,incorrect_count:2}]},bySubject:{math:{attempted:7,accuracy:71}},sessions:[]};
  const modules=()=>win.MoraHomeModel.build({enrollment:{status:'ready',ids:['math','fluid']},semesters:{status:'ready',records:[{semester_id:'sem1'},{semester_id:'sem2'}]},source,subjects,learning});
  let data={ownerKey:'student-1',signedIn:true,name:'Synthetic student',modules:modules(),sessions:[],answered:7,accuracy:71,streak:1,progressNotice:'',semesterCount:2,semesterStatus:'ready'};
  const paint=()=>win.MoraDesktopHome.mount(c.document.getElementById('app'),win.MoraDesktopHome.render(data));
  return {dom,c,win,source,subjects,learning,modules,paint,visits,opens,get data(){return data},set data(v){data=v}};
}
test('coverage deduplicates identities and repeated attempts; shared placements appear once',()=>{
  const f=fixture();try{const m=f.modules();assert.equal(m.length,2);assert.equal(m[0].locations.length,2);assert.equal(m[0].questionCount,2);
    assert.equal(m[0].coverage.attempted,1);assert.equal(m[0].coverage.percent,50);assert.equal(m[1].coverage.total,0);
  }finally{f.dom.window.close();}
});
test('incomplete inventories/history and published summaries never claim zero or complete coverage',()=>{
  const f=fixture();try{f.subjects.math._questionsLoaded=false;assert.equal(f.modules()[0].coverage,null);assert.equal(f.modules()[0].questionCount,null);
    f.subjects.math._questionsLoaded=true;f.learning.homePerformance.complete=false;assert.equal(f.modules()[0].coverage,null);
    f.learning.homePerformance.complete=true;f.learning.homePerformance.publishedModules=['math'];assert.equal(f.modules()[0].coverage,null);assert.equal(f.modules()[0].questionCount,null);
    f.learning.homePerformance.publishedModules=[];
    f.source.getModuleEntries=()=>({units:[{id:'synthetic-unit'}],papers:[]});assert.equal(f.modules()[0].coverage,null);assert.equal(f.modules()[0].questionCount,null);
    f.source.getModuleEntries=()=>null;assert.equal(f.modules()[0].coverage,null);
    f.source.getModuleEntries=()=>({units:[],papers:[]});assert.equal(f.modules()[0].coverage.attempted,1);
  }finally{f.dom.window.close();}
});
test('most recent enrolled session selects the module, while unrelated sessions do not',()=>{
  const f=fixture();try{assert.equal(f.win.MoraHomeModel.initial(f.modules(),[{subject:'unknown',completed_at:'2030-01-01'},{subject:'fluid',completed_at:'2026-11-15'}]),'fluid');
  }finally{f.dom.window.close();}
});
test('selection wraps by keyboard, preserves same-account refresh, and delegates existing navigation',()=>{
  const f=fixture();try{f.paint();const doc=f.c.document;
    doc.querySelector('[data-home-module=fluid]').click();assert.match(doc.querySelector('.home-module-card').textContent,/Fluid Mechanics/);
    f.data={...f.data,answered:8};f.paint();assert.equal(doc.querySelector('[aria-pressed=true]').dataset.homeModule,'fluid');
    doc.querySelector('[data-home-module=fluid]').dispatchEvent(new f.dom.window.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
    assert.equal(doc.querySelector('[aria-pressed=true]').dataset.homeModule,'math');doc.querySelector('[data-home-practice]').click();
    assert.deepEqual(f.opens,[['math','legacy:1']]);
    f.data={...f.data,ownerKey:'student-2',sessions:[{subject:'fluid',completed_at:'2026-11-15'}]};f.paint();
    assert.equal(doc.querySelector('[aria-pressed=true]').dataset.homeModule,'fluid');
  }finally{f.dom.window.close();}
});
test('guest and empty Home have useful destinations without Browse; failed membership stays distinct',()=>{
  const f=fixture();try{f.data={...f.data,modules:[],moduleStatus:'ready'};f.paint();assert.match(f.c.document.body.textContent,/Choose your modules/);
    f.c.document.querySelector('[data-desktop-home-route=dashboard]').click();assert.deepEqual(f.visits,['dashboard']);
    f.data={...f.data,ownerKey:'guest',signedIn:false};f.paint();assert.ok(f.c.document.querySelector('[data-home-sign-in]'));
    assert.doesNotMatch(f.c.document.body.textContent,/Browse modules|Explore modules/);
    f.data={...f.data,ownerKey:'student',signedIn:true,moduleStatus:'error'};f.paint();assert.match(f.c.document.body.textContent,/Your modules are unavailable/);
  }finally{f.dom.window.close();}
});
test('inventory reads hydrate Home per-slot without blocking behind a global placeholder, and a new owner cancels a queued load',async()=>{
  const f=fixture();try{
    f.data={...f.data,modules:f.data.modules.map(m=>({...m,inventoryLoaded:false,coverage:null,questionCount:null})),loadModule:()=>Promise.reject(Error('Synthetic offline'))};
    f.paint();
    assert.equal(f.c.document.querySelector('[data-home-loading]'),null);
    assert.ok(f.c.document.querySelector('.study-home-activity'));
    assert.ok(f.c.document.querySelector('.home-module-card'));
    assert.match(f.c.document.querySelector('.home-coverage').textContent,/Syncing your progress/);
    await new Promise(resolve=>setImmediate(resolve));f.paint();assert.ok(f.c.document.querySelector('[data-home-inventory-retry]'));
    let started=0;f.data={...f.data,ownerKey:'new-owner',loadModule:()=>{started++;return Promise.resolve()}};f.paint();
    f.data={...f.data,ownerKey:'different-owner',pending:true};f.paint();await new Promise(resolve=>setImmediate(resolve));
    assert.equal(started,0);assert.match(f.c.document.body.textContent,/Loading Home/);
  }finally{f.dom.window.close();}
});
test('partial inventory hydrates the mounted Home card in place without tearing down or unmounting Home',async()=>{
 const f=fixture();try{let finish,partial;
  f.data={...f.data,modules:f.data.modules.map(m=>({...m,inventoryLoaded:false,detailReady:false,coverage:null,questionCount:null})),loadModule:(_,onPartial)=>{partial=onPartial;return new Promise(r=>finish=r)}};
  f.paint();
  const root=f.c.document.querySelector('.study-home');
  assert.ok(root);assert.equal(f.c.document.querySelector('[data-home-loading]'),null);
  assert.ok(f.c.document.querySelector('.home-module-card'));
  await new Promise(r=>setImmediate(r));partial({...f.data.modules[0],inventoryLoaded:true});
  assert.equal(f.c.document.querySelector('.study-home'),root);
  finish({...f.data.modules[0],inventoryLoaded:true,detailReady:true,coverage:{attempted:2,total:8,percent:25}});await new Promise(r=>setImmediate(r));
  assert.equal(f.c.document.querySelector('.study-home'),root);
  assert.match(f.c.document.querySelector('.home-coverage strong').textContent,/2 \/ 8/);
 }finally{f.dom.window.close();}
});
test('switching to an uncached module keeps Home mounted while its progress settles',async()=>{
 const f=fixture();try{
  const [first,next]=f.data.modules;
  let resolveNext;
  f.data={...f.data,modules:[first,{...next,inventoryLoaded:false,detailReady:false,topics:[],coverage:null,questionCount:null}],
   loadModule:module=>module.key===first.key?Promise.resolve(first):new Promise(resolve=>{resolveNext=resolve;})};
  f.paint();await new Promise(resolve=>setImmediate(resolve));
  const doc=f.c.document,root=doc.querySelector('.study-home'),carousel=doc.querySelector('.home-carousel');
  doc.querySelector('[data-home-module="'+next.key+'"]').click();
  assert.equal(doc.querySelector('.study-home'),root);
  assert.equal(doc.querySelector('.home-carousel'),carousel);
  assert.equal(doc.querySelector('[data-home-loading]'),null);
  assert.match(doc.querySelector('.home-topic-preview').textContent,/Preparing your topics/);
  resolveNext({...next,detailReady:true,inventoryLoaded:true,coverage:{attempted:3,total:8,percent:38}});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(doc.querySelector('.study-home'),root);
  assert.match(doc.querySelector('.home-coverage strong').textContent,/3 \/ 8/);
 }finally{f.dom.window.close();}
});
test('Home selection uses a bolt on a charcoal platform and keeps the other topics scrollable',()=>{
 const f=fixture();try{f.paint();const preview=f.c.document.querySelector('[data-home-topics]');
  assert.equal(preview.querySelectorAll('.home-topic-symbol-active').length,1);assert.ok(preview.querySelector('[aria-pressed=true] .home-topic-symbol svg'));
  assert.equal(preview.querySelector('.mora-path-platform'),null);assert.ok(preview.querySelector('[data-home-topic=mixed]'));
 }finally{f.dom.window.close();}
});
test('module title stays stable across topic and mixed selection; semester labels and curriculum topic numbers remain truthful',()=>{
 const f=fixture();try{
  const module=f.data.modules[0];assert.deepEqual(Array.from(module.semesterLabels),['Semester 1','Semester 2']);
  const topics=[{key:'u7',unitKey:7,label:'Synthetic seventh topic'},{key:'u9',unitKey:9,label:'Synthetic ninth topic'},{key:'alpha',unitKey:'u-alpha',label:'Synthetic authored topic'}];
  f.data={...f.data,modules:[{...module,topics,featuredKey:'u7'}]};f.paint();const doc=f.c.document;
  const title=()=>doc.querySelector('.home-title-slot h2').textContent,context=()=>doc.querySelector('.home-module-context').textContent;
  assert.equal(title(),'Mathematics');assert.match(context(),/Semester 1, Semester 2.*Topic 7/);
  doc.querySelector('[data-home-topic=u9]').click();assert.equal(title(),'Mathematics');assert.match(context(),/Topic 9/);
  doc.querySelector('[data-home-topic=alpha]').click();assert.match(context(),/Topic 3/);
  doc.querySelector('[data-home-topic=mixed]').click();assert.equal(title(),'Mathematics');assert.match(context(),/Semester 1, Semester 2.*Mixed practice/);assert.doesNotMatch(context(),/Topic/);
  doc.querySelector('[data-home-practice]').click();assert.deepEqual(f.opens,[['math','mixed']]);
  assert.equal(doc.querySelector('.home-feature-art'),null);
  f.data={...f.data,ownerKey:'missing-context',modules:[{...module,semesterLabels:[]}]};f.paint();assert.match(context(),/Semester unavailable/);
  f.data={...f.data,ownerKey:'escaped-context',modules:[{...module,semesterLabels:['Semester <synthetic>']}]};f.paint();assert.match(context(),/Semester <synthetic>/);assert.equal(doc.querySelector('.home-module-context synthetic'),null);
 }finally{f.dom.window.close();}
});
test('Home omits semester rows and their placeholder while retaining module choices and data errors',()=>{
 const f=fixture();try{
  f.data={...f.data,semesterCards:'<div>Synthetic semester</div>',semesterStatus:'error',semesterError:'Synthetic membership failure',curriculumError:'Synthetic curriculum unavailable'};
  f.paint();const doc=f.c.document;
  assert.equal(doc.querySelector('.study-home-semesters'),null);assert.equal(doc.querySelector('[data-curriculum-semester]'),null);
  assert.doesNotMatch(doc.body.textContent,/My semesters|Synthetic semester/);assert.ok(doc.querySelector('[data-home-module]'));
  assert.ok(doc.querySelector('#subjectCards')?.querySelector('.home-module-card'),'Home module panel must still render under #subjectCards');
  assert.doesNotMatch(fs.readFileSync('quiz_app.js','utf8'),/APP_TUTORIAL_STEPS/);
  assert.match(doc.querySelector('[role=alert]').textContent,/Synthetic curriculum unavailable/);
  assert.doesNotMatch(fs.readFileSync('index.html','utf8'),/class="study-home-skeleton-semester"/);
 }finally{f.dom.window.close();}
});
test('paired previews retain the visible pair across refresh/resize, clamp the final pair, and keep wheel browsing separate from selection',()=>{
 const f=fixture();try{
  let width=448,labelHeight=24,resize;
  const proto=f.dom.window.HTMLElement.prototype,row=e=>parseFloat(e.closest('[data-home-topics]')?.style.getPropertyValue('--home-topic-row'))||88;
  Object.defineProperties(proto,{
   clientWidth:{configurable:true,get(){return width}},
   clientHeight:{configurable:true,get(){return this.hasAttribute('data-home-topics')?row(this)*2:0}},
   scrollHeight:{configurable:true,get(){return this.hasAttribute('data-home-topics')?this.querySelectorAll('button').length*row(this):this.classList.contains('home-topic-label')?labelHeight:0}}
  });
  f.dom.window.ResizeObserver=class{constructor(callback){resize=callback}observe(){}disconnect(){}};
  const topics=['a','b','c','d'].map((key,i)=>({key,unitKey:i+1,label:'Synthetic '+key,count:2}));
  f.data={...f.data,modules:[{...f.data.modules[0],topics,featuredKey:'b'}]};f.paint();
  let viewport=f.c.document.querySelector('[data-home-topics]');assert.equal(viewport.scrollTop,88);
  const wire=()=>{viewport.scrollTo=({top})=>{viewport.scrollTop=Math.max(0,Math.min(viewport.scrollHeight-viewport.clientHeight,top));viewport.dispatchEvent(new f.dom.window.Event('scroll'));}};wire();
  viewport.dispatchEvent(new f.dom.window.WheelEvent('wheel',{deltaY:1000,cancelable:true}));assert.equal(viewport.scrollTop,176);
  f.c.document.querySelector('[data-home-practice]').click();assert.deepEqual(f.opens,[['math','b']]);
  f.data={...f.data,answered:9};f.paint();viewport=f.c.document.querySelector('[data-home-topics]');wire();assert.equal(viewport.scrollTop,176);
  viewport.style.setProperty('--home-topic-base','96px');width=312;resize();assert.equal(viewport.scrollTop,192);assert.equal(viewport.clientHeight,192);
  labelHeight=140;resize();const height=parseFloat(viewport.style.getPropertyValue('--home-topic-row'));assert.ok(height>=140);assert.equal(viewport.scrollTop,height*2);assert.equal(viewport.clientHeight,height*2);
  const zoom=new f.dom.window.WheelEvent('wheel',{deltaY:100,ctrlKey:true,cancelable:true});viewport.dispatchEvent(zoom);assert.equal(zoom.defaultPrevented,false);
  f.c.document.querySelector('[data-home-topic=mixed]').click();viewport=f.c.document.querySelector('[data-home-topics]');assert.equal(viewport.scrollTop,parseFloat(viewport.style.getPropertyValue('--home-topic-row'))*3);assert.equal(viewport.querySelectorAll('button').length,5);
 }finally{f.dom.window.close();}
});
test('production mascot assets retain pinned hashes and include the approved platform reactions',()=>{
  const crypto=require('node:crypto'),provenance=JSON.parse(fs.readFileSync('assets/mascot/v1/provenance.json'));
  for(const [file,hash] of Object.entries(provenance.sha256))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),hash,file);
  const manifest=JSON.parse(fs.readFileSync('assets/mascot/v1/segments.json'));
  assert.ok(manifest.segments['thinking-120-loop']);assert.ok(manifest.segments['fall-entry']);assert.ok(manifest.segments['sleep-loop']);
  const sw=fs.readFileSync('service-worker.js','utf8');
  for(const clip of ['one-tap','one-tap-cute','thinking-120','wrong-answer'])assert.ok(!sw.includes('/assets/mascot/v1/'+clip+'.json'),'Reactions must load on demand');
});

test('Stage 3a: Home avoids eager all-module prefetch, prefetches on hover/focus intent, and hydrates owner-scoped SWR safely',async()=>{
 const f=fixture();try{
  const started=[];
  f.data={...f.data,modules:f.data.modules.map(m=>({...m,inventoryLoaded:false,detailReady:false,coverage:null,questionCount:null})),
   loadModule:module=>{started.push(module.key);return Promise.resolve({...module,inventoryLoaded:true,detailReady:true,coverage:{attempted:1,total:4,percent:25}});}};
  f.paint();await new Promise(resolve=>setImmediate(resolve));await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(started,['math'],'Home must only load the selected module on mount and never eagerly prefetch all other modules');
  const fluidBtn=f.c.document.querySelector('[data-home-module="fluid"]');
  fluidBtn.dispatchEvent(new f.dom.window.Event('focus',{bubbles:false}));
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(started,['math','fluid'],'Focusing another module button must prefetch only that target module');

  // Owner-scoped SWR hydrates verified details on reload and rejects other accounts or mismatched revisions
  const store=new Map();
  f.c.getUserId=()=> 'student-swr';
  f.c.window.MoraCurriculum={getStatus:()=>({revision:'rev-1'})};
  f.c.window.MoraSWRCache={
   read:(kind,owner)=>store.get(owner+':'+kind)||null,
   write:(kind,owner,data)=>{store.set(owner+':'+kind,{data});return true;}
  };
  f.data={...f.data,ownerKey:'[1,"student-swr",true]',modules:f.data.modules.map(m=>({...m,inventoryLoaded:false,detailReady:false,coverage:null,questionCount:null})),
   loadModule:module=>Promise.resolve({...module,inventoryLoaded:true,detailReady:true,coverage:{attempted:3,total:6,percent:50}})};
  f.paint();await new Promise(resolve=>setImmediate(resolve));await new Promise(resolve=>setImmediate(resolve));
  assert.ok(store.has('student-swr:home-details'),'Verified Home module detail must persist to owner-scoped SWR');
  // Simulate reload (new ownerKey with same userId, slow loadModule that never resolves immediately)
  f.data={...f.data,ownerKey:'[2,"student-swr",true]',modules:f.data.modules.map(m=>({...m,inventoryLoaded:false,detailReady:false,coverage:null,questionCount:null})),
   loadModule:()=>new Promise(()=>{})};
  f.paint();
  assert.match(f.c.document.querySelector('.home-coverage strong').textContent,/3 \/ 6/,'Returning student sees cached SWR progress immediately while background refresh runs');
  // Cross-account switch must never read student-swr cache
  f.c.getUserId=()=> 'other-student';
  f.data={...f.data,ownerKey:'[3,"other-student",true]'};
  f.paint();
  assert.equal(f.c.document.querySelector('.home-coverage strong')?.textContent.includes('3 / 6')||false,false,'Different account must never inherit previous account SWR cache');
 }finally{f.dom.window.close();}
});

test('Stage 5: 5-module carousel wraparound glides from edge in-direction and precision trackpad scroll stays native',()=>{
  const f=fixture();
  try{
    f.dom.window.matchMedia=()=>({matches:false,addEventListener(){}});
    const five=['m1','m2','m3','m4','m5'].map((key,i)=>({key,label:'Mod '+(i+1),palette:['#3B5BFF','#253ECC','#EEF2FF'],semesterLabels:['Semester 1'],topics:[{key:'t1',unitKey:1,label:'Topic 1'},{key:'t2',unitKey:2,label:'Topic 2'},{key:'t3',unitKey:3,label:'Topic 3'},{key:'t4',unitKey:4,label:'Topic 4'}],featuredKey:'t1',coverage:{attempted:1,total:4,percent:25},questionCount:4,detailReady:true,inventoryLoaded:true}));
    f.data={...f.data,modules:five};
    f.paint();
    const doc=f.c.document;
    const animCalls=[];
    for(const btn of doc.querySelectorAll('[data-home-module]')){
      btn.animate=(frames,opts)=>{
        const anim={frames,opts,onfinish:null,oncancel:null,cancel(){this.oncancel?.();}};
        animCalls.push({key:btn.dataset.homeModule,frames,opts});
        return anim;
      };
    }
    // Click m2 (step +1): m4 wraps from offset -2 to +2 and must enter from +edge instead of gliding 368px backwards
    doc.querySelector('[data-home-module="m2"]').click();
    assert.equal(animCalls.length,1,'Only the single wrapping module should trigger WAAPI edge wrap');
    assert.equal(animCalls[0].key,'m4');
    assert.equal(animCalls[0].frames[0].opacity,0,'Wrapping icon must enter from opacity 0 at edge');
    assert.match(animCalls[0].frames[0].transform,/\+ 244px/,'Wrapping icon entering right side must start at +edge');
    assert.match(animCalls[0].frames[1].transform,/\+ 184px/,'Wrapping icon entering right side must settle at +s2');
    assert.equal(doc.querySelector('[data-home-module="m4"]').classList.contains('is-wrapping'),true,'Wrapping icon must suppress backward CSS transition');

    // Precision trackpad (small deltaY, deltaMode 0) must not be hijacked by preventDefault
    const viewport=doc.querySelector('[data-home-topics]');
    const trackpad=new f.dom.window.WheelEvent('wheel',{deltaY:12,deltaMode:0,cancelable:true});
    viewport.dispatchEvent(trackpad);
    assert.equal(trackpad.defaultPrevented,false,'Precision trackpad deltas must remain native');
  }finally{f.dom.window.close();}
});
