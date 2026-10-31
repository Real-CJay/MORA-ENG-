// Account-pinned history and pre-migration fallback; synthetic rows only.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const auth=fs.readFileSync(path.join(__dirname,'../auth.js'),'utf8');
const start=auth.indexOf('async function dbLoadHistory(');
const end=auth.indexOf('// ── Load stats',start);
assert.ok(start>=0&&end>start);
function harness(v2Result,pending){
  const state={owner:'account_a',generation:1};
  const query=()=>new Proxy({}, {get:(_target,key)=>key==='then'?undefined:()=>query()});
  const ctx={setTimeout,clearTimeout,window:{MoraProgressOutbox:{pending}},_sb:{from:()=>query()},
    dbRun:async label=>label==='dbLoadHistoryLegacy'?{data:[{subject:'legacy',completed_at:'2026-01-01T00:00:00Z'}]}:v2Result,
    getUserId:()=>state.owner,isGuest:()=>false,v2SessionRow:op=>op,Date};
  Object.defineProperty(ctx,'authGeneration',{get:()=>state.generation});
  vm.createContext(ctx);
  vm.runInContext(auth.slice(start,end),ctx);
  return {ctx,state};
}
test('missing V2 table leaves legacy history readable',async()=>{
  const {ctx}=harness({error:{code:'PGRST205'}},async()=>[]);
  const rows=await ctx.dbLoadHistory();
  assert.equal(rows.length,1);
  assert.equal(rows[0].subject,'legacy');
});
test('missing V2 tables allow an empty structured history, but partial migration does not',async()=>{
  const from=auth.indexOf('async function dbLoadV2History(');
  const to=auth.indexOf('// ── Load quiz history',from);
  assert.ok(from>=0&&to>from);
  let calls=0,partial=false;
  const query=()=>new Proxy({}, {get:(_target,key)=>key==='then'?undefined:()=>query()});
  const ctx={setTimeout,clearTimeout,getUserId:()=> 'account_a',authGeneration:1,_sb:{from:()=>query()},
    dbRun:async()=>({error:{code:++calls===1&&partial?'42501':'PGRST205'}}),
    window:{MoraProgressOutbox:{pending:async()=>[]}},Date};
  vm.createContext(ctx);vm.runInContext(auth.slice(from,to),ctx);
  const empty=await ctx.dbLoadV2History('module_a');
  assert.equal(empty.answers.length,0);
  calls=0;partial=true;
  await assert.rejects(ctx.dbLoadV2History('module_a'),error=>error.code==='42501');
});
test('history ignores a response from the previous account after pending lookup',async()=>{
  let release;
  const pending=new Promise(resolve=>{release=resolve;});
  const {ctx,state}=harness({data:[]},()=>pending);
  const result=ctx.dbLoadHistory();
  await new Promise(resolve=>setImmediate(resolve));
  state.owner='account_b';state.generation++;
  release([]);
  await assert.rejects(result,/Account changed/);
});
test('non-migration V2 query failure is not mistaken for empty history',async()=>{
  const {ctx}=harness({error:{code:'42501',message:'permission denied'}},async()=>[]);
  await assert.rejects(ctx.dbLoadHistory(),error=>error.code==='42501');
});
test('V2 history renders database labels as text',async()=>{
  const from=auth.indexOf('async function renderHistory()');
  const to=auth.indexOf('// ── Stats Screen',from);
  assert.ok(from>=0&&to>from);
  const ctx={dbLoadHistory:async()=>[{_isV2:true,module_key:'remote',app_mode:'practice',
    client_automatic_total:0,manual_total:1,manual_completed:1,
    completed_at:'2026-01-01T00:00:00Z'}],
    SUBJECTS:{remote:{label:'<img src=x onerror=alert(1)>'}},
    MoraAppHelpers:{escapeHTML:value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')},
    Date,document:{addEventListener(){}}};
  vm.createContext(ctx);vm.runInContext(auth.slice(from,to),ctx);
  const html=await ctx.renderHistory();
  assert.match(html,/&lt;img/);
  assert.doesNotMatch(html,/<img/);
  assert.match(html,/Manual: 1\/1/);
});
test('saved responses are inserted as text, never interpreted as HTML',async()=>{
  const from=auth.indexOf('const _v2HistoryEntries=new Map();',auth.indexOf('async function renderHistory()'));
  const to=auth.indexOf('// ── Stats Screen',from);
  let handler;
  const id='00000000-0000-0000-0000-000000000001';
  const make=tag=>({tag,children:[],style:{},setAttribute(){},append(...items){
    for(const item of items){item.parent=this;this.children.push(item);}
  },remove(){if(this.parent)this.parent.children=this.parent.children.filter(item=>item!==this);}});
  const host={...make('host'),isConnected:true,dataset:{},
    getAttribute:()=>id,replaceChildren(){this.children=[];},querySelector:()=>null};
  const button={getAttribute:()=>id,parentElement:{querySelector:()=>host},disabled:false};
  const ctx={document:{addEventListener:(_name,fn)=>{handler=fn;},createElement:make},
    state:{screen:'history'},authGeneration:0,getUserId:()=>null,
    dbLoadV2AttemptReview:async()=>({answers:[{position:1,
      response:{questionId:'q_one',value:'<img src=x onerror=alert(1)>'},selfAssessment:null}],total:1})};
  vm.createContext(ctx);vm.runInContext(auth.slice(from,to),ctx);
  await handler({target:{closest:selector=>selector==='[data-v2-history-review]'?button:null},preventDefault(){}});
  const row=host.children.find(child=>child.tag==='article');
  assert.equal(row.children[1].textContent,'<img src=x onerror=alert(1)>');
  assert.equal(row.children[1].innerHTML,undefined);
  assert.equal(button.disabled,false);
});

test('history offers retry for 21 and 100 sources and keeps the recorded source list in the event',async()=>{
  const from=auth.indexOf('const _v2HistoryEntries=new Map();',auth.indexOf('async function renderHistory()'));
  const to=auth.indexOf('// ── Stats Screen',from);
  for(const count of [21,100,101]){
    let handler,emitted;
    const id='00000000-0000-0000-0000-000000000001';
    const make=tag=>({tag,children:[],style:{},contains(item){return this.children.some(child=>child===item||child.contains?.(item));},setAttribute(){},addEventListener(_name,fn){this.click=fn;},
      append(...items){for(const item of items){item.parent=this;this.children.push(item);}},
      remove(){if(this.parent)this.parent.children=this.parent.children.filter(item=>item!==this);}});
    const host={...make('host'),isConnected:true,dataset:{},getAttribute:()=>id,
      replaceChildren(){this.children=[];},querySelector:()=>null};
    const button={getAttribute:()=>id,parentElement:{querySelector:()=>host},disabled:false};
    const sources=Array.from({length:count},(_,i)=>({placementId:'place',entryId:'paper_'+i,bucket:'pastPaper',versionId:'version_'+i}));
    const ctx={window:{MoraPublishedContent:{maxSources:100},MoraPublishedContentTransport(){},
      MoraV2Responses:{mark:()=>({automatic:true,correct:false})},MoraV2HistoryReview:{open:async()=>({
        resolve:()=>({question:{id:'q_one',answer:{mode:'single'}},entry:{versionId:'version_0'}}),release(){}})}},
      document:{addEventListener:(_name,fn)=>{handler=fn;},createElement:make,dispatchEvent:e=>{emitted=e.detail;}},
      CustomEvent:class{constructor(_name,options){this.detail=options.detail;}},
      state:{screen:'history'},authGeneration:0,getUserId:()=>null,
      dbLoadV2AttemptReview:async()=>({session:{module_key:'synthetic',source_versions:sources},
        answers:[{position:1,response:{questionId:'q_one',contentVersionId:'version_0',mode:'single',value:'a'}}],total:1})};
    vm.createContext(ctx);vm.runInContext(auth.slice(from,to).replace("await import('/js/question_renderer.js')",'{}'),ctx);
    await handler({target:{closest:selector=>selector==='[data-v2-history-review]'?button:null},preventDefault(){}});
    const retry=host.children.find(e=>e.tag==='button'&&e.textContent==='Retry wrong questions on this page');
    assert.equal(!!retry,count<=100);
    if(retry){retry.click();assert.equal(emitted.sources,sources);assert.equal(emitted.answers.length,1);}
  }
});


test('earlier-page retry stays usable after pagination but cannot act after replacement, navigation or account change',async()=>{
 const from=auth.indexOf('const _v2HistoryEntries=new Map();',auth.indexOf('async function renderHistory()'));
 const to=auth.indexOf('// ── Stats Screen',from);let handler,owner='account_a',generation=1,failMore=true;
 const id='00000000-0000-0000-0000-000000000001',emitted=[],offsets=[];
 const make=tag=>({tag,children:[],style:{},dataset:{},attrs:{},
  setAttribute(k,v){this.attrs[k]=v;},getAttribute(k){return this.attrs[k];},
  addEventListener(_name,fn){this.click=fn;},
  contains(item){return this.children.some(child=>child===item||child.contains?.(item));},
  append(...items){for(const item of items){item.parent=this;this.children.push(item);}},
  replaceChildren(){this.children=[];},remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);},
  querySelector(selector){return this.children.find(x=>selector[0]==='.'?x.className===selector.slice(1):x.attrs?.[selector.slice(1,-1)]!==undefined)||null;}
 });
 const host=Object.assign(make('host'),{isConnected:true});host.setAttribute('data-v2-history-detail',id);
 const button=Object.assign(make('button'),{parentElement:{querySelector:()=>host}});button.setAttribute('data-v2-history-review',id);
 const sources=[{placementId:'place',entryId:'paper',bucket:'pastPaper',versionId:'version'}];
 const ctx={window:{MoraPublishedContent:{maxSources:100},MoraPublishedContentTransport(){},
  MoraV2Responses:{mark:()=>({automatic:true,correct:false})},
  MoraV2HistoryReview:{open:async()=>({resolve:()=>({question:{id:'q_one',answer:{mode:'single'}},entry:{versionId:'version'}}),release(){}})}},
  document:{addEventListener:(_name,fn)=>{handler=fn;},createElement:make,dispatchEvent:event=>emitted.push(event.detail)},
  CustomEvent:class{constructor(_name,options){this.detail=options.detail;}},state:{screen:'history'},getUserId:()=>owner,
  dbLoadV2AttemptReview:async(_id,offset)=>{offsets.push(offset);if(offset&&failMore)throw Error('Synthetic read failure');return {session:{module_key:'synthetic',source_versions:sources},
   answers:[{position:offset+1,response:{questionId:'q_'+offset,contentVersionId:'version',mode:'single',value:'a'}}],total:101};}};
 Object.defineProperty(ctx,'authGeneration',{get:()=>generation});vm.createContext(ctx);
 vm.runInContext(auth.slice(from,to).replace("await import('/js/question_renderer.js')",'{}'),ctx);
 const click=async(control,first=false)=>handler({target:{closest:selector=>selector===(first?'[data-v2-history-review]':'[data-v2-review-more]')?control:null},preventDefault(){}});
 const retries=()=>host.children.filter(x=>x.textContent==='Retry wrong questions on this page');
 await click(button,true);const firstRetry=retries()[0],more=host.querySelector('[data-v2-review-more]');more.closest=()=>host;
 await click(more);assert.equal(more.disabled,false);assert.equal(host.contains(firstRetry),true);
 assert.ok(host.children.some(x=>x.textContent==='Could not load saved responses. Try again.'));
 failMore=false;await click(more);assert.deepEqual(offsets,[0,100,100]);assert.equal(retries().length,2);
 assert.equal(host.children.some(x=>x.textContent==='Could not load saved responses. Try again.'),false);
 firstRetry.click();retries()[1].click();assert.equal(emitted.length,2);
 assert.equal(emitted[0].answers[0].response.questionId,'q_0');assert.equal(emitted[1].answers[0].response.questionId,'q_100');
 await click(button,true);firstRetry.click();assert.equal(emitted.length,2);
 const freshRetry=retries()[0];ctx.state.screen='home';freshRetry.click();assert.equal(emitted.length,2);
 ctx.state.screen='history';owner='account_b';generation++;freshRetry.click();assert.equal(emitted.length,2);
});
