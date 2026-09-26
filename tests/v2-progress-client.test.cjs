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
  await saveSession('synthetic','version_one','exam',{automaticCorrect:0,automaticTotal:0,manualTotal:1,manualCompleted:1},12);
  const history=await vm.runInContext('dbLoadV2History',ctx)('synthetic');
  assert.equal(history.answers[0].response.value,'Explanation');
  assert.equal(history.answers[0].self_assessment,'partial');
  assert.equal(history.sessions[0].client_automatic_total,0);
  assert.equal(history.sessions[0].manual_completed,1);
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
  const queued=[],sessionId=randomUUID();
  const ctx={TextEncoder,structuredClone,getUserId:()=> 'account_a',
    queueProgress:async(type,payload)=>{queued.push({type,payload});return randomUUID();}};
  vm.createContext(ctx);vm.runInContext(saving,ctx);
  const response={formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value:'a'};
  await ctx.dbSaveV2Answer('synthetic',response,null,{sessionId,position:1});
  await ctx.dbSaveV2Session('synthetic','version_one','exam',
    {automaticCorrect:1,automaticTotal:1,manualTotal:0,manualCompleted:0},12,
    {sources:[{placementId:'place_one',bucket:'pastPaper',entryId:'paper_one',versionId:'version_one'}]});
  assert.equal(queued[0].payload.sessionId,sessionId);
  assert.equal(queued[0].payload.position,1);
  assert.equal(queued[1].payload.sources[0].entryId,'paper_one');
  await assert.rejects(ctx.dbSaveV2Answer('synthetic',response,null,{sessionId,position:5001}),/Invalid V2 attempt link/);
});
test('account-scoped history overlays pending answers but rejects late account responses',async()=>{
  let owner='A',release;
  let reply=new Promise(resolve=>{release=resolve;});
  const query={select(){return this;},eq(){return this;},order(){return this;},limit(){return reply;}};
  const ctx={TextEncoder,crypto:{randomUUID},authGeneration:0,getUserId:()=>owner,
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
});
test('guest V2 import retries stable receipts, accepts new work, and keeps one account owner',async()=>{
  const answerId=randomUUID(),sessionId=randomUUID(),queued=[];
  let ownership,allowFlush=false,owner='A';
  const answers={one:{operationId:answerId,type:'v2_answer',occurredAt:'2026-01-01T00:00:00Z',payload:{moduleKey:'synthetic'}}};
  const ctx={authGeneration:0,isGuest:()=>false,getUserId:()=>owner,getGuestId:()=> 'guest_one',
    getGuestV2Answers:()=>answers,
    getGuestV2Sessions:()=>[{operationId:sessionId,type:'v2_session',occurredAt:'2026-01-01T00:00:01Z',payload:{moduleKey:'synthetic'}}],
    MoraProgressOutbox:{getOrCreateImport:async(_,candidate)=>ownership||=(candidate),enqueue:async op=>{queued.push(op);},flush:async()=>allowFlush}};
  vm.createContext(ctx);vm.runInContext(slice('async function dbImportGuestV2Progress(', '// ── Sign up'),ctx);
  const run=vm.runInContext('dbImportGuestV2Progress',ctx);
  assert.equal(await run(),false);
  allowFlush=true;assert.equal(await run(),true);
  assert.deepEqual(queued.slice(0,2).map(op=>op.operationId),[answerId,sessionId]);
  assert.ok(queued.every(op=>op.userId==='A'));
  const laterId=randomUUID();answers.two={operationId:laterId,type:'v2_answer',occurredAt:'2026-01-02T00:00:00Z',payload:{moduleKey:'synthetic'}};
  assert.equal(await run(),true);assert.ok(queued.some(op=>op.operationId===laterId));
  owner='B';ctx.authGeneration++;assert.equal(await run(),false);assert.ok(queued.every(op=>op.userId==='A'));
});
