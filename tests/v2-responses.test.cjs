const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../js/question_runtime.js');
require('../js/app_v2_responses.js');
const {capture,mark,summarize}=globalThis.MoraV2Responses;
const question=(id,mode,value,extra={})=>({id,body:[{type:'text',value:'Synthetic'}],answer:{mode,value},...extra});
const version='synthetic_v1';
test('captures stable option identities and excludes correctness until marking',()=>{
  const single=question('single','single','b',{options:[{label:'a'},{label:'b'}]});
  const response=capture(single,'b',version);
  assert.deepEqual(response,{formatVersion:2,contentVersionId:version,questionId:'single',mode:'single',value:'b'});
  assert.equal(Object.hasOwn(response,'correct'),false);
  assert.equal(mark(single,response,version).correct,true);
  const multiple=question('multiple','multiple',['a','c'],{options:[{label:'a'},{label:'b'},{label:'c'}]});
  assert.deepEqual(capture(multiple,['c','a'],version).value,['a','c']);
  assert.equal(mark(multiple,capture(multiple,['a','b'],version),version).correct,false);
  assert.throws(()=>capture(multiple,['a','a'],version),/INVALID_V2_RESPONSE/);
  assert.throws(()=>capture(single,'unknown',version),/INVALID_V2_RESPONSE/);
});
test('exact numeric, text and matching responses remain typed and version-pinned',()=>{
  const numeric=question('numeric','numeric',4);
  assert.equal(mark(numeric,capture(numeric,['4.001'],version),version).correct,false);
  assert.equal(mark(numeric,capture(numeric,['4'],version),version).correct,true);
  const text=question('text','text','answer');
  assert.equal(mark(text,capture(text,[' ANSWER '],version),version).correct,true);
  const matching=question('matching','matching',[{leftId:'l1',rightId:'r2'},{leftId:'l2',rightId:'r1'}],
    {matching:{left:[{id:'l1'},{id:'l2'}],right:[{id:'r1'},{id:'r2'}]}});
  const pairs=capture(matching,[{leftId:'l2',rightId:'r1'},{leftId:'l1',rightId:'r2'}],version);
  assert.deepEqual(pairs.value.map(pair=>pair.leftId),['l1','l2']);
  assert.equal(mark(matching,pairs,version).correct,true);
  assert.throws(()=>capture(matching,[{leftId:'l1',rightId:'r1'},{leftId:'l2',rightId:'r1'}],version),/INVALID_V2_RESPONSE/);
  assert.throws(()=>mark(matching,pairs,'synthetic_v2'),/INVALID_V2_RESPONSE/);
});
test('manual work and self-assessment never enter automatic percentages',()=>{
  const written=question('written','self_mark',null);
  const done=mark(written,capture(written,'An explanation',version),version,'partial');
  const empty=mark(written,capture(written,'',version),version);
  const automatic=question('auto','single','a',{options:[{label:'a'},{label:'b'}]});
  const missed=mark(automatic,capture(automatic,null,version),version);
  assert.equal(missed.completed,false);
  assert.deepEqual(summarize([done,empty,missed]),{
    automaticCorrect:0,automaticTotal:1,automaticPercent:0,
    manualTotal:2,manualCompleted:1,selfAssessedCorrect:0,selfAssessedPartial:1,selfAssessedIncorrect:0
  });
  assert.equal(summarize([done]).automaticPercent,null);
  assert.throws(()=>mark(written,capture(written,'',version),version,'correct'),/INVALID_V2_RESPONSE/);
  assert.throws(()=>mark(automatic,capture(automatic,'a',version),version,'correct'),/INVALID_V2_RESPONSE/);
  const freeText=question('free_text','text','a');
  assert.throws(()=>capture(freeText,['😀'.repeat(5000)],version),/INVALID_V2_RESPONSE/);
});

test('both tolerance edges are inclusive, with strict zero and near-zero handling',()=>{
  const equal=globalThis.MoraQuestionRuntime.equalNumber;
  for(const type of ['relative','absolute']){
    for(const target of [1,-1]){
      for(const edge of [0.9,1.1])assert.equal(equal(Math.sign(target)*edge,target,{tolerance:0.1,toleranceType:type}),true);
      assert.equal(equal(Math.sign(target)*1.1000000000000003,target,{tolerance:0.1,toleranceType:type}),false);
    }
  }
  assert.equal(equal(1+Number.EPSILON,1,{tolerance:0}),false);
  assert.equal(equal(1.1e-30,1e-30,{tolerance:0.1}),true);
  assert.equal(equal(1.2e-30,1e-30,{tolerance:0.1}),false);
});
