const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../js/app_v2_history_review.js');
const scope={module_key:'synthetic',source_versions:[
  {placementId:'sem_one',bucket:'pastUnit',entryId:'unit_one',versionId:'version_old'}]};
const response={questionId:'q_one',contentVersionId:'version_old',mode:'single',value:'a'};

test('history resolves only the question from its pinned published version',async()=>{
  let called=0,released=0;
  globalThis.MoraPublishedContent={loadVersion:async(input,version)=>{
    called++;assert.equal(input.placementId,'sem_one');assert.equal(version,'version_old');
    return {versionId:version,questions:[{id:'q_one',answer:{mode:'single'},body:[]}],release(){released++;}};
  }};
  const review=await globalThis.MoraV2HistoryReview.open(scope,async()=>{});
  assert.equal(called,1);
  assert.equal(review.resolve(response).question.id,'q_one');
  assert.equal(review.resolve({...response,contentVersionId:'version_new'}),null);
  assert.equal(review.resolve({...response,questionId:'q_other'}),null);
  assert.equal(review.resolve({...response,mode:'manual'}),null);
  review.release();assert.equal(released,1);
});

test('failed second source releases the earlier verified copy',async()=>{
  let released=0,called=0;
  globalThis.MoraPublishedContent={loadVersion:async()=>{
    if(++called===2)throw Error('ARCHIVED_SOURCE');
    return {versionId:'version_old',questions:[],release(){released++;}};
  }};
  await assert.rejects(globalThis.MoraV2HistoryReview.open({...scope,source_versions:[
    ...scope.source_versions,{placementId:'sem_two',bucket:'pastUnit',entryId:'unit_two',versionId:'version_two'}
  ]},async()=>{}),/ARCHIVED_SOURCE/);
  assert.equal(released,1);
});

test('missing source metadata never falls back to a current catalog entry',async()=>{
  globalThis.MoraPublishedContent={loadVersion:async()=>{throw Error('SHOULD_NOT_LOAD');}};
  await assert.rejects(globalThis.MoraV2HistoryReview.open({module_key:'synthetic'},async()=>{}),/HISTORY_SOURCE_UNAVAILABLE/);
});
