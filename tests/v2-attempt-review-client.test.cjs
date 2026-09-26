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
function harness({owner=null,operations=[],cloud={data:null}}={}){
  const state={owner,generation:1,operations,cloud};
  const ctx={window:{MoraProgressOutbox:{pending:async()=>state.operations}},
    getUserId:()=>state.owner,getGuestV2Answers:()=>Object.fromEntries(state.operations
      .filter(op=>op.type==='v2_answer').map(op=>[op.operationId,op])),
    getGuestV2Sessions:()=>state.operations.filter(op=>op.type==='v2_session'),
    v2SessionRow:op=>({operation_id:op.operationId,source_versions:op.payload.sources||null}),
    dbRun:async()=>state.cloud,Date,Number,Math,Map,Error};
  Object.defineProperty(ctx,'authGeneration',{get:()=>state.generation});
  vm.createContext(ctx);vm.runInContext(auth.slice(from,to),ctx);
  return {state,load:ctx.dbLoadV2AttemptReview};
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
