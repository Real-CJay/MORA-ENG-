const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const load=(context,file)=>vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),context);
function model(){const c=vm.createContext({window:{}});load(c,'app_home_model');return c.window.MoraHomeModel;}
test('recent unfinished topic and four-neighbour window use identities, not attempt totals',()=>{
 const m=model(),subject={units:Object.fromEntries(Array.from({length:7},(_,i)=>[i+1,'Synthetic '+(i+1)])),pastUnit:Array.from({length:14},(_,i)=>({id:'q'+i,unit:1+Math.floor(i/2)}))};
 const learning={homePerformance:{rows:[{subject:'math',question_id:'q8',correct_count:8,incorrect_count:20}]},recentAnswers:[{subject:'math',question_id:'q8',answered_at:'2026-11-15'}]};
 const detail=m.detail({key:'math',subject,learning});assert.equal(detail.coverage.attempted,1);assert.equal(detail.coverage.total,14);assert.equal(detail.featuredKey,'legacy:5');
 assert.deepEqual(Array.from(m.windowTopics(detail.topics,detail.featuredKey),t=>t.unitKey),[4,5,6,7]);assert.equal(m.windowTopics(detail.topics,'legacy:7').length,4);
 const incomplete=m.detail({key:'math',subject,learning,historyComplete:false});assert.equal(incomplete.coverage,null);assert.equal(incomplete.featuredKey,'legacy:1');
});
test('known empty inventory differs from unavailable inventory and cross-source IDs stay separate',()=>{
 const m=model();assert.equal(m.detail({key:'empty',subject:null,publishedComplete:true}).questionCount,0);assert.equal(m.detail({key:'pending',publishedComplete:false}).coverage,null);
 const c=vm.createContext({window:{MoraPublishedMenu:{index:()=>[{id:'same',versionId:'v1'}],progress:()=>({same:{completed:true}}),unitGroups:()=>[]}}});load(c,'app_home_model');
 const d=c.window.MoraHomeModel.detail({key:'math',subject:{pastUnit:[{id:'same'}]},entries:[{}],answers:[],learning:{homePerformance:{rows:[]}}});
 assert.equal(d.coverage.total,2);assert.equal(d.coverage.attempted,1);
});
test('roster limits to five distinct enrolled modules ordered by real recency then curriculum',()=>{
 const c=vm.createContext({window:{MoraEnrolledDashboard:{build:()=>Array.from({length:8},(_,i)=>({key:'m'+i,locations:[]}))}}});load(c,'app_home_model');
 const result=c.window.MoraHomeModel.build({enrollment:{status:'ready'},semesters:{status:'ready'},source:{},learning:{sessions:[{subject:'m6',completed_at:'2026-11-15'},{subject:'m7',completed_at:'2026-11-14'}]}});
 assert.deepEqual(Array.from(result,m=>m.key),['m6','m7','m0','m1','m2']);
});
function reader(){
 let released=0,started=0,active=0,max=0,invalid=false,offline=false,current=true;
 const c=vm.createContext({window:{},setTimeout,clearTimeout,SUBJECTS:{},SUPABASE_URL:'https://synthetic.invalid',ensureSubjectData:async()=>{started++},dbLoadLearningSnapshot:async()=>({homePerformance:{complete:true,rows:[]}}),dbLoadV2History:async()=>({answers:[]}),
  publishedContentTransport:async(_action,args)=>{if(offline)throw Error('Synthetic offline');return {moduleKey:'math',placementId:'p1',entries:args.bucket==='pastPaper'?[]:[{entryId:invalid?'forbidden':'u1',bucket:args.bucket,versionId:'v1'}]}}});
 c.window.MoraCurriculum={getPlacement:()=>({placementId:'p1'}),getModuleEntries:()=>({units:[{id:'u1',unit_key:1,label:'Synthetic topic'}],papers:[]})};
 c.window.MoraPublishedMenu={buckets:['pastUnit','pastPaper','targetNormal','targetHard'],summarize:()=>({questionIndex:[{id:'q1',unit:1}]}),index:()=>[{id:'q1',unit:1,versionId:'v1'}],progress:()=>({}),unitGroups:()=>[{unitKey:1,label:'Synthetic topic'}]};c.MoraPublishedMenu=c.window.MoraPublishedMenu;
 const verified=async()=>{active++;max=Math.max(active,max);await new Promise(r=>setTimeout(r,4));active--;return {release:()=>released++}};
 c.window.MoraPublishedContent={loadVersion:verified};c.window.MoraPublishedCache={listReady:async()=>[{bucket:'pastUnit',entryId:'u1',versionId:'v1'}],openCached:verified};
 load(c,'app_home_model');c.MoraHomeModel=c.window.MoraHomeModel;load(c,'app_home_data');
 return {c,module:{key:'math',locations:[{available:true,semesterId:'sem1'}]},setInvalid:()=>invalid=true,setOffline:()=>offline=true,current:()=>current,cancel:()=>current=false,get stats(){return {released,started,max}}};
}
test('Home delivery verifies allowed sources, bounds concurrency, releases every payload and never writes',async()=>{
 const f=reader();const result=await f.c.window.MoraHomeData.load(f.module);assert.equal(result.questionCount,1);assert.equal(result.topics.length,1);assert.equal(result.coverage.attempted,0);assert.equal(f.stats.released,3);assert.ok(f.stats.max<=3);
 f.setInvalid();await assert.rejects(()=>f.c.window.MoraHomeData.load(f.module),/Invalid published/);
});
test('cancelled reads do not start; offline saved identities remain usable without claiming a complete inventory',async()=>{
 const f=reader();f.cancel();assert.equal(await f.c.window.MoraHomeData.load(f.module,f.current),null);assert.equal(f.stats.released,0);
 f.setOffline();const result=await f.c.window.MoraHomeData.load(f.module);assert.equal(result.topics.length,1);assert.equal(result.coverage,null);assert.equal(result.historyUnavailable,true);assert.equal(f.stats.released,1);
});
test('inventory deadline ignores a late response while releasing its verified payload',async()=>{
 const f=reader();let timeout,resolve,partial=0;
 f.c.setTimeout=callback=>(timeout=callback,1);f.c.clearTimeout=()=>{};
 f.c.window.MoraPublishedContent.loadVersion=()=>new Promise(r=>resolve=r);
 const pending=f.c.window.MoraHomeData.load(f.module,()=>true,()=>partial++);
 for(let i=0;i<20&&!resolve;i++)await Promise.resolve();assert.ok(resolve);timeout();
 await assert.rejects(pending,/timed out/);let released=0;resolve({release:()=>released++});
 for(let i=0;i<20;i++)await Promise.resolve();assert.equal(released,1);assert.equal(partial,0);
});
function navigation(){
 const source=fs.readFileSync('quiz_app.js','utf8'),start=source.indexOf('let _homePracticeStart=null;'),end=source.indexOf('let _pathQuizStart',start),calls=[];
 const c=vm.createContext({state:{screen:'landing',currentSubject:null},authGeneration:1,_navigationEpoch:1,_pendingStudyEntry:false,getUserId:()=> 'student',isRemoteModule:()=>false,
  openCurriculumModule:(_sem,_dept,key,_stream,afterEntry)=>{
   c._navigationEpoch++;c._pendingStudyEntry=true;c.state.screen='subjectHome';c.state.currentSubject=key;
   afterEntry(key);
  },
  studyPathTopics:()=>[{unitKey:2,questionCount:40}],requestStudyPathQuiz:(...args)=>calls.push(args),openStudyPathSetup:()=>calls.push('mixed')});
 vm.runInContext(source.slice(start,end),c);return {c,calls,module:{key:'math',locations:[{semesterId:'sem1',available:true}]}};
}
test('Home Continue waits for the existing module menu then uses the existing practice/setup handlers',()=>{
 const {c,calls,module}=navigation();c.openHomePractice(module,{key:'legacy:2',unitKey:2});assert.equal(calls.length,0);
 c._pendingStudyEntry=false;c.flushHomePractice();assert.equal(calls.length,1);assert.equal(calls[0][1],'mixed');assert.equal(calls[0][4],20);assert.deepEqual(Array.from(calls[0][3]),[2]);
 c.flushHomePractice();assert.equal(calls.length,1);c.openHomePractice(module,{key:'mixed'});c._pendingStudyEntry=false;c.flushHomePractice();assert.equal(calls[1],'mixed');
});
test('Home navigation ignores cancelled account/navigation work and waits for remote choices',()=>{
 for(const cancel of [c=>c.authGeneration++,c=>c._navigationEpoch++,c=>c.state.currentSubject='cs']){
  const {c,calls,module}=navigation();c.openHomePractice(module,{key:'legacy:2',unitKey:2});cancel(c);c._pendingStudyEntry=false;c.flushHomePractice();assert.equal(calls.length,0);
 }
 const {c,calls,module}=navigation();c.isRemoteModule=()=>true;c.state.remoteCatalog={status:'loading'};
 c.openHomePractice(module,{key:'remote:2',unitKey:2});c._pendingStudyEntry=false;c.flushHomePractice();assert.equal(calls.length,0);
 c.state.remoteCatalog.status='ready';c.flushHomePractice();assert.equal(calls.length,1);assert.equal(calls[0][0].catalog,c.state.remoteCatalog);
});

test('Stage 3a: MoraPublishedMenu.loadVersionSummary deduplicates in-flight loads, caches verified immutable summaries, clones questionIndex, and never caches failures',async()=>{
 const c=vm.createContext({window:{},structuredClone,Object,Map,WeakMap,Set,Array,Promise,Error});
 load(c,'app_published_menu');
 let calls=0,released=0,shouldFail=false,resolveLoad;
 const transport=async()=>{};
 c.window.MoraPublishedContent={loadVersion:async()=>{
  calls++;
  if(shouldFail)throw Error('PUBLISHED_PACK_INTEGRITY');
  if(resolveLoad)await new Promise(r=>{resolveLoad=r;});
  return {
   scope:{bucket:'pastUnit'},
   questions:[{id:'q1',unit:1,type:'mcq',body:[{type:'text',value:'Given: x=1'},{type:'text',value:'Find y'}],answer:{mode:'single',value:'a'},options:[{label:'a'}]}],
   release:()=>{released++;}
  };
 }};
 const scope={project:'https://synthetic.invalid',moduleKey:'math',placementId:'p1',bucket:'pastUnit',entryId:'u1'};
 resolveLoad=true;
 const p1=c.window.MoraPublishedMenu.loadVersionSummary(scope,'v1',transport);
 const p2=c.window.MoraPublishedMenu.loadVersionSummary(scope,'v1',transport);
 assert.equal(calls,1,'concurrent requests for same versionId must share one in-flight load');
 const release=resolveLoad; resolveLoad=null; release();
 const [s1,s2]=await Promise.all([p1,p2]);
 assert.equal(released,1);
 assert.equal(s1.questionCount,1);
 assert.equal(s1.previewTexts.q1,'Find y');
 s1.questionIndex[0].id='mutated';
 assert.equal(s2.questionIndex[0].id,'q1','returned summaries must be isolated from caller mutations');
 const s3=await c.window.MoraPublishedMenu.loadVersionSummary(scope,'v1',transport);
 assert.equal(calls,1,'cached immutable version summary must not re-fetch');
 assert.equal(s3.questionIndex[0].id,'q1');
 shouldFail=true;
 await assert.rejects(()=>c.window.MoraPublishedMenu.loadVersionSummary(scope,'v_bad',transport),/PUBLISHED_PACK_INTEGRITY/);
 shouldFail=false;
 const recovered=await c.window.MoraPublishedMenu.loadVersionSummary(scope,'v_bad',transport);
 assert.equal(recovered.questionCount,1,'failed verification must never be cached');
});

test('Stage 3a: MoraHomeData.load deduplicates simultaneous module reads while enforcing per-caller cancellation',async()=>{
 const f=reader();
 let loadCalls=0;
 const resolvers=[];
 f.c.window.MoraPublishedContent.loadVersion=()=>{loadCalls++;return new Promise(r=>{resolvers.push(r);});};
 let activeA=true;
 const pA=f.c.window.MoraHomeData.load(f.module,()=>activeA);
 const pB=f.c.window.MoraHomeData.load(f.module,()=>true);
 for(let i=0;i<20&&resolvers.length<3;i++)await Promise.resolve();
 assert.equal(loadCalls,3,'two concurrent MoraHomeData.load calls for the same 3-bucket module must run 3 loads total, not 6');
 activeA=false;
 for(const resolve of resolvers)resolve({release:()=>{}});
 const [resA,resB]=await Promise.all([pA,pB]);
 assert.equal(resA,null,'cancelled caller must receive null even when shared load succeeds');
 assert.ok(resB&&resB.detailReady,'active caller must receive verified module detail');
});
