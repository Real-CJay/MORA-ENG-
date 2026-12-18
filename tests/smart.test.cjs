const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{webcrypto,randomUUID}=require('node:crypto');
const source=fs.readFileSync(require('node:path').join(__dirname,'../js/app_smart.js'),'utf8');
function harness(){let owner=null,generation=1;const storage=new Map();const c={crypto:webcrypto,TextEncoder,setTimeout,clearTimeout,structuredClone,Event,
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}};vm.createContext(c);vm.runInContext(source,c);
 c.MoraSmart.configure({userId:()=>owner,generation:()=>generation,guestId:()=> 'synthetic',outbox:()=>({pending:async()=>[],enqueue:async()=>{},flush:async()=>{}}),client:{from(){throw Error('Unexpected cloud');}}});
 return {api:c.MoraSmart,c,storage,switch(){owner='B';generation++;}};
}
const op=(id,correct,date,versionId='v1')=>({operationId:id,type:'smart_attempt',occurredAt:date,payload:{moduleKey:'synthetic',answers:[{questionId:'q',versionId,correct}]}});
test('five wrong then correct retains difficulty; chronological replay and duplicate receipts agree',()=>{
 const {api}=harness();const events=Array.from({length:5},(_,i)=>op('id'+i,false,new Date(i*1000).toISOString()));
 events.push(op('correct',true,new Date(6000).toISOString()));
 const score=rows=>api.aggregate(rows,'synthetic').get(JSON.stringify(['v1','q']));
 assert.equal(score(events).difficulty,7);assert.equal(score([...events].reverse()).difficulty,7);
 assert.equal(score([...events,events[0]]).wrong,5);
 const again=op('again',true,new Date(7000).toISOString());assert.ok(Math.abs(score([...events,again]).difficulty-4.9)<1e-12);
 assert.equal(api.aggregate([...events,op('new',false,new Date(9000).toISOString(),'v2')],'synthetic').get(JSON.stringify(['v2','q'])).difficulty,2);
});
test('fingerprints preserve canonical option order and change with content',async()=>{
 const {api}=harness(),q={id:'q',opts:['A','B'],ans:1,body:'Synthetic'};
 await api.prepare([q]);const first=api.version(q);
 assert.equal(api.version({...q,opts:['B','A'],ans:0,optionOrder:[1,0]}),first);
 const changed={...q,body:'Changed synthetic'};await api.prepare([changed]);assert.notEqual(api.version(changed),first);
});
test('guest reload, dedupe, weighted selection, uniqueness and account isolation',async()=>{
 const h=harness(),{api}=h;await api.load('synthetic');const id=randomUUID(),answers=[{questionId:'q',versionId:'v1',correct:false}];
 await api.record('synthetic',answers,{operationId:id,userId:null,occurredAt:new Date(0).toISOString()});
 await api.record('synthetic',answers,{operationId:id,userId:null,occurredAt:new Date(0).toISOString()});assert.equal(api.guestOperations().length,1);
 await api.load('synthetic');const picked=api.select('synthetic',[{id:'q'},{id:'new'},{id:'q'}],{q:{completed:true,automatic:true,correct:false}},10,()=> 'v1',()=>.5);
 assert.deepEqual(Array.from(picked,q=>q.id),['new','q']);h.switch();assert.equal(api.snapshot('synthetic').status,'idle');
 await assert.rejects(api.record('synthetic',answers,{operationId:id,userId:null}),/another account/);
});
test('correct and manual baseline remain low priority; unknown progress blocks Smart',async()=>{
 const {api}=harness();assert.throws(()=>api.select('synthetic',[],{},1,()=> 'v1'),/unavailable/);await api.load('synthetic');
 const rows=api.select('synthetic',[{id:'manual'},{id:'correct'},{id:'new'}],{manual:{completed:true,automatic:false},correct:{completed:true,automatic:true,correct:true}},3,()=> 'v1',()=>.5);
 assert.equal(rows[0].id,'new');assert.equal(rows.length,3);
});


test('actual bundled Smart pool retains answered mistakes before unseen filtering',async()=>{
 const {api,c}=harness(),q={id:'q',opts:['A','B'],ans:1},fresh={id:'fresh',opts:['A','B'],ans:0};await api.prepare([q,fresh]);await api.load('synthetic');
 const app=fs.readFileSync(require('node:path').join(__dirname,'../quiz_app.js'),'utf8');
 Object.assign(c,{window:{MoraSmart:api},state:{mode:'smart',currentSubject:'synthetic',appMode:'pastpaper',topics:[1],results:[]},answerHistory:{q:{correct:false}},
 pastPool:()=>[q,fresh],getSelectedPastUnitPool:()=>[q,fresh],getUnansweredOrOriginalPool(){throw Error('Smart must not use Standard unseen filter');},
 applyWeakPracticePool:pool=>pool});
 for(const [from,to] of [['function applySmartPracticePool(', 'function getTargetQuizPool('],['function buildSmartPool(', 'function setQuestionCount(']]){
  vm.runInContext(app.slice(app.indexOf(from),app.indexOf(to,app.indexOf(from))),c);
 }
 assert.deepEqual(Array.from(c.getPracticeQuizPool().pool,q=>q.id).sort(),['fresh','q']);
 Object.assign(c,{subj:()=>({}),isSyntheticDevSubject:()=>false,isSyntheticDevQuestion:()=>false,
 getAnsweredQuestionIds:()=>['q','fresh'],clearBrowseState(){},resetQuizAttemptState(){},
 limitQuestionCount:pool=>pool,ensureActiveQuizHistoryEntry(){},startTimer(){},renderApp(){},
 _maybeNudgeShortcuts(){},setTimeout:()=>0});
 c.window.scrollTo=()=>{};
 vm.runInContext(app.slice(app.indexOf('function startQuiz(onlyWrong'),app.indexOf('function startTargetQuiz(')),c);
 c.startQuiz();assert.equal(c.state.screen,'quiz');assert.equal(c.state.questions.length,2);assert.equal(c.state.resumeOffset,0);

});
test('signed-in reads merge pending receipts removed during replay and reject old-account results',async()=>{
 const {api,c}=harness();let release,owner='A',generation=1,pending=[{...op('same',false,new Date(0).toISOString()),userId:'A'}];
 const query={select(){return this;},eq(){return this;},limit:()=>new Promise(r=>release=r)};
 api.configure({userId:()=>owner,generation:()=>generation,guestId:()=> 'synthetic',outbox:()=>({pending:async()=>pending}),client:{from:()=>query}});
 const first=api.load('synthetic');await new Promise(r=>setImmediate(r));pending=[];release({data:[]});await first;
 const ranked=api.select('synthetic',[{id:'q'},{id:'other'}],{},1,()=> 'v1',()=>.5);assert.equal(ranked[0].id,'other');
 const second=api.load('synthetic');await new Promise(r=>setImmediate(r));owner='B';generation++;release({data:[]});await second;assert.equal(api.snapshot('synthetic').status,'idle');
});


test('unsupported backend cannot import Smart operations or block ordinary saves',async()=>{
 const h=harness();await h.api.record('synthetic',[{questionId:'q',versionId:'v1',correct:false}],{operationId:randomUUID(),userId:null,occurredAt:new Date().toISOString()});
 let enqueue=0;
 h.api.configure({userId:()=> 'A',generation:()=>1,guestId:()=> 'synthetic',outbox:()=>({pending:async()=>[],enqueue:async()=>{enqueue++;}}),client:{from:()=>({select(){return this;},eq(){return this;},limit:async()=>({error:{code:'PGRST205'}})})}});
 assert.equal((await h.api.importOperations()).length,0);await h.api.load('synthetic');assert.equal(h.api.snapshot('synthetic').status,'error');
 await h.api.record('synthetic',[{questionId:'q',versionId:'v1',correct:false}],{userId:'A'});assert.equal(enqueue,0);assert.equal(h.api.guestOperations().length,1);
});


test('storage timeout blocks late queries and invalid counts are rejected',async()=>{
 const {api,c}=harness();let timeout,release,queries=0;
 c.setTimeout=fn=>{timeout=fn;return 1;};c.clearTimeout=()=>{};
 api.configure({userId:()=> 'A',generation:()=>1,guestId:()=> 'synthetic',outbox:()=>({pending:()=>new Promise(r=>release=r)}),client:{from(){queries++;throw Error('Late query');}}});
 const pending=api.load('synthetic');timeout();await pending;assert.equal(api.snapshot('synthetic').status,'error');release([]);await new Promise(r=>setImmediate(r));assert.equal(queries,0);
 assert.throws(()=>api.select('synthetic',[],{},NaN,()=> 'v1'),/count/);
});


test('a newly queued Smart completion prevents an earlier read from restoring stale priorities',async()=>{
 const {api}=harness();let release,hold=false;const pending=[];
 const query={select(){return this;},eq(){return this;},limit:()=>hold?new Promise(r=>release=r):Promise.resolve({data:[]})};
 api.configure({userId:()=> 'A',generation:()=>1,guestId:()=> 'synthetic',client:{from:()=>query},
 outbox:()=>({pending:async()=>pending.slice(),enqueue:async op=>pending.push(op),flush:async()=>false})});
 await api.load('synthetic');hold=true;const older=api.load('synthetic');await new Promise(r=>setImmediate(r));
 await api.record('synthetic',[{questionId:'q',versionId:'v1',correct:false}],{userId:'A',operationId:randomUUID(),occurredAt:new Date().toISOString()});
 release({data:[]});await older;assert.equal(api.snapshot('synthetic').status,'idle');
 hold=false;await api.load('synthetic');
 const progress={q:{completed:true,automatic:true,correct:true},other:{completed:true,automatic:true,correct:true}};
 assert.equal(api.select('synthetic',[{id:'other'},{id:'q'}],progress,1,()=> 'v1',()=>.5)[0].id,'q');
});
test('bundled completion snapshots its own answers before asynchronous save and records canonical history',async()=>{
 const {api,c}=harness();await api.load('synthetic');let release;
 const q={id:'q',opts:['A','B'],ans:1};
 c.window={MoraSmart:api};c.state={questions:[q],results:[{id:q.id,question:q,selected:0,correct:false}]};c.dbSaveSession=()=>new Promise(r=>release=r);
 const app=fs.readFileSync(require('node:path').join(__dirname,'../quiz_app.js'),'utf8');
 vm.runInContext(app.slice(app.indexOf('async function saveCompletedQuizSession('),app.indexOf('function canonicalAnswer(')),c);
 const saving=c.saveCompletedQuizSession('synthetic','pastpaper',0,1,5,0,{userId:null,smartOperationId:randomUUID(),occurredAt:new Date().toISOString()});
 c.state.results=[];release();await saving;assert.equal(api.guestOperations().length,1);
 const answer=api.guestOperations()[0].payload.answers[0];assert.equal(answer.correct,false);assert.equal(answer.versionId,api.version(q));
});


test('guest completion also supersedes a read that captured an older journal',async()=>{
 const {api}=harness();await api.load('synthetic');const older=api.load('synthetic');
 await api.record('synthetic',[{questionId:'q',versionId:'v1',correct:false}],{userId:null,operationId:randomUUID(),occurredAt:new Date().toISOString()});
 await older;assert.equal(api.snapshot('synthetic').status,'idle');await api.load('synthetic');
 const progress={q:{completed:true,automatic:true,correct:true},other:{completed:true,automatic:true,correct:true}};
 assert.equal(api.select('synthetic',[{id:'other'},{id:'q'}],progress,1,()=> 'v1',()=>.5)[0].id,'q');
});


test('completion invalidation is module-scoped and leaves another module read usable',async()=>{
 const {api}=harness();let release;const pending=[];
 api.configure({userId:()=> 'A',generation:()=>1,guestId:()=> 'synthetic',outbox:()=>({pending:async()=>pending.slice(),enqueue:async op=>pending.push(op),flush:async()=>false}),
 client:{from(){let moduleKey;return {select(){return this;},eq(k,v){if(k==='module_key')moduleKey=v;return this;},limit:()=>moduleKey==='second'?new Promise(r=>release=r):Promise.resolve({data:[]})};}}});
 await api.load('first');const other=api.load('second');await new Promise(r=>setImmediate(r));
 await api.record('first',[{questionId:'q',versionId:'v1',correct:false}],{userId:'A',operationId:randomUUID(),occurredAt:new Date().toISOString()});
 release({data:[]});await other;assert.equal(api.snapshot('second').status,'ready');assert.equal(api.snapshot('first').status,'idle');
});

for(const count of [999,1000,1001])test('Smart history reads all '+count+' records in order',async()=>{
  const {api}=harness(),ranges=[];
  const rows=Array.from({length:count},(_,i)=>({operation_id:'op'+i,module_key:'synthetic',
    answers:[{questionId:'q',versionId:'v',correct:true}],occurred_at:new Date(i*1000).toISOString()}));
  const query={select(){return this;},eq(){return this;},order(){return this;},
    async range(a,b){ranges.push(a);return {data:rows.slice(a,b+1)};}};
  api.configure({userId:()=> 'A',generation:()=>1,outbox:()=>({pending:async()=>[]}),client:{from:()=>query}});
  await api.load('synthetic');
  assert.equal(api.snapshot('synthetic').status,'ready');
  assert.deepEqual(ranges,count<1000?[0]:[0,1000]);
});
