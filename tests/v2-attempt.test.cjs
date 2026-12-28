const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../js/question_runtime.js');
require('../js/app_v2_responses.js');
require('../js/app_v2_attempt.js');
const {create}=globalThis.MoraV2Attempt;
const questions=[
  {id:'one',body:[{type:'text',value:'Synthetic choice'}],answer:{mode:'single',value:'b'},options:[{label:'a'},{label:'b'}]},
  {id:'two',body:[{type:'text',value:'Synthetic writing'}],answer:{mode:'self_mark',value:null}}
];
function fixture(mode='exam'){
  let time=100000,serial=0;
  const saved=[];
  const attempt=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:'user_a',questions,mode,
    now:()=>time,operationId:()=>`op_${++serial}`,
    saveAnswer:async(...args)=>{saved.push(['answer',...args]);return args.at(-1).operationId;},
    saveSession:async(...args)=>{saved.push(['session',...args]);return args.at(-1).operationId;}});
  return {attempt,saved,advance:ms=>{time+=ms;}};
}
test('exam hides feedback, freezes answers at completion, and preserves paused elapsed time',()=>{
  const f=fixture(),a=f.attempt;
  a.setAnswer('one','b');a.setAnswer('two','A written explanation');
  assert.throws(()=>a.feedback('one'),/EXAM_FEEDBACK_LOCKED/);
  f.advance(5000);a.pause();f.advance(60000);
  assert.equal(a.elapsed(),5);assert.throws(()=>a.setAnswer('one','a'),/ATTEMPT_NOT_ACTIVE/);
  a.resume();f.advance(3000);
  const result=a.complete();
  assert.equal(result.timeTaken,8);
  assert.deepEqual(result.summary,{automaticCorrect:1,automaticTotal:1,automaticPercent:100,
    manualTotal:1,manualCompleted:1,selfAssessedCorrect:0,selfAssessedPartial:0,selfAssessedIncorrect:0});
  assert.equal(a.complete(),result);
  assert.equal(a.feedback('one').correct,true);
  assert.throws(()=>a.setAnswer('one','a'),/ATTEMPT_NOT_ACTIVE/);
  assert.equal(a.selfAssess('two','partial').selfAssessment,'partial');
  assert.equal(a.feedback('two').selfAssessment,'partial');
  assert.equal(a.summary().selfAssessedPartial,1);
  assert.equal(result.summary.selfAssessedPartial,0);
});
test('practice feedback is immediate; returned values cannot edit captured answers',()=>{
  const f=fixture('practice'),a=f.attempt;
  a.setAnswer('one','a');assert.equal(a.feedback('one').correct,false);
  a.setAnswer('one','b');assert.equal(a.feedback('one').correct,true);
  assert.equal(a.getAnswer('one'),'b');
  assert.throws(()=>a.setAnswer('unknown','b'),/UNKNOWN_QUESTION/);
  a.setAnswer('two','A synthetic explanation');
  assert.equal(a.selfAssess('two','correct').selfAssessment,'correct');
  assert.equal(a.complete().summary.selfAssessedCorrect,1);
});
test('flags stay within one attempt and through review without altering its saved result',async()=>{
  const {attempt,saved}=fixture();
  attempt.setAnswer('one','b');
  assert.equal(attempt.toggleFlag('one'),true);
  assert.equal(attempt.isFlagged('unknown'),false);
  assert.equal(attempt.toggleFlag('unknown'),false);
  attempt.pause();
  attempt.toggleFlag('one');
  assert.equal(attempt.isFlagged('one'),true);
  attempt.resume();
  const result=attempt.complete();
  assert.equal(result.assisted,false);
  assert.equal(result.summary.automaticCorrect,1);
  assert.equal(attempt.isFlagged('one'),true);
  assert.equal(attempt.toggleFlag('one'),false);
  assert.equal(attempt.isFlagged('one'),false);
  assert.equal(attempt.toggleFlag('two'),true);
  assert.equal(fixture().attempt.isFlagged('two'),false);
  await attempt.persist();
  assert.equal(saved.length,3);
  assert.doesNotMatch(JSON.stringify({result,saved}),/flag/i);
});
test('practice review keeps draft responses distinct from checked responses',async()=>{
  const {attempt,saved}=fixture('practice');
  attempt.setAnswer('one','a');
  attempt.toggleFlag('one');
  assert.equal(attempt.getAnswer('one'),'a');
  assert.equal(attempt.isChecked('one'),false);
  attempt.markChecked('one');
  assert.equal(attempt.isChecked('one'),true);
  assert.equal(fixture('practice').attempt.isChecked('one'),false);
  const result=attempt.complete();
  await attempt.persist();
  assert.doesNotMatch(JSON.stringify({result,saved}),/checked/i);
});
test('two progressive hints mark the whole attempt Assisted without changing its score',async()=>{
  const f=fixture('exam'),a=f.attempt;
  assert.equal(a.assisted(),false);
  assert.equal(a.hintLevel('one'),0);
  assert.throws(()=>a.revealHint('one',2),/HINT_ORDER_REQUIRED/);
  assert.equal(a.revealHint('one',1),1);
  assert.equal(a.revealHint('one',2),2);
  assert.equal(a.hintLevel('one'),2);
  assert.equal(a.assisted(),true);
  a.setAnswer('one','b');a.pause();
  assert.throws(()=>a.revealHint('two',1),/ATTEMPT_NOT_ACTIVE/);
  a.resume();
  const result=a.complete();
  assert.equal(result.assisted,true);
  assert.equal(result.summary.automaticCorrect,1);
  assert.throws(()=>a.revealHint('two',1),/ATTEMPT_NOT_ACTIVE/);
  await a.persist();
  const session=f.saved.find(call=>call[0]==='session');
  assert.equal(session.at(-1).assisted,true);
  assert.equal(session[4].automaticCorrect,1);
});
test('failed queueing retries the same receipt, without a duplicate session',async()=>{
  let time=0,serial=0,fail=true;
  const calls=[];
  const a=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:null,questions,now:()=>time,
    operationId:()=>`op_${++serial}`,
    saveAnswer:async(_module,response,_assessment,meta)=>{
      calls.push(['answer',response.questionId,meta.operationId]);
      if(response.questionId==='two'&&fail)throw Error('storage unavailable');
      return meta.operationId;
    },
    saveSession:async(_module,_version,_mode,_summary,_time,meta)=>{calls.push(['session',meta.operationId]);return meta.operationId;}});
  a.setAnswer('one','b');time=2500;a.complete();
  await assert.rejects(a.persist(),/storage unavailable/);
  assert.deepEqual(calls,[['answer','one','op_2'],['answer','two','op_3']]);
  fail=false;await a.persist();await a.persist();
  assert.deepEqual(calls,[['answer','one','op_2'],['answer','two','op_3'],
    ['answer','two','op_3'],['session','op_1']]);
});
test('self-assessment queues a new answer receipt after completion',async()=>{
  const f=fixture(),a=f.attempt;
  a.setAnswer('two','Work');a.complete();await a.persist();
  a.selfAssess('two','correct');await a.persist();
  assert.deepEqual(f.saved.map(call=>[call[0],call[2]?.questionId,call.at(-1).operationId]),[
    ['answer','one','op_2'],['answer','two','op_3'],['session',undefined,'op_1'],['answer','two','op_4']]);
  assert.ok(f.saved.every(call=>call.at(-1).userId==='user_a'));
  assert.deepEqual(f.saved.filter(call=>call[0]==='answer').map(call=>
    [call.at(-1).sessionId,call.at(-1).position]),[['op_1',1],['op_1',2],['op_1',2]]);
  assert.throws(()=>a.selfAssess('one','correct'),/INVALID_V2_RESPONSE/);
});
test('source versions are pinned before an attempt and sent with its session',async()=>{
  const sources=[{placementId:'place_one',bucket:'pastUnit',entryId:'unit_one',versionId:'version_one'}];
  let captured;
  const attempt=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:'user_a',
    questions:[questions[0]],sources,saveAnswer:async(_m,_r,_a,meta)=>meta.operationId,
    saveSession:async(_m,_v,_mode,_sum,_time,meta)=>{captured=meta.sources;return meta.operationId;}});
  sources[0].entryId='changed';
  attempt.setAnswer('one','b');attempt.complete();await attempt.persist();
  assert.equal(captured[0].entryId,'unit_one');
});
test('mixed-unit answers use their owning version while the session retains every source',async()=>{
  const sources=[{placementId:'place_one',bucket:'pastUnit',entryId:'unit_one',versionId:'version_one'},
    {placementId:'place_one',bucket:'pastUnit',entryId:'unit_two',versionId:'version_two'}];
  const versions={one:'version_one',two:'version_two'},saved=[];
  const attempt=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:'user_a',
    questions,sources,questionVersions:versions,
    saveAnswer:async(_module,response,_assessment,meta)=>{saved.push(response);return meta.operationId;},
    saveSession:async(_module,version,_mode,_summary,_time,meta)=>{
      assert.equal(version,'version_one');assert.equal(meta.sources.length,2);return meta.operationId;}});
  versions.two='changed';sources[1].versionId='changed';
  attempt.setAnswer('one','b');attempt.setAnswer('two','Work');
  assert.equal(attempt.feedback('one').correct,true);
  assert.deepEqual(attempt.complete().answers.map(answer=>answer.contentVersionId),['version_one','version_two']);
  await attempt.persist();
  assert.deepEqual(saved.map(answer=>answer.contentVersionId),['version_one','version_two']);
  assert.throws(()=>create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:null,
    questions,sources:[],questionVersions:{one:'version_one',two:'version_two'},
    saveAnswer:async()=>{},saveSession:async()=>{}}),/INVALID_V2_ATTEMPT/);
});
test('an unconfirmed queue result is retried with the same operation ID',async()=>{
  const calls=[];let confirm=false,serial=0;
  const a=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:'user_a',questions,
    operationId:()=>`op_${++serial}`,saveAnswer:async(_module,_response,_assessment,metadata)=>{
      calls.push(metadata);return confirm?metadata.operationId:undefined;
    },saveSession:async(_module,_version,_mode,_summary,_time,metadata)=>metadata.operationId});
  a.complete();await assert.rejects(a.persist(),/V2_SAVE_NOT_QUEUED/);
  confirm=true;await a.persist();
  assert.equal(calls[0].operationId,calls[1].operationId);
  assert.equal(calls[0].userId,'user_a');
});
test('duplicate question IDs and invalid response values are refused',()=>{
  assert.throws(()=>create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:null,questions:[questions[0],questions[0]],
    saveAnswer:async()=>{},saveSession:async()=>{}}),/INVALID_V2_ATTEMPT/);
  assert.throws(()=>create({moduleKey:'synthetic',contentVersionId:'version_one',questions,
    saveAnswer:async()=>{},saveSession:async()=>{}}),/INVALID_V2_ATTEMPT/);
  const a=fixture().attempt;
  assert.throws(()=>a.setAnswer('one','not-an-option'),/INVALID_V2_RESPONSE/);
});


test('Smart tracks automatic completed responses once and reuses its receipt after failed persistence',async()=>{
 let serial=0,fail=true;const calls=[];
 const a=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:null,questions,mode:'practice',operationId:()=> 'smart_'+(++serial),
 saveAnswer:async(...args)=>args.at(-1).operationId,saveSession:async(...args)=>args.at(-1).operationId,
 saveSmart:async(...args)=>{calls.push(args);if(fail)throw Error('Synthetic storage failure');}});
 a.setAnswer('one','a');a.setAnswer('two','Written synthetic');a.complete();await assert.rejects(a.persist(),/storage/);
 fail=false;await a.persist();await a.persist();assert.equal(calls.length,2);assert.equal(calls[0][2].operationId,calls[1][2].operationId);
 assert.deepEqual(calls[1][1],[{questionId:'one',versionId:'version_one',correct:false}]);
});

test('unchecked Practice drafts are graded and retained separately from blank answers',async()=>{
  const {attempt:a,saved}=fixture('practice');
  a.setAnswer('one','b');
  assert.equal(a.isChecked('one'),false);
  assert.equal(a.complete().summary.automaticCorrect,1);
  await a.persist();
  assert.deepEqual(saved.filter(row=>row[0]==='answer').map(row=>row[2].value),['b',null]);
  assert.equal(a.isChecked('one'),false);
});
test('AI assistance counts independently of the two written hint levels',async()=>{
  const {attempt:a,saved}=fixture('practice');
  assert.equal(a.assisted(),false);
  for(let step=1;step<=3;step++)a.revealAiHint('one',step);
  assert.equal(a.hintLevel('one'),0);
  assert.equal(a.assisted(),true);
  assert.equal(a.revealHint('two',1),1);
  assert.throws(()=>a.revealAiHint('two',4),/INVALID_HINT_LEVEL/);
  a.setAnswer('one','b');
  assert.equal(a.complete().summary.automaticCorrect,1);
  await a.persist();
  assert.equal(saved.find(row=>row[0]==='session').at(-1).assisted,true);
  assert.throws(()=>a.revealAiHint('one',1),/ATTEMPT_NOT_ACTIVE/);
});

test('a self-mark made during the first write is drained without a second session',async()=>{
  const marks=[],sessions=[];let release;
  const a=create({moduleKey:'synthetic',contentVersionId:'v1',ownerId:null,questions:[questions[1]],
    saveAnswer:async(_,response,mark,metadata)=>{
      marks.push(mark);
      if(marks.length===1)await new Promise(done=>release=done);
      return metadata.operationId;
    },saveSession:async(...args)=>{sessions.push(args);return args.at(-1).operationId;}});
  a.setAnswer('two','Synthetic work');a.complete();
  const writing=a.persist();
  a.selfAssess('two','partial');release();await writing;
  assert.deepEqual(marks,[null,'partial']);
  assert.equal(sessions.length,1);
});

test('signed-in offline attempt retries one complete batch, including the same server grading request',async()=>{
  let serial=0,notifications=0;
  const batches=[];
  const save=type=>async(...args)=>{
    const {batch,operationId,sessionId}=args.at(-1);
    if(type==='session')assert.equal(args[2],'fullpaper');
    if(type==='grade')assert.equal(args[1],'fullpaper');
    batch.operations.push({type,operationId,sessionId});
    batch.after.push(()=>notifications++);
    return operationId;
  };
  const attempt=create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:'user_a',
    questions,mode:'practice',fullPaper:true,operationId:()=>String(++serial),saveAnswer:save('answer'),saveSession:save('session'),
    saveRegrade:save('grade'),saveSmart:save('smart'),enqueueBatch:async ops=>{
      batches.push(ops);if(batches.length===1)throw Error('disk full');
    }});
  attempt.setAnswer('one','b');
  attempt.complete();
  await assert.rejects(attempt.persist(),/disk full/);
  assert.equal(notifications,0);
  await Promise.all([attempt.persist(),attempt.persist()]);
  await attempt.persist();
  assert.equal(batches.length,2);
  assert.deepEqual(batches[0],batches[1]);
  assert.deepEqual(batches[1].map(x=>x.type),['answer','answer','session','grade','smart']);
  assert.equal(batches[1][2].operationId,batches[1][3].sessionId);
  assert.equal(notifications,5);
});
