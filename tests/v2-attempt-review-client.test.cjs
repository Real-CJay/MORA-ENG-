const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {randomUUID}=require('node:crypto');
const auth=fs.readFileSync(path.join(__dirname,'../auth.js'),'utf8');
const from=auth.indexOf('async function dbLoadV2AttemptReview(');
const to=auth.indexOf('// ── Load quiz history',from);
assert.ok(from>=0&&to>from);
function harness({owner=null,operations=[],cloud={data:null},clock={setTimeout,clearTimeout}}={}){
  const state={owner,generation:1,operations,cloud,calls:0,requests:[]};
  const ctx={...clock,window:{MoraProgressOutbox:{pending:async()=>state.pending??state.operations}},
    getUserId:()=>state.owner,getGuestV2Answers:()=>Object.fromEntries(state.operations
      .filter(op=>op.type==='v2_answer').map(op=>[op.operationId,op])),
    getGuestV2Sessions:()=>state.operations.filter(op=>op.type==='v2_session'),
    v2SessionRow:op=>({operation_id:op.operationId,source_versions:op.payload.sources||null}),
    dbRun:async(_label,build)=>{state.calls++;return build();},
    _sb:{rpc:(name,args)=>{state.requests.push({name,args});return state.cloud;}},Date,Number,Math,Map,Error};
  Object.defineProperty(ctx,'authGeneration',{get:()=>state.generation});
  vm.createContext(ctx);vm.runInContext(auth.slice(from,to),ctx);
  return {state,ctx,load:ctx.dbLoadV2AttemptReview};
}
const answer=(sessionId,position,value,when='2026-01-01T00:00:00Z')=>({
  operationId:randomUUID(),type:'v2_answer',occurredAt:when,
  payload:{sessionId,position,response:{questionId:'q_one',mode:'single',value},selfAssessment:null}});
const session=id=>({operationId:id,type:'v2_session',payload:{sources:[]}});
test('guest review keeps two attempts of the same question separate',async()=>{
  const first=randomUUID(),second=randomUUID();
  const {load}=harness({operations:[session(first),answer(first,1,'A'),session(second),answer(second,1,'B')]});
  assert.equal((await load(first)).answers[0].response.value,'A');
  assert.equal((await load(second)).answers[0].response.value,'B');
});
test('pending self-assessment overlays the saved answer without changing another account',async()=>{
  const id=randomUUID(),pending=answer(id,1,'A','2026-01-02T00:00:00Z');
  pending.payload.selfAssessment='partial';
  const h=harness({owner:'account_a',operations:[pending],cloud:{data:{session:{operation_id:id},
    answers:[{position:1,response:{value:'A'},selfAssessment:null,answeredAt:'2026-01-01T00:00:00Z'}],total:1}}});
  assert.equal((await h.load(id)).answers[0].selfAssessment,'partial');
  let release;
  h.state.cloud=new Promise(resolve=>{release=resolve;});
  const inFlight=h.load(id);
  await new Promise(resolve=>setImmediate(resolve));
  h.state.owner='account_b';h.state.generation++;
  release({data:{session:{operation_id:id},answers:[],total:0}});
  await assert.rejects(inFlight,/Account changed/);
});
test('pending session remains reviewable when the new RPC is not installed yet',async()=>{
  const id=randomUUID(),h=harness({owner:'account_a',operations:[session(id),answer(id,1,'A')],
    cloud:{error:{code:'PGRST202'}}});
  assert.equal((await h.load(id)).answers[0].response.value,'A');
  await assert.rejects(h.load(randomUUID()),error=>error.code==='PGRST202');
});


function deadlineClock(){
 const timers=new Map();let next=0;
 return {timers,setTimeout(fn,ms){assert.equal(ms,10000);timers.set(++next,fn);return next;},
  clearTimeout(id){timers.delete(id);},expire(){assert.equal(timers.size,1);[...timers.values()][0]();}};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
test('attempt review expires stalled storage and RPC, blocks late work and allows a fresh read',async()=>{
 for(const phase of ['storage','cloud']){
  const id=randomUUID(),clock=deadlineClock(),h=harness({owner:'account_a',clock});let release;
  const stalled=new Promise(resolve=>{release=resolve;});
  if(phase==='storage')h.state.pending=stalled;else h.state.cloud=stalled;
  const old=h.load(id),expired=assert.rejects(old,/review.*timed out/i);await tick();
  clock.expire();await expired;assert.equal(clock.timers.size,0);
  const data={session:{operation_id:id},answers:[],total:0};
  h.state.pending=undefined;h.state.cloud={data};
  assert.equal((await h.load(id)).session.operation_id,id);
  release(phase==='storage'?[]:{data:{...data,total:50}});await tick();
  assert.equal(h.state.calls,phase==='storage'?1:2);assert.equal(clock.timers.size,0);
  assert.equal(h.state.requests.at(-1).name,'load_v2_attempt_review');
  assert.deepEqual({...h.state.requests.at(-1).args},{p_session_id:id,p_offset:0,p_limit:100});
 }
});
test('attempt review rejects account changes during pending reads before issuing an RPC',async()=>{
 const id=randomUUID(),clock=deadlineClock(),h=harness({owner:'account_a',clock});let release;
 h.state.pending=new Promise(resolve=>{release=resolve;});
 const old=h.load(id);await tick();h.state.owner='account_b';h.state.generation++;release([]);
 await assert.rejects(old,/Account changed/);assert.equal(h.state.calls,0);assert.equal(clock.timers.size,0);
});


test('automatic RPC retry cannot restart an expired or previous-account review',async()=>{
 for(const phase of ['timeout','account']){
  const id=randomUUID(),clock=deadlineClock(),h=harness({owner:'account_a',clock,cloud:{error:{code:'42501'}}});let refresh;
  h.ctx.dbIsPermissionError=error=>error?.code==='42501';h.ctx.dbWarnOnce=()=>{};
  h.ctx.dbRefreshSessionForRetry=()=>new Promise(resolve=>{refresh=resolve;});
  const begin=auth.indexOf('async function dbRun('),end=auth.indexOf('async function loadUserProfile(',begin);
  vm.runInContext(auth.slice(begin,end),h.ctx);
  const old=h.load(id),rejected=assert.rejects(old,phase==='timeout'?/timed out/:/Account changed/);await tick();
  if(phase==='timeout'){clock.expire();await rejected;}else{h.state.owner='account_b';h.state.generation++;}
  h.state.cloud={data:{session:{operation_id:id},answers:[],total:0}};refresh(true);await tick();
  await rejected;assert.equal(h.state.requests.length,1);assert.equal(clock.timers.size,0);
 }
});
