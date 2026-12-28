// Stage 13.4: production client save/load and IndexedDB outbox with synthetic accounts/data.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {IDBFactory}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const auth=read('auth.js');
const slice=(start,end)=>{const a=auth.indexOf(start),b=auth.indexOf(end,a);assert.ok(a>=0&&b>a);return auth.slice(a,b);};
const normalize=value=>JSON.parse(JSON.stringify(value));

async function environment({indexedDB=new IDBFactory(),storage=new Map(),enrollments=new Map(),owner='account-a'}={}){
  let user=owner,catalog=fixture.identitySnapshot(),offline=false;
  const events=new Map(),calls=[];
  const subjects=fixture.subjects();
  for(const [key,subject] of Object.entries(subjects))subject.historyKey='__dev_synthetic_history_'+key;
  const c={indexedDB,navigator:{onLine:false},crypto:{randomUUID},TextEncoder,structuredClone,setTimeout,clearTimeout,console,
    Event:class{constructor(type){this.type=type;}},authGeneration:0,_learningSnapshotCache:null,_learningSnapshotRequest:0,SUBJECTS:subjects,
    getUserId:()=>user,isGuest:()=>!user,getGuestId:()=> 'synthetic_guest',dbSyncGuestAnalytics:async()=>{},
    localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,String(value)),removeItem:key=>storage.delete(key)},
    addEventListener:(name,fn)=>{if(!events.has(name))events.set(name,[]);events.get(name).push(fn);},
    dispatchEvent:event=>{for(const fn of events.get(event.type)||[])fn(event);}};
  c.window=c;
  c._sb={from(table){
    const filters={};
    const query={select(){return this;},eq(key,value){filters[key]=value;return this;},order(){return this;},limit(){return this;},
      range(start,end){
        const rows=c.historyRows||[];
        return Promise.resolve(offline?{error:{code:'OFFLINE'}}:{data:rows.slice(start,end+1),count:rows.length});
      },
      then(resolve,reject){const data=table==='user_module_enrollments'
        ? [...(enrollments.get(filters.user_id)||[])].map(module_id=>({module_id})) : [];
        return Promise.resolve(offline?{error:{code:'OFFLINE'}}:{data}).then(resolve,reject);},
      async insert(row){assert.equal(table,'user_module_enrollments');calls.push('insert:'+table);
        const selected=enrollments.get(row.user_id)||new Set();selected.add(row.module_id);enrollments.set(row.user_id,selected);return {};},
      delete(){assert.equal(table,'user_module_enrollments');calls.push('delete:'+table);
        return {eq(key,value){filters[key]=value;if(key==='user_id')return this;
          enrollments.get(filters.user_id)?.delete(filters.module_id);return Promise.resolve({});}};}
    };return query;
  }};
  c.dbRun=async(_,build)=>build();
  vm.createContext(c);
  for(const name of ['GUEST_SESSIONS_KEY','GUEST_COMPLETED_KEY','GUEST_V2_ANSWERS_PREFIX','GUEST_V2_SESSIONS_PREFIX']){
    const declaration=auth.match(new RegExp('const '+name+'\\s*=\\s*[^;]+;'));
    assert.ok(declaration);vm.runInContext(declaration[0],c);
  }
  vm.runInContext(slice('function guestJsonRead(','function getGuestId(')+
    slice('function getGuestHistoryKey(','function guestModeAccepted(')+
    slice('async function dbLoadAnswerHistory(','// V2 personal progress is separate')+
    slice('// V2 personal progress is separate','// ── Load quiz history'),c);
  for(const file of ['js/app_progress_outbox.js','js/curriculum_registry.js','js/curriculum_module_adapter.js','js/app_enrollments.js'])
    vm.runInContext(read(file),c);
  await c.MoraCurriculum.initialize({project:'synthetic-progress-preservation',rpc:async()=>({data:catalog}),
    accountGeneration:()=>c.authGeneration,navigationGeneration:()=>0,isBusy:()=>false});
  c.MoraEnrollments.configure({client:c._sb,userId:c.getUserId,accountGeneration:()=>c.authGeneration,onChange:()=>{}});
  await c.MoraEnrollments.refresh();
  return {c,storage,indexedDB,enrollments,calls,offline:value=>{offline=value;},
    rename:async()=>{catalog=structuredClone(catalog);catalog.revision++;
      catalog.modules.find(m=>m.id==='math').label='Renamed synthetic module';
      catalog.department_identities[0].label='Renamed department';catalog.stream_identities[0].label='Renamed stream';
      await c.MoraCurriculum.refresh();},
    switchTo:async next=>{user=next;c.authGeneration++;c.dispatchEvent(new c.Event('mora-auth-ready'));await c.MoraEnrollments.refresh();}};
}
const response=(version,value)=>({formatVersion:2,contentVersionId:version,questionId:'__dev_synthetic_v2_shared',mode:'single',value});
const selections=[{semesterId:'sem1',moduleKey:'math'},
  {semesterId:'sem2',departmentId:'mechanical',streamId:'mechatronics',moduleKey:'math'}];

test('pending legacy/V2 answers and sessions survive unenrollment, rename, shared routes, reload and account switch',async()=>{
  const e=await environment(),c=e.c;
  assert.equal((await c.MoraEnrollments.set('math',true)).ok,true);
  await c.dbSaveAnswer('math','__dev_synthetic_shared',1,true,{answerFormat:'canonical-v1'});
  await c.dbSaveSession('math','pastpaper',1,1,12,0);
  await c.dbSaveV2Answer('math',response('synthetic_version_one','a'));
  await c.dbSaveV2Answer('math',response('synthetic_version_two','b'));
  await c.dbSaveV2Session('math','synthetic_version_one','exam',
    {automaticCorrect:0,automaticTotal:1,manualTotal:0,manualCompleted:0},17,
    {sources:[{placementId:'sem1_math',bucket:'pastPaper',entryId:'synthetic_paper',versionId:'synthetic_version_one'}]});
  const before=normalize(await c.MoraProgressOutbox.pending('account-a'));assert.equal(before.length,5);
  const assertHistory=async context=>{
    for(const selection of selections){
      const selected=context.resolveModuleSelection(selection);assert.equal(selected.dataKey,'math');
      const legacy=await context.dbLoadAnswerHistory(selected.dataKey);
      assert.equal(legacy.__dev_synthetic_shared.selected,1);assert.equal(legacy.__dev_synthetic_shared.correct,true);
      const v2=await context.dbLoadV2History(selected.dataKey);
      assert.equal(v2.answers.length,2);assert.equal(v2.sessions.length,1);
      assert.deepEqual(normalize(v2.answers.map(row=>row.content_version_id).sort()),['synthetic_version_one','synthetic_version_two']);
      assert.equal(v2.answers.find(row=>row.content_version_id==='synthetic_version_one').response.value,'a');
      assert.equal(v2.answers.find(row=>row.content_version_id==='synthetic_version_two').response.value,'b');
    }
  };
  await assertHistory(c);
  await c.MoraEnrollments.set('math',false);await assertHistory(c);
  await e.rename();await assertHistory(c);
  assert.equal(c.getModules('sem1').find(m=>m.key==='math').label,'Renamed synthetic module');
  await c.MoraEnrollments.set('math',true);
  assert.deepEqual(normalize(await c.MoraProgressOutbox.pending('account-a')),before);
  assert.ok(e.calls.every(call=>call.endsWith(':user_module_enrollments')));

  const reload=await environment(e);await assertHistory(reload.c);
  assert.deepEqual(normalize(await reload.c.MoraProgressOutbox.pending('account-a')),before);
  reload.offline(true);
  await assert.rejects(reload.c.dbLoadV2History('math'));
  assert.equal((await reload.c.dbLoadAnswerHistory('math')).__dev_synthetic_shared.selected,1);
  assert.deepEqual(normalize(await reload.c.MoraProgressOutbox.pending('account-a')),before);
  reload.offline(false);await reload.switchTo('account-b');
  assert.equal((await reload.c.MoraProgressOutbox.pending('account-b')).length,0);
  const sent=[];
  reload.c.MoraProgressOutbox.configure(async operation=>{sent.push(operation);return {operationId:operation.operationId};},reload.c.getUserId);
  await reload.c.MoraProgressOutbox.flush();assert.equal(sent.length,0,'account B cannot upload or drain account A’s queued work');
  assert.equal(Object.keys(await reload.c.dbLoadAnswerHistory('math')).length,0);
  assert.equal((await reload.c.dbLoadV2History('math')).answers.length,0);
  await reload.switchTo('account-a');await assertHistory(reload.c);
  assert.deepEqual(normalize(await reload.c.MoraProgressOutbox.pending('account-a')),before);
});

test('guest storage keeps stable question/module keys through rename, shared routes and reload without enrollment',async()=>{
  const e=await environment({owner:null}),c=e.c;
  await c.dbSaveAnswer('math','__dev_synthetic_shared',1,true,{answerFormat:'canonical-v1'});
  await c.dbSaveV2Answer('math',response('synthetic_version_one','a'));
  const historyKey=c.getGuestHistoryKey('math'),stored=e.storage.get(historyKey);
  await e.rename();
  for(const selection of selections){
    const key=c.resolveModuleSelection(selection).dataKey;
    assert.equal(c.getGuestHistoryKey(key),historyKey);
    assert.equal((await c.dbLoadAnswerHistory(key)).__dev_synthetic_shared.selected,1);
    assert.equal((await c.dbLoadV2History(key)).answers[0].response.value,'a');
  }
  assert.equal((await c.MoraEnrollments.set('math',true)).reason,'SIGN_IN');
  const reload=await environment({...e,owner:null});
  assert.equal(reload.storage.get(historyKey),stored);
  assert.equal((await reload.c.dbLoadAnswerHistory('math')).__dev_synthetic_shared.correct,true);
  assert.equal((await reload.c.dbLoadV2History('math')).answers[0].content_version_id,'synthetic_version_one');
  assert.equal(e.calls.length,0);
});


test('snapshot retains a real IndexedDB receipt replayed after its cloud request started',async()=>{
 const {c}=await environment();let release;const acknowledged=[];
 c.navigator.onLine=true;
 c.MoraProgressOutbox.configure(async op=>{acknowledged.push(op);return {operationId:op.operationId};},c.getUserId);
 await c.dbSaveV2Session('math','synthetic_version_one','exam',
  {automaticCorrect:1,automaticTotal:2,manualTotal:0,manualCompleted:0},11);
 Object.assign(c,{_learningSnapshotAt:0,dbEnsureUserProfile:async()=>({}),dbSyncAchievements:async()=>{},
  lpQuestionIndex:()=>({}),LEARNING_ACHIEVEMENTS:[],lpSubjectLabel:String,lpPct:(a,b)=>b?Math.round(a/b*100):0});
 vm.runInContext(slice('function lpComputeStreaks(', 'async function dbSyncAchievements('),c);
 c.dbRun=async(name,fn)=>name==='learning V2 sessions'?new Promise(r=>release=r):fn();
 const reading=c.dbLoadLearningSnapshot();
 while(!release)await new Promise(setImmediate);
 assert.equal(await c.MoraProgressOutbox.flush(),true);
 assert.equal((await c.MoraProgressOutbox.pending(c.getUserId())).length,0);assert.equal(acknowledged.length,1);
 release({data:[]});const snapshot=await reading;
 assert.equal(snapshot.totals.totalQuizzes,1);assert.equal(snapshot.totals.totalQuestions,2);
 assert.equal(snapshot.totals.totalCorrect,1);assert.equal(snapshot.totals.totalStudyTime,11);
});

test('V2 history reads all answer pages and refuses a moving page boundary', async()=>{
  const {c}=await environment();
  c.historyRows=Array.from({length:1001},(_,i)=>({content_version_id:'synthetic',question_id:String(i),answered_at:'2026-01-01'}));
  assert.equal((await c.dbLoadV2History('math')).answers.length,1001);
  c.historyRows[500]=c.historyRows[499];
  await assert.rejects(c.dbLoadV2History('math'),/History changed/);
});
