const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../js/question_runtime.js');
const {adaptBundled,grade}=globalThis.MoraQuestionRuntime;

test('bundled MCQ adaptation keeps canonical option identity after shuffling',()=>{
  const q={id:'synthetic_shuffle',text:'Choose two',opts:['2','1'],ans:0,optionOrder:[1,0]};
  const normalized=adaptBundled(q);
  assert.deepEqual(normalized.options.map(o=>[o.label,o.id]),[['A','1'],['B','0']]);
  assert.equal(normalized.answer.value,'1');
  assert.deepEqual(grade(q,'1'),{automatic:true,correct:true});
  assert.deepEqual(grade(q,'0'),{automatic:true,correct:false});
  assert.equal(q.ans,0);
  const withBlocks={...q,body:[{type:'text',value:'Existing body'}],context:'Context'};
  adaptBundled(withBlocks);
  assert.deepEqual(withBlocks.body,[{type:'text',value:'Existing body'}]);
});

test('V2 automatic modes use option IDs, exact sets, explicit tolerance and exact default',()=>{
  const q=(mode,value,extra={})=>({id:'synthetic',body:[{type:'text',value:'Synthetic'}],answer:{mode,value,...extra}});
  assert.equal(grade(q('single','b'),'b').correct,true);
  assert.equal(grade(q('multiple',['a','c']),['c','a']).correct,true);
  assert.equal(grade(q('multiple',['a','c']),['a','a','c']).correct,false);
  assert.equal(grade(q('numeric',2),'2.001').correct,false);
  assert.equal(grade(q('numeric',2,{tolerance:0}),'2.001').correct,false);
  assert.equal(grade(q('numeric',2,{tolerance:0.01,toleranceType:'absolute'}),'2.005').correct,true);
  assert.equal(grade(q('numeric',[-2,2],{matchMode:'all'}),['2','-2']).correct,true);
  assert.equal(grade(q('text','Printed output'),' printed OUTPUT ').correct,true);
  assert.equal(grade({...q('text','Result'),type:'code_output'},['result']).correct,false);
  assert.equal(grade({...q('text','Result'),type:'code_output'},[' Result ']).correct,true);
});

test('matching marks only a complete exact set of stable ID pairs',()=>{
  const q={id:'synthetic_pairs',body:[{type:'text',value:'Match'}],answer:{mode:'matching',value:[{leftId:'left_a',rightId:'right_2'},{leftId:'left_b',rightId:'right_1'}]}};
  assert.equal(grade(q,[{leftId:'left_b',rightId:'right_1'},{leftId:'left_a',rightId:'right_2'}]).correct,true);
  assert.equal(grade(q,[{leftId:'left_a',rightId:'right_2'}]).correct,false);
  assert.equal(grade(q,[{leftId:'left_a',rightId:'right_1'},{leftId:'left_b',rightId:'right_2'}]).correct,false);
  assert.equal(grade(q,[{leftId:'left_a',rightId:'right_2'},{leftId:'left_a',rightId:'right_2'}]).correct,false);
});

test('manual questions do not become automatic failures',()=>{
  const q={id:'synthetic_written',body:[{type:'text',value:'Explain'}],answer:{mode:'self_mark',value:null}};
  assert.deepEqual(grade(q,'student draft'),{automatic:false,correct:null});
});
