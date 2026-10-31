// Synthetic student-path regression; no real question banks or hosted calls.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const app=fs.readFileSync(path.join(__dirname,'../quiz_app.js'),'utf8');
function section(start,end){
  const a=app.indexOf(start),b=app.indexOf(end,a+start.length);
  assert.ok(a>=0&&b>a,start);return app.slice(a,b);
}

test('remote V2 attempt does not wait for a nonexistent bundled subject bank',()=>{
  const ctx={screenNeedsSubjectData:screen=>['quiz','examQuiz','results','home'].includes(screen)};
  vm.createContext(ctx);
  vm.runInContext(section('function needsBundledSubjectData','function renderApp()'),ctx);
  assert.equal(ctx.needsBundledSubjectData('quiz',{}),false);
  assert.equal(ctx.needsBundledSubjectData('examQuiz',{}),false);
  assert.equal(ctx.needsBundledSubjectData('results',{}),false);
  assert.equal(ctx.needsBundledSubjectData('quiz',null),true);
  assert.equal(ctx.needsBundledSubjectData('home',{}),true);
});

test('published unit cards offer mixed selection without selecting full papers',()=>{
  const state={remoteCatalog:{status:'ready',selectedUnitIds:['unit_one','unit_two'],entries:[
    {id:'unit_one',bucket:'pastUnit',label:'Unit One'},
    {id:'unit_two',bucket:'pastUnit',label:'Unit Two'},
    {id:'paper_one',bucket:'pastPaper',label:'Paper One'}]}};
  const ctx={state,window:{},escapeHTML:value=>String(value)};
  vm.createContext(ctx);
  vm.runInContext(section('function remoteMenuPresentation(', 'function remoteMenuUnits()'),ctx);
  vm.runInContext(section('function renderRemoteCatalogCards()','function renderPastpaperHome()'),ctx);
  const html=ctx.renderRemoteCatalogCards();
  assert.equal((html.match(/data-remote-select=/g)||[]).length,2);
  assert.match(html,/Start selected units \(2\)/);
  assert.doesNotMatch(html,/data-remote-select="paper_one"/);
});

test('selected V2 paper loads binary objects, completes once and queues its frozen result',async()=>{
  const actions=[],renders=[],saves=[];
  const q={id:'synthetic_q1',answer:{mode:'single'},options:[{label:'A'},{label:'B'}]};
  const entry={versionId:'00000000-0000-0000-0000-000000000001',questions:[q],
    questionAssets:()=>[],image:async()=>'',stimuli:{},release(){}};
  let attempt;
  const state={screen:'home',appMode:'fullpaper',currentSubject:'synthetic',topics:['2024'],
    examSubmitted:false,questions:[],current:0,answered:false,score:0,results:[],showReview:false};
  const ctx={setTimeout,clearTimeout,AbortController,state,window:{
    MoraPublishedContent:{loadEntry:async(scope,transport)=>{
      assert.equal(scope.entryId,'paper_one');
      assert.deepEqual(await transport('head',scope),{versionId:entry.versionId});
      assert.deepEqual([...await transport('manifest',{...scope,versionId:entry.versionId})],[1,2]);
      assert.deepEqual([...await transport('pack',{...scope,versionId:entry.versionId,packId:'pack_one'})],[3]);
      assert.deepEqual([...await transport('asset',{...scope,versionId:entry.versionId,assetId:'image_one'})],[4]);
      return entry;
    }},
    MoraV2Attempt:{create:options=>{
      assert.equal(options.contentVersionId,entry.versionId);
      attempt={setAnswer:(id,value)=>saves.push(['answer',id,value]),
        complete:()=>{saves.push(['complete']);return {summary:{automaticCorrect:1}};},
        persist:async()=>{saves.push(['persist']);},getAnswer:()=>null};
      return attempt;
    }},dbSaveV2Answer(){},dbSaveV2Session(){}},
    subj:()=>({dynamic:true,pastPaper:[{year:'2024',entryId:'paper_one',placementId:'place_one'}]}),
    isRemoteModule:()=>false,
    getUserId:()=> 'student_one',SUPABASE_URL:'https://synthetic.invalid',
    fetch:async url=>{
      const u=new URL(url),action=u.searchParams.get('action');actions.push(u);
      return {ok:true,json:async()=>({versionId:entry.versionId}),
        arrayBuffer:async()=>new Uint8Array(action==='manifest'?[1,2]:action==='pack'?[3]:[4]).buffer};
    },URL,Uint8Array,document:{addEventListener(){},getElementById:()=>null,body:{classList:{add(){},remove(){}}}},
    renderApp:()=>renders.push(state.screen),resetQuizAttemptState:()=>{},stopTimer(){},startTimer(){},
    isActiveQuizScreen:()=>['quiz','examQuiz'].includes(state.screen),reportSaveFailure:err=>{throw err},
    alert:message=>{throw Error(message)},console,Date,Promise,
    authGeneration:0,_navigationEpoch:0};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  vm.runInContext(section('function finishQuizAttempt','async function submitExamPaper'),ctx);
  await ctx.startV2Quiz();
  assert.equal(state.screen,'examQuiz');
  assert.equal(actions.length,4);
  assert.equal(actions[2].searchParams.get('itemId'),'pack_one');
  assert.equal(actions[2].searchParams.has('packId'),false);
  assert.equal(actions[3].searchParams.get('itemId'),'image_one');
  assert.equal(actions[3].searchParams.has('assetId'),false);
  state.v2ResponseApi={getAnswer:()=> 'B'};
  state.v2RenderedQuestionId=q.id;
  ctx.finishQuizAttempt(true);
  ctx.finishQuizAttempt(true);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(state.screen,'results');
  assert.equal(state.score,1);
  assert.equal(state.v2SaveStatus,'queued');
  assert.equal(saves.filter(x=>x[0]==='complete').length,1);
  assert.equal(saves.filter(x=>x[0]==='persist').length,1);
  assert.ok(renders.includes('results'));
});

test('manual-only V2 result has no invented automatic percentage',()=>{
  const state={v2Attempt:{summary:()=>({automaticCorrect:0,automaticTotal:0,
    automaticPercent:null,manualTotal:1,manualCompleted:1,
    selfAssessedCorrect:1,selfAssessedPartial:0,selfAssessedIncorrect:0})},
    showReview:false,v2SaveStatus:'queued',questions:[{id:'synthetic_written'}]};
  const ctx={state,getGrade:()=>{throw Error('manual-only attempt must not be graded')}};
  vm.createContext(ctx);
  vm.runInContext(section('function renderV2Results()','function leaveV2Results()'),ctx);
  const html=ctx.renderV2Results();
  assert.match(html,/No automatic score/);
  assert.doesNotMatch(html,/0%/);
  assert.match(html,/1 \/ 1 completed/);
  assert.match(html,/Self-Assessed Results: 1 correct, 0 partial, 0 incorrect/);
});

test('hosted paper under a bundled module opens its selected version without replacing bundled data',async()=>{
  const selected={id:'hosted_paper',bucket:'pastPaper',placementId:'place_one',versionId:'v1'};
  const entry={versionId:'v1',questions:[{id:'q1'}],release(){}};
  const bundled={key:'shared',pastPaper:[{year:'2015',entryId:'bundled_paper'}]};
  const state={screen:'subjectHome',appMode:'fullpaper',currentSubject:'shared',topics:[2015],
    curriculumRoute:{placementId:'place_one'},remoteCatalog:{status:'ready',entries:[selected]}};
  const ctx={setTimeout,clearTimeout,AbortController,state,SUBJECTS:{shared:bundled},window:{
    MoraPublishedContent:{loadEntry:async scope=>{assert.equal(scope.entryId,'hosted_paper');return entry;}},
    MoraV2Attempt:{create:()=>({})},dbSaveV2Answer(){},dbSaveV2Session(){}},
    isRemoteModule:()=>false,subj:()=>bundled,getUserId:()=> 'student_one',
    authGeneration:0,_navigationEpoch:0,renderApp(){},resetQuizAttemptState(){},startTimer(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},alert:message=>{throw Error(message)},console,Date};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  await ctx.startV2Quiz(false,selected);
  assert.equal(state.screen,'examQuiz');
  assert.equal(ctx.SUBJECTS.shared,bundled);
  assert.deepEqual(state.topics,[2015]);
});

test('online catalog can open its earlier saved version without fetching the newer head',async()=>{
  const selected={id:'unit_one',bucket:'pastUnit',placementId:'place_one',
    versionId:'newer',savedVersionId:'older'};
  const entry={versionId:'older',questions:[{id:'old_q1'}],release(){}};
  const state={screen:'subjectHome',appMode:'pastpaper',currentSubject:'remote',topics:[],
    curriculumRoute:{placementId:'place_one'},remoteCatalog:{status:'ready',entries:[selected]}};
  let opened=0;
  const ctx={setTimeout,clearTimeout,AbortController,state,window:{MoraPublishedCache:{openCached:async scope=>{
      assert.equal(scope.entryId,'unit_one');opened++;return entry;}},
    MoraPublishedContent:{loadEntry:()=>{throw Error('unexpected network read');}},
    MoraV2Attempt:{create:()=>({})},dbSaveV2Answer(){},dbSaveV2Session(){}},
    isRemoteModule:()=>true,getUserId:()=> 'student_one',SUPABASE_URL:'https://synthetic.invalid',
    authGeneration:0,_navigationEpoch:0,renderApp(){},resetQuizAttemptState(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},
    alert:message=>{throw Error(message)},console,Date};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  await ctx.startV2Quiz(false,selected,true);
  assert.equal(opened,1);
  assert.equal(state.v2Entry.versionId,'older');
  assert.equal(state.screen,'quiz');
});

test('mixed published units retain first-selected ownership and every pinned source',async()=>{
  const first={id:'unit_two',bucket:'pastUnit',placementId:'place_one',versionId:'v2'};
  const second={id:'unit_one',bucket:'pastUnit',placementId:'place_one',versionId:'v1'};
  const shared={id:'shared'},unique={id:'unique'};
  const entries=[{scope:{placementId:'place_one',bucket:'pastUnit',entryId:'unit_two'},versionId:'v2'},
    {scope:{placementId:'place_one',bucket:'pastUnit',entryId:'unit_one'},versionId:'v1'}];
  const combined={versionId:'v2',entries,questions:[shared,unique],
    entryFor:q=>q.id==='shared'?entries[0]:entries[1],release(){}};
  const state={screen:'subjectHome',appMode:'pastpaper',currentSubject:'remote',topics:[],
    curriculumRoute:{placementId:'place_one'},remoteCatalog:{status:'ready',entries:[second,first]}};
  let received;
  const ctx={setTimeout,clearTimeout,AbortController,state,window:{MoraPublishedContent:{loadEntries:async scopes=>{
    assert.deepEqual(Array.from(scopes,s=>s.entryId),['unit_two','unit_one']);return combined;}},
    MoraV2Attempt:{create:options=>{received=options;return {};}},dbSaveV2Answer(){},dbSaveV2Session(){}},
    isRemoteModule:()=>true,getUserId:()=> 'student_one',SUPABASE_URL:'https://synthetic.invalid',
    authGeneration:0,_navigationEpoch:0,renderApp(){},resetQuizAttemptState(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},alert:message=>{throw Error(message)},console,Date};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  await ctx.startV2Quiz(false,[first,second]);
  assert.equal(state.screen,'quiz');
  assert.equal(received.contentVersionId,'v2');
  assert.deepEqual(JSON.parse(JSON.stringify(received.questionVersions)),{shared:'v2',unique:'v1'});
  assert.deepEqual(Array.from(received.sources,s=>s.entryId),['unit_two','unit_one']);
});
test('offline mixed practice opens only verified saved copies and never fetches a head',async()=>{
  const rows=['unit_one','unit_two'].map(id=>({id,bucket:'pastUnit',placementId:'place_one',
    versionId:id+'_version',savedVersionId:id+'_version'}));
  const state={screen:'subjectHome',appMode:'pastpaper',currentSubject:'remote',topics:[],
    curriculumRoute:{placementId:'place_one'},remoteCatalog:{status:'offline',entries:rows}};
  const opened=[];
  const ctx={setTimeout,clearTimeout,AbortController,state,window:{MoraPublishedCache:{openCached:async scope=>{
    opened.push(scope.entryId);return {versionId:scope.entryId+'_version',scope,
      questions:[{id:scope.entryId}],questionAssets:()=>[],release(){}};}},
    MoraPublishedContent:{loadEntries:()=>{throw Error('unexpected online read');},
      combineEntries:entries=>({versionId:entries[0].versionId,entries,
        questions:entries.flatMap(item=>item.questions),entryFor:q=>entries.find(item=>item.questions[0].id===q.id),release(){}})},
    MoraV2Attempt:{create:()=>({})},dbSaveV2Answer(){},dbSaveV2Session(){}},
    isRemoteModule:()=>true,getUserId:()=> 'student_one',SUPABASE_URL:'https://synthetic.invalid',
    authGeneration:0,_navigationEpoch:0,renderApp(){},resetQuizAttemptState(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},alert:message=>{throw Error(message)},console,Date};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  await ctx.startV2Quiz(false,rows);
  assert.deepEqual(opened,['unit_one','unit_two']);
  assert.equal(state.screen,'quiz');
});

test('retry wrong answers excludes ungraded written work',async()=>{
  const questions=[{id:'written'},{id:'auto_wrong'}];
  const pinned={moduleKey:'shared',placementId:'place_one',bucket:'pastUnit',entryId:'unit_one'};
  const state={screen:'results',appMode:'pastpaper',currentSubject:'shared',topics:[],
    curriculumRoute:{placementId:'place_one'},v2Scope:pinned,questions,
    v2Entry:{versionId:'v1',questions},v2Attempt:{complete:()=>({mode:'practice'}),feedback:id=>id==='written'
      ? {automatic:false,correct:null}:{automatic:true,correct:false}}};
  const ctx={setTimeout,clearTimeout,AbortController,state,SUBJECTS:{shared:{key:'shared'}},window:{MoraV2Attempt:{create:()=>({})},
    dbSaveV2Answer(){},dbSaveV2Session(){}},isRemoteModule:()=>false,subj:()=>({key:'shared'}),
    getUserId:()=> 'student_one',resetQuizAttemptState(){},renderApp(){},startTimer(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},alert:message=>{throw Error(message)},Date};
  vm.createContext(ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;','function renderV2Quiz'),ctx);
  await ctx.startV2Quiz(true);
  assert.deepEqual(Array.from(state.questions,q=>q.id),['auto_wrong']);
});
