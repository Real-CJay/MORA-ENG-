const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {randomUUID}=require('node:crypto');
const auth=fs.readFileSync(require('node:path').join(__dirname,'../auth.js'),'utf8');
const slice=(start,end)=>auth.slice(auth.indexOf(start),auth.indexOf(end,auth.indexOf(start)));
const saving=slice('// V2 personal progress is separate', '// ── Load quiz history');
test('V2 operations use their own receipt RPC and reject another account',async()=>{
  const calls=[];
  const ctx={getUserId:()=> 'A',_sb:{rpc:async(name,args)=>{calls.push({name,args});return {data:{operationId:args.operation.operationId}};}}};
  vm.createContext(ctx);
  vm.runInContext(slice('async function dbSendProgressOperation(', 'async function queueProgress('),ctx);
  const operation={operationId:'one',userId:'A',type:'v2_answer'};
  await vm.runInContext('dbSendProgressOperation',ctx)(operation);
  await vm.runInContext('dbSendProgressOperation',ctx)({...operation,type:'answer'});
  assert.deepEqual(calls.map(call=>call.name),['save_v2_progress_operation','save_progress_operation']);
  await assert.rejects(vm.runInContext('dbSendProgressOperation',ctx)({...operation,userId:'B'}),/another account/);
});
test('guest V2 answers and sessions stay separate from legacy scores and have matching history shape',async()=>{
  let answers={},sessions=[];
  const ctx={crypto:{randomUUID},TextEncoder,authGeneration:0,getUserId:()=>null,
    getGuestV2Answers:()=>answers,saveGuestV2Answers:value=>{answers=value;},
    getGuestV2Sessions:()=>sessions,saveGuestV2Sessions:value=>{sessions=value;},
    window:{MoraProgressOutbox:{pending:async()=>[]}}};
  vm.createContext(ctx);vm.runInContext(saving,ctx);
  const saveAnswer=vm.runInContext('dbSaveV2Answer',ctx),saveSession=vm.runInContext('dbSaveV2Session',ctx);
  const response={formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'self_mark',value:'Explanation'};
  await saveAnswer('synthetic',response,'partial');
  await saveSession('synthetic','version_one','exam',{automaticCorrect:0,automaticTotal:0,manualTotal:1,manualCompleted:1},12,{assisted:true});
  const history=await vm.runInContext('dbLoadV2History',ctx)('synthetic');
  assert.equal(history.answers[0].response.value,'Explanation');
  assert.equal(history.answers[0].self_assessment,'partial');
  assert.equal(history.sessions[0].client_automatic_total,0);
  assert.equal(history.sessions[0].manual_completed,1);
  assert.equal(history.sessions[0].assisted,true);
  assert.equal(Object.hasOwn(history.sessions[0],'score'),false);
  await assert.rejects(saveSession('synthetic','version_one','exam',{automaticCorrect:2,automaticTotal:1,manualTotal:0,manualCompleted:0},12),/Invalid V2 session/);
});
test('guest attempts preserve separate answers to the same question',async()=>{
  let answers={};
  const ctx={crypto:{randomUUID},TextEncoder,authGeneration:0,getUserId:()=>null,
    getGuestV2Answers:()=>answers,saveGuestV2Answers:value=>{answers=value;},
    getGuestV2Sessions:()=>[],window:{MoraProgressOutbox:{pending:async()=>[]}}};
  vm.createContext(ctx);vm.runInContext(saving,ctx);
  const response={formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value:'A'};
  await ctx.dbSaveV2Answer('synthetic',response,null,{sessionId:randomUUID(),position:1});
  await ctx.dbSaveV2Answer('synthetic',{...response,value:'B'},null,{sessionId:randomUUID(),position:1});
  assert.deepEqual(Object.values(answers).map(op=>op.payload.response.value),['A','B']);
});
test('signed-in saves include bounded attempt links and pinned sources',async()=>{
  const queued=[],events=[],sessionId=randomUUID();
  const ctx={TextEncoder,structuredClone,getUserId:()=> 'account_a',Event,window:{dispatchEvent:event=>events.push(event.type)},
    queueProgress:async(type,payload)=>{queued.push({type,payload});return randomUUID();}};
  vm.createContext(ctx);vm.runInContext(saving,ctx);
  const response={formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value:'a'};
  await ctx.dbSaveV2Answer('synthetic',response,null,{sessionId,position:1});
  await ctx.dbSaveV2Session('synthetic','version_one','exam',
    {automaticCorrect:1,automaticTotal:1,manualTotal:0,manualCompleted:0},12,
    {sources:[{placementId:'place_one',bucket:'pastPaper',entryId:'paper_one',versionId:'version_one'}],assisted:true});
  assert.equal(queued[0].payload.sessionId,sessionId);
  assert.equal(queued[0].payload.position,1);
  assert.equal(queued[1].payload.sources[0].entryId,'paper_one');
  assert.equal(queued[1].payload.assisted,true);
  assert.deepEqual(events,['mora-quiz-completed']);
  await assert.rejects(ctx.dbSaveV2Answer('synthetic',response,null,{sessionId,position:5001}),/Invalid V2 attempt link/);
});
test('account-scoped history overlays pending answers but rejects late account responses',async()=>{
  let owner='A',release;
  let reply=new Promise(resolve=>{release=resolve;});
  const query={select(){return this;},eq(){return this;},order(){return this;},range(){return this.limit();},limit(){return reply;}};
  const ctx={setTimeout,clearTimeout,TextEncoder,crypto:{randomUUID},authGeneration:0,getUserId:()=>owner,
    _sb:{from:()=>query},dbRun:async(_,build)=>build(),
    window:{MoraProgressOutbox:{pending:async()=>[]}}};
  vm.createContext(ctx);vm.runInContext(saving,ctx);
  const load=vm.runInContext('dbLoadV2History',ctx);
  const first=load('synthetic');owner='B';ctx.authGeneration++;
  release({data:[]});
  await assert.rejects(first,/Account changed/);
  owner='A';ctx.authGeneration++;
  ctx.window.MoraProgressOutbox.pending=async()=>[{operationId:'receipt',type:'v2_answer',occurredAt:'2026-01-02T00:00:00Z',
    payload:{moduleKey:'synthetic',contentVersionId:'version_one',questionId:'q_one',
      response:{formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value:'a'},selfAssessment:null}}];
  const result=await load('synthetic');
  assert.equal(result.answers.length,1);assert.equal(result.answers[0].response.value,'a');
  reply=Promise.resolve({data:[{content_version_id:'version_one',question_id:'q_one',answer_mode:'single',
    response:{formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value:'b'},
    answered_at:'2026-01-03T00:00:00Z'}]});
  const newer=await load('synthetic');assert.equal(newer.answers[0].response.value,'b');
  require('../js/app_v2_responses.js');
  ctx.window.MoraV2Responses=globalThis.MoraV2Responses;
  const [skip]=await ctx.window.MoraProgressOutbox.pending();
  skip.occurredAt='2026-01-04T00:00:00Z';
  skip.payload.response.value=null;
  ctx.window.MoraProgressOutbox.pending=async()=>[skip];
  assert.equal((await load('synthetic')).answers[0].response.value,'b');
});
test('guest V2 import retries stable receipts, accepts new work, and keeps one account owner',async()=>{
  const answerId=randomUUID(),sessionId=randomUUID(),queued=[];
  let ownership,allowFlush=false,owner='A';
  const answers={one:{operationId:answerId,type:'v2_answer',occurredAt:'2026-01-01T00:00:00Z',payload:{moduleKey:'synthetic'}}};
  const smartId=randomUUID();
  const ctx={window:{MoraSmart:{importOperations:async()=>[{operationId:smartId,type:'smart_attempt',occurredAt:'2026-01-01T00:00:02Z',payload:{moduleKey:'synthetic',answers:[]}}]}},authGeneration:0,isGuest:()=>false,getUserId:()=>owner,getGuestId:()=> 'guest_one',
    getGuestV2Answers:()=>answers,
    getGuestV2Sessions:()=>[{operationId:sessionId,type:'v2_session',occurredAt:'2026-01-01T00:00:01Z',payload:{moduleKey:'synthetic'}}],
    MoraProgressOutbox:{getOrCreateImport:async(_,candidate)=>ownership||=(candidate),enqueue:async op=>{queued.push(op);},flush:async()=>allowFlush}};
  vm.createContext(ctx);vm.runInContext(slice('async function dbImportGuestV2Progress(', '// ── Sign up'),ctx);
  const run=vm.runInContext('dbImportGuestV2Progress',ctx);
  assert.equal(await run(),false);
  ctx.MoraProgressOutbox.pending=async()=>[{operationId:'unrelated'}];
  const flush=ctx.MoraProgressOutbox.flush;
  ctx.MoraProgressOutbox.flush=async()=>{throw Error('Unrelated subject failed');};
  assert.equal(await run(),true);
  ctx.MoraProgressOutbox.flush=flush;allowFlush=true;
  assert.deepEqual(queued.slice(0,2).map(op=>op.operationId),[answerId,sessionId]);
  assert.ok(queued.every(op=>op.userId==='A'));assert.ok(queued.some(op=>op.operationId===smartId));
  const laterId=randomUUID();answers.two={operationId:laterId,type:'v2_answer',occurredAt:'2026-01-02T00:00:00Z',payload:{moduleKey:'synthetic'}};
  assert.equal(await run(),true);assert.ok(queued.some(op=>op.operationId===laterId));
  owner='B';ctx.authGeneration++;assert.equal(await run(),false);assert.ok(queued.every(op=>op.userId==='A'));
});


function practiceReadHarness(){
 const timers=new Map();let id=0;const pending=[],rows={v2_answer_history:[],v2_quiz_sessions:[]};
 const c={TextEncoder,authGeneration:1,getUserId:()=> 'A',window:{MoraProgressOutbox:{pending:async()=>pending.slice()}},
  setTimeout(fn,ms){assert.equal(ms,10000);timers.set(++id,fn);return id;},clearTimeout(key){timers.delete(key);},
  dbRun:async(_name,fn)=>fn(),_sb:{from:table=>({select(){return this;},eq(){return this;},order(){return this;},range(){return this.limit();},limit(){return Promise.resolve({data:rows[table]});}})}};
 vm.createContext(c);vm.runInContext(saving,c);
 return {c,pending,rows,expire(){for(const [key,fn] of [...timers]){timers.delete(key);fn();}},get timerCount(){return timers.size;}};
}

test('practice history covers cloud/storage stalls with deadlines and permits recovery without late queries',async()=>{
 for(const phase of ['storage','cloud']){
  const f=practiceReadHarness();let release;let calls=0;const releases=[];
  if(phase==='storage')f.c.window.MoraProgressOutbox.pending=()=>new Promise(r=>release=r);
  else f.c.dbRun=async()=>new Promise(r=>releases.push(r));
  const loading=f.c.dbLoadV2History('synthetic');await new Promise(setImmediate);f.expire();await assert.rejects(loading,/Practice history timed out/);
  f.c.window.MoraProgressOutbox.pending=async()=>[];f.c.dbRun=async(_name,fn)=>{calls++;return fn();};
  assert.equal((await f.c.dbLoadV2History('synthetic')).answers.length,0);const recoveredCalls=calls;
  if(phase==='storage')release([]);else releases.forEach(resolve=>resolve({data:[]}));await new Promise(setImmediate);
  assert.equal(calls,recoveredCalls);assert.equal(f.timerCount,0);
 }
});

test('practice history retains replayed pending answers and sessions, deduplicating acknowledged cloud rows',async()=>{
 for(const cloudHasReceipt of [false,true]){
  const f=practiceReadHarness(),time='2026-10-31T12:00:00Z';let release;
  const answer={operationId:'answer',type:'v2_answer',occurredAt:time,payload:{moduleKey:'synthetic',contentVersionId:'one',questionId:'synthetic-q',response:{mode:'single',value:'a'}}};
  const session={operationId:'session',type:'v2_session',occurredAt:time,payload:{moduleKey:'synthetic',contentVersionId:'one',automaticCorrect:1,automaticTotal:1}};
  f.pending.push(answer,session);
  f.c.dbRun=async name=>name==='V2 answers'?new Promise(r=>release=r):{data:cloudHasReceipt?[{operation_id:'session',module_key:'synthetic',completed_at:time}]:[]};
  const loading=f.c.dbLoadV2History('synthetic');await new Promise(setImmediate);f.pending.splice(0);
  release({data:cloudHasReceipt?[{content_version_id:'one',question_id:'synthetic-q',answered_at:time,response:answer.payload.response}]:[]});
  const result=await loading;assert.equal(result.answers.length,1);assert.equal(result.sessions.length,1);assert.equal(f.timerCount,0);
 }
});

test('only a confirmed mismatched full paper gets a corrected offline grading retry',async()=>{
  const source= require('node:fs').readFileSync(require('node:path').join(__dirname,'../auth.js'),'utf8');
  const sent=[],filters=[];
  const operation={operationId:'original',type:'regrade_attempt',userId:'owner',
    payload:{kind:'v2',mode:'exam',moduleKey:'math',sessionId:'s1'}};
  let appMode='practice';
  const query={select(){return this;},eq(key,value){filters.push([key,value]);return this;},
    maybeSingle:async()=>({data:{app_mode:appMode}})};
  const c={getUserId:()=> 'owner',_learningSnapshotRequest:0,_learningSnapshotCache:null,
    _sb:{from:()=>query,functions:{invoke:async(name,{body})=>{
      sent.push(body.operation);
      return body.operation.payload.mode==='fullpaper'?{data:{operationId:'original',status:'server_regraded'}}:
        {error:{context:Response.json({error:'GRADING_SESSION_MISMATCH'},{status:409})}};
    }}}};
  vm.runInNewContext(source.slice(source.indexOf('async function dbSendProgressOperation'),source.indexOf('async function queueProgress')),c);
  await assert.rejects(c.dbSendProgressOperation(operation));
  assert.equal(sent.length,1);
  appMode='fullpaper';
  await c.dbSendProgressOperation(operation);
  assert.deepEqual(filters.slice(-3),[['user_id','owner'],['module_key','math'],['operation_id','s1']]);
  assert.equal(sent[2].operationId,'original');
  assert.equal(sent[2].payload.mode,'fullpaper');
  assert.equal(operation.payload.mode,'exam');
});
