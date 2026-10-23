const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const app=fs.readFileSync(path.join(__dirname,'../quiz_app.js'),'utf8');
const start=app.indexOf('function v2AttemptSources(');
const end=app.indexOf('function renderV2Quiz()',start);
assert.ok(start>=0&&end>start);
const version='version_old';
const source={placementId:'place_one',bucket:'pastUnit',entryId:'unit_one',versionId:version};
const questions=[{id:'q_one',answer:{mode:'single',value:'b'}},
  {id:'q_two',answer:{mode:'single',value:'a'}},
  {id:'q_three',answer:{mode:'manual',value:null}}];
const response=(id,mode,value)=>({formatVersion:2,contentVersionId:version,questionId:id,mode,value});
function harness(loadVersion=async()=>({versionId:version,questions,release(){}})){
  const state={screen:'history'},calls={created:null,alerts:[],released:0};
  let owner='guest',generation=0;
  const ctx={state,window:{MoraPublishedContent:{loadVersion},MoraV2Responses:{mark:(q,r)=>({
    automatic:q.answer.mode!=='manual',correct:q.answer.value===r.value})},
    MoraV2Attempt:{create:options=>(calls.created=options,{})},dbSaveV2Answer(){},dbSaveV2Session(){}},
    document:{addEventListener(){}},getUserId:()=>owner,resetQuizAttemptState(){},
    renderApp(){},publishedContentTransport(){},alert:message=>calls.alerts.push(message),
    _remoteAttemptRequest:0,_navigationEpoch:0,Date,Map,Set,Error};
  Object.defineProperty(ctx,'authGeneration',{get:()=>generation});
  vm.createContext(ctx);vm.runInContext(app.slice(start,end),ctx);
  return {ctx,state,calls,setOwner:value=>{owner=value;generation++;}};
}
test('history retry uses the pinned source and only wrong automatically graded answers',async()=>{
  const h=harness();
  await h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources:[source],answers:[
    {response:response('q_one','single','a')},
    {response:response('q_two','single','a')},
    {response:response('q_three','manual','essay')}]});
  assert.equal(h.state.screen,'quiz');
  assert.deepEqual(h.calls.created.questions.map(q=>q.id),['q_one']);
  assert.equal(h.calls.created.contentVersionId,version);
  assert.deepEqual(Object.keys(h.calls.created.sources[0]).sort(),['bucket','entryId','placementId','versionId']);
  assert.equal(h.state.v2ReturnScreen,'history');
});
test('a late historical version cannot start a quiz after account change',async()=>{
  let releaseLoad,released=0;
  const waiting=new Promise(resolve=>{releaseLoad=resolve;});
  const h=harness(()=>waiting);
  const pending=h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources:[source],
    answers:[{response:response('q_one','single','a')}]});
  h.setOwner('another_account');
  releaseLoad({versionId:version,questions,release(){released++;}});
  await pending;
  assert.equal(h.calls.created,null);
  assert.equal(released,1);
});
test('mixed history retries wrong answers against their original per-question versions',async()=>{
  const other={placementId:'place_one',bucket:'pastUnit',entryId:'unit_two',versionId:'version_two'};
  const second={id:'q_four',answer:{mode:'single',value:'b'}};
  const h=harness(async(_scope,versionId)=>({versionId,questions:versionId===version?questions:[second],
    scope:{placementId:'place_one',bucket:'pastUnit',entryId:versionId===version?'unit_one':'unit_two'},release(){}}));
  h.ctx.window.MoraPublishedContent.combineEntries=entries=>({versionId:entries[0].versionId,entries,
    questions:[...entries[0].questions,...entries[1].questions],
    entryFor:q=>q.id==='q_four'?entries[1]:entries[0],release(){entries.forEach(entry=>entry.release());}});
  await h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources:[source,other],answers:[
    {response:response('q_one','single','a')},
    {response:{...response('q_four','single','a'),contentVersionId:'version_two'}}]});
  assert.deepEqual(Array.from(h.calls.created.questions,q=>q.id),['q_one','q_four']);
  assert.deepEqual(JSON.parse(JSON.stringify(h.calls.created.questionVersions)),
    {q_one:version,q_four:'version_two'});
  assert.equal(h.calls.created.sources.length,2);
});

test('history retry accepts 100 pinned sources and refuses 101 before loading',async()=>{
  require('../js/content_schema.js');require('../js/app_published_content.js');
  const sources=Array.from({length:100},(_,i)=>({...source,entryId:'unit_'+i,versionId:'version_'+i}));
  let loaded=0;
  const h=harness(async(scope,versionId)=>{loaded++;return {versionId,scope,
    questions:[{...questions[0],id:'q_'+scope.entryId,unit:1}],questionAssets:()=>[],release(){}};});
  h.ctx.window.MoraPublishedContent.combineEntries=globalThis.MoraPublishedContent.combineEntries;
  await h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources,answers:[{
    response:{...response('q_unit_99','single','a'),contentVersionId:'version_99'}}]});
  assert.equal(loaded,100);assert.equal(h.state.screen,'quiz');
  assert.equal(h.calls.created.questions[0].id,'q_unit_99');
  assert.equal(h.calls.created.questionVersions.q_unit_99,'version_99');
  assert.equal(h.calls.created.sources.length,100);
  h.state.screen='history';loaded=0;
  await h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources:[...sources,source],answers:[{
    response:response('q_one','single','a')}]});
  assert.equal(loaded,0);assert.equal(h.state.screen,'history');
});

test('account change stops a large historical source load before fetching the remaining sources',async()=>{
  let release,loads=0,released=0;
  const gate=new Promise(resolve=>{release=resolve;});
  const h=harness(async()=>{loads++;await gate;return {versionId:version,questions,release(){released++;}};});
  const sources=Array.from({length:100},(_,i)=>({...source,entryId:'unit_'+i}));
  const pending=h.ctx.startV2HistoryRetry({moduleKey:'synthetic',sources,answers:[{response:response('q_one','single','a')}]});
  h.setOwner('another_account');release();await pending;
  assert.equal(loads,1);assert.equal(released,1);assert.equal(h.calls.created,null);
});
