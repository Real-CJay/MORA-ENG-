// Frozen v114 code reads exactly the same bytes as the current client.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {webcrypto,createHash}=require('node:crypto');
const {fixture}=require('./published-menu-fixture.cjs');
globalThis.crypto ||= webcrypto;
require('../js/app_published_content.js');require('../js/app_published_menu.js');
require('../js/app_v2_responses.js');require('../js/question_runtime.js');
const directory=path.join(__dirname,'fixtures/published-client-v114');
function oldClient(){
  const context={crypto:webcrypto,structuredClone,TextEncoder,TextDecoder,Uint8Array,URL,Blob};vm.createContext(context);
  const provenance=JSON.parse(fs.readFileSync(path.join(directory,'provenance.json'),'utf8'));
  for(const [name,expected] of Object.entries(provenance.files)){
    const code=fs.readFileSync(path.join(directory,name));
    assert.equal(createHash('sha256').update(code).digest('hex'),expected);
    vm.runInContext(code.toString('utf8'),context,{filename:name});
  }
  return context;
}

test('v114 opens manifest-topic content, uses primary topics, grades and saves its original version',async()=>{
  const f=fixture({multiUnits:true,tutorCategory:'reasoning',hints:['Start with the units.','Compare the values.']}),old=oldClient(),oldRows=[],newRows=[];
  for(const row of f.rows){
    const raw=JSON.parse(new TextDecoder().decode(row.packRaw));
    assert.ok(raw.questions.every(q=>!Object.hasOwn(q,'unitKeys')));
    const a=await old.MoraPublishedContent.loadVersion(row.scope,row.versionId,f.transport);
    const b=await globalThis.MoraPublishedContent.loadVersion(row.scope,row.versionId,f.transport);
    oldRows.push({...old.MoraPublishedMenu.summarize(a),bucket:row.scope.bucket,versionId:a.versionId});
    newRows.push({...globalThis.MoraPublishedMenu.summarize(b),bucket:row.scope.bucket,versionId:b.versionId});
    if(row.scope.entryId==='paper_2024'){
      assert.equal(a.questions[0].tutorCategory,undefined);
      assert.equal(b.manifest.questionTutorCategories[a.questions[0].id],'reasoning');
      assert.deepEqual(Array.from(b.manifest.questionHints[a.questions[0].id]),['Start with the units.','Compare the values.']);
      assert.equal(a.questions[0].hints,undefined);
      assert.equal(a.questions[0].unitKeys,undefined);
      assert.deepEqual(b.questions[0].unitKeys,[1,2]);
      const saved=[],attempt=old.MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:a.versionId,ownerId:null,
        questions:a.attemptQuestions(),mode:'practice',
        saveAnswer:async(_m,response,_assessment,meta)=>{saved.push(response);return meta.operationId;},
        saveSession:async(_m,_v,_mode,_summary,_time,meta)=>meta.operationId});
      for(const q of a.questions)attempt.setAnswer(q.id,'b');attempt.complete();await attempt.persist();
      assert.equal(saved.length,2);assert.ok(saved.every(answer=>answer.contentVersionId===a.versionId));
      assert.equal(attempt.feedback(a.questions[0].id).correct,true);
    }
    a.release();b.release();
  }
  assert.deepEqual(Array.from(old.MoraPublishedMenu.unitGroups(oldRows,f.authored),u=>u.questionCount),[2,1,0]);
  assert.deepEqual(globalThis.MoraPublishedMenu.unitGroups(newRows,f.authored).map(u=>u.questionCount),[2,2,0]);
});
