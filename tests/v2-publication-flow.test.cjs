// Local synthetic paper only: upload -> validation -> explicit publication ->
// restricted delivery -> student attempt -> revision and rollback.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID,webcrypto}=require('node:crypto');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const {fixture,packageFiles,encode}=require('./content-upload-fixture.cjs');
test('reviewed deployment opts into V2 while the reusable handler defaults off',()=>{
  const edge=readFileSync(path.join(__dirname,'../supabase/functions/content-upload/index.js'),'utf8');
  const client=readFileSync(path.join(__dirname,'../js/app_content_upload.js'),'utf8');
  const shell=readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const worker=readFileSync(path.join(__dirname,'../service-worker.js'),'utf8');
  assert.match(edge,/allowV2Publication:\s*true/);
  assert.match(client,/const publicV2Enabled = true/);
  const assetVersion=shell.match(/app_content_upload\.js\?v=(\d+)/)?.[1];
  assert.ok(assetVersion);
  assert.ok(worker.includes(`PRECACHE_ASSET_VERSION = '${assetVersion}'`));
});
globalThis.crypto ||= webcrypto;
require('../js/content_schema.js');
require('../js/question_runtime.js');
require('../js/app_v2_responses.js');
require('../js/app_v2_attempt.js');
require('../js/app_published_content.js');
require('../js/app_published_menu.js');
const scope={moduleKey:'math',placementId:'sem1_math',entryId:'paper_math_2024',bucket:'pastPaper'};
const question=(n,answer='b',explanation='Synthetic explanation')=>({
  id:`safe_paper_Q${String(n).padStart(3,'0')}`,source:{order:n,qno:String(n)},
  type:'mcq',unit:1,year:'2024 Batch A',
  body:[{type:'text',value:`Synthetic question ${n}`}],
  options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],
  answer:{mode:'single',value:answer},explanation:[{type:'text',value:explanation}]
});
async function draft(f,{answer='b',explanation='Synthetic explanation',mutate=()=>{},
  destination=scope,unitKey=1,unitLabel='Synthetic unit one',extraUnits=[],idPrefix='safe_paper',imageSize=0,
  inlineUnits=false,mutateManifest=()=>{}}={}){
  await f.resetRate();
  const d=await f.manage(f.admin,'begin',{operationId:randomUUID(),...destination});
  const pack={schemaVersion:2,subject:'math',bucket:destination.bucket,stimuli:{},images:{},
    questions:[question(2,answer,explanation),question(1,answer,explanation)]};
  if(destination.bucket==='pastUnit')for(const q of pack.questions){
    q.id=q.id.replace('safe_paper',idPrefix);q.unit=unitKey;delete q.year;
  }
  mutate(pack);
  const questionUnits={};
  if(!inlineUnits)for(const q of pack.questions)if(Object.hasOwn(q,'unitKeys')){
    questionUnits[q.id]=q.unitKeys;delete q.unitKeys;
  }
  const imageBytes=imageSize?(await import('./image-fixtures.mjs')).png(imageSize,imageSize):null;
  const packBytes=encode(pack),packHash=await f.core.sha256(packBytes);
  const manifest={contentVersion:1,moduleKey:'math',versionId:d.draftId,...destination,
    units:[{id:unitKey,label:unitLabel},...extraUnits],
    papers:destination.bucket==='pastPaper'?[{year:'2024 Batch A',label:'Synthetic 2024 paper'}]:[],
    packs:[{packId:'sample',bucket:destination.bucket,bytes:packBytes.length,sha256:packHash,questionCount:pack.questions.length}],
    assets:imageBytes?[{assetId:'figure',sha256:await f.core.sha256(imageBytes),bytes:imageBytes.length,
      mime:'image/png',width:imageSize,height:imageSize}]:[],questionImages:{}};
  if(Object.keys(questionUnits).length)manifest.questionUnits=questionUnits;
  mutateManifest(manifest);
  await f.put(d,'manifest.json',encode(manifest),'manifest');
  await f.put(d,'sample.json',packBytes);
  if(imageBytes)await f.put(d,'figure.png',imageBytes,'image','image/png');
  const response=await f.call('validate',{draftId:d.draftId});
  assert.equal(response.status,200);
  return {draft:d,result:await response.json()};
}
async function publish(f,draftId,revision,operationId=randomUUID()){
  const response=await f.call('publish',{draftId,operationId,expectedRevision:revision});
  return {status:response.status,data:await response.json()};
}
async function delivery(f){
  const {createHandler,DeliveryError}=await import('../supabase/functions/content-delivery/core.mjs');
  const handler=createHandler({origins:['https://synthetic.test'],
    resolve:async(placementId,bucket,entryId,action,versionId,itemId)=>{
      try {return (await f.db.query('select public.content_delivery_resolve($1,$2,$3,$4,$5::uuid,$6) as result',
        [placementId,bucket,entryId,action,versionId||null,itemId||null])).rows[0].result;}
      catch(error){throw new DeliveryError(error.message,error.message.includes('NOT_FOUND')?404:403);}
    },
    storage:{read:async slot=>f.objects.get(slot.objectKey)}});
  async function transport(action,input){
    const url=new URL('https://synthetic.test/delivery');
    for(const [key,value] of Object.entries({action,placementId:input.placementId,bucket:input.bucket,
      entryId:input.entryId,versionId:input.versionId,itemId:input.packId||input.assetId}))
      if(value!==undefined)url.searchParams.set(key,value);
    const response=await handler(new Request(url,{headers:{Origin:'https://synthetic.test'}}));
    if(!response.ok)throw Error((await response.json()).error);
    return ['head','version','list'].includes(action)?response.json():new Uint8Array(await response.arrayBuffer());
  }
  return {handler,transport};
}

test('rollout default keeps an eligible V2 draft private at the server',async()=>{
  const f=await fixture({scoped:true});
  try{
    const candidate=await draft(f);
    assert.equal(candidate.result.diagnostics.publicationEligible,true);
    const result=await publish(f,candidate.draft.draftId,0);
    assert.equal(result.status,409);
    assert.equal(result.data.error,'V2_PUBLICATION_DISABLED');
    assert.equal((await f.scopeStatus(f.admin,scope)).revision,0);
    await assert.rejects(globalThis.MoraPublishedContent.loadEntry(scope,(await delivery(f)).transport),/DELIVERY_NOT_FOUND/);
  }finally{await f.db.close();}
});

test('owned draft listing is admin-only and recheck records safe reasons without a new draft',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const candidate=await draft(f,{mutate:pack=>{pack.questions[0].status='draft';}});
    const id=candidate.draft.draftId;
    assert.equal(candidate.result.diagnostics.publicationEligible,false);
    assert.deepEqual(candidate.result.diagnostics.publicationReasons,['QUESTION_NOT_PUBLISHED']);
    const listed=await f.call('listDrafts',{});
    assert.equal(listed.status,200);
    const owned=(await listed.json()).drafts;
    assert.equal(owned.length,1);
    assert.equal(owned[0].draftId,id);
    assert.deepEqual(owned[0].publicationReasons,['QUESTION_NOT_PUBLISHED']);
    assert.ok(!JSON.stringify(owned).includes('Synthetic question'));
    const denied=await f.call('listDrafts',{},f.student);
    assert.equal(denied.status,409);
    assert.equal((await denied.json()).error,'UPLOAD_ADMIN_REQUIRED');
    const unrelated=await f.call('listDrafts',{},f.other);
    assert.deepEqual((await unrelated.json()).drafts,[]);
    assert.equal((await f.call('listDrafts',{draftId:id})).status,400);
    const again=await f.call('validate',{draftId:id});
    assert.equal(again.status,200);
    assert.deepEqual((await again.json()).diagnostics.publicationReasons,['QUESTION_NOT_PUBLISHED']);
    assert.equal((await f.db.query('select count(*)::int as count from mora_private.content_drafts')).rows[0].count,1);
    assert.equal((await f.scopeStatus(f.admin,scope)).revision,0);
  }finally{await f.db.close();}
});

test('one text-choice V2 paper validates, publishes, runs, revises and rolls back locally',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try {
    const {transport}=await delivery(f);
    const first=await draft(f);
    assert.equal(first.result.state,'validated');
    assert.equal(first.result.diagnostics.publicationEligible,true);
    assert.equal(first.result.diagnostics.publicationCapability,'v2-text-mcq-v1');
    await assert.rejects(globalThis.MoraPublishedContent.loadEntry(scope,transport),/DELIVERY_NOT_FOUND/);
    const op=randomUUID(),release=await publish(f,first.draft.draftId,0,op);
    assert.equal(release.status,200,JSON.stringify(release.data));
    assert.equal((await publish(f,first.draft.draftId,0,op)).data.revision,1);
    const entry=await globalThis.MoraPublishedContent.loadEntry(scope,transport);
    assert.deepEqual(entry.questions.map(q=>q.id),['safe_paper_Q001','safe_paper_Q002']);
    const saved=[];
    const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:entry.versionId,
      ownerId:null,questions:entry.attemptQuestions(),mode:'exam',
      saveAnswer:async(_module,response,_assessment,meta)=>{saved.push(response.questionId);return meta.operationId;},
      saveSession:async(_module,version,_mode,summary,_time,meta)=>{
        assert.equal(version,entry.versionId);assert.equal(summary.automaticCorrect,2);
        return meta.operationId;
      }});
    for(const q of entry.questions)attempt.setAnswer(q.id,'b');
    assert.throws(()=>attempt.feedback(entry.questions[0].id),/EXAM_FEEDBACK_LOCKED/);
    assert.equal(attempt.complete().summary.automaticCorrect,2);
    await attempt.persist();assert.equal(saved.length,2);
    const second=await draft(f,{explanation:'Revised synthetic explanation'});
    assert.equal(second.result.diagnostics.publicationEligible,true);
    assert.equal((await publish(f,second.draft.draftId,1)).status,200);
    assert.equal((await globalThis.MoraPublishedContent.loadEntry(scope,transport)).versionId,second.draft.draftId);
    assert.equal((await publish(f,first.draft.draftId,2)).status,200);
    assert.equal((await globalThis.MoraPublishedContent.loadEntry(scope,transport)).versionId,first.draft.draftId);
    assert.equal((await globalThis.MoraPublishedContent.loadVersion(scope,second.draft.draftId,transport)).versionId,second.draft.draftId);
    entry.release();
  } finally {await f.db.close();}
});

test('multi-unit papers preserve canonical IDs and versions, require published secondary units and save once',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  const secondary=[{id:2,label:'Synthetic draft unit'}];
  try{
    const first=await draft(f,{extraUnits:secondary,mutate:p=>{p.questions[1].unitKeys=[1,2];}});
    assert.equal(first.result.state,'validated');assert.equal(first.result.diagnostics.publicationEligible,true);
    assert.equal((await publish(f,first.draft.draftId,0)).data.error,'UPLOAD_DESTINATION_UNAVAILABLE');
    await f.db.exec("update public.curriculum_units set status='published' where id='unit_math_draft'");
    assert.equal((await publish(f,first.draft.draftId,0)).status,200);
    const {transport}=await delivery(f),entry=await globalThis.MoraPublishedContent.loadEntry(scope,transport);
    const secondaryView=globalThis.MoraPublishedMenu.selectUnits(entry,[2]);
    assert.deepEqual(secondaryView.questions.map(q=>q.id),['safe_paper_Q001']);
    const both=globalThis.MoraPublishedMenu.selectUnits(entry,[1,2]);
    assert.equal(both.questions.length,2);assert.equal(new Set(both.questions.map(q=>q.id)).size,2);
    const saved=[];
    const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:entry.versionId,ownerId:null,
      questions:both.attemptQuestions(),mode:'practice',saveAnswer:async(_m,response,_s,meta)=>{saved.push(response);return meta.operationId;},
      saveSession:async(_m,_v,_mode,_summary,_time,meta)=>meta.operationId});
    for(const q of both.questions)attempt.setAnswer(q.id,'b');attempt.complete();await attempt.persist();
    assert.equal(saved.length,2);assert.equal(saved.filter(r=>r.questionId==='safe_paper_Q001').length,1);
    assert.ok(saved.every(r=>r.contentVersionId===entry.versionId));
    const revised=await draft(f,{extraUnits:secondary,mutate:p=>{p.questions[1].unitKeys=[1];}});
    assert.equal((await publish(f,revised.draft.draftId,1)).status,200);
    const current=await globalThis.MoraPublishedContent.loadEntry(scope,transport);
    assert.throws(()=>globalThis.MoraPublishedMenu.selectUnits(current,[2]),/EMPTY_UNIT_SELECTION/);
    const old=await globalThis.MoraPublishedContent.loadVersion(scope,entry.versionId,transport);
    assert.equal(globalThis.MoraPublishedMenu.selectUnits(old,[2]).questions.length,1);
    assert.equal((await f.db.query("select count(*)::int as n from mora_private.content_published_question_ids where module_key='math'")).rows[0].n,2);
    current.release();old.release();entry.release();
  }finally{await f.db.close();}
});

test('unit membership cannot refer outside the manifest or bypass the primary upload destination',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const undeclared=await draft(f,{mutate:p=>{p.questions[0].unitKeys=[1,2];}});
    assert.equal(undeclared.result.state,'invalid');
    assert.deepEqual(undeclared.result.diagnostics.errors,['INVALID_QUESTION_METADATA']);
    const unrelated=await draft(f,{extraUnits:[{id:99,label:'Not registered'}],mutate:p=>{p.questions[0].unitKeys=[1,99];}});
    assert.equal(unrelated.result.state,'invalid');assert.deepEqual(unrelated.result.diagnostics.errors,['INVALID_UNIT']);
    const wrong=await draft(f,{destination:{...scope,bucket:'pastUnit',entryId:'unit_math_one'},
      extraUnits:[{id:2,label:'Synthetic draft unit'}],mutate:p=>{p.questions[0].unit=2;p.questions[0].unitKeys=[1,2];}});
    assert.equal(wrong.result.state,'invalid');assert.deepEqual(wrong.result.diagnostics.errors,['UPLOAD_DESTINATION_MISMATCH']);
    const correct=await draft(f,{destination:{...scope,bucket:'pastUnit',entryId:'unit_math_one'},
      extraUnits:[{id:2,label:'Synthetic draft unit'}],mutate:p=>{p.questions[0].unitKeys=[1,2];}});
    assert.equal(correct.result.state,'validated');assert.equal(correct.result.diagnostics.publicationEligible,true);
    assert.equal((await publish(f,correct.draft.draftId,0)).data.error,'UPLOAD_DESTINATION_UNAVAILABLE');
    await f.db.exec("update public.curriculum_units set status='published' where id='unit_math_draft'");
    assert.equal((await publish(f,correct.draft.draftId,0)).status,200);
  }finally{await f.db.close();}
});

test('inline memberships stay private; invalid manifest bindings cannot validate or publish',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const inline=await draft(f,{inlineUnits:true,mutate:p=>{p.questions[0].unitKeys=[1];}});
    assert.equal(inline.result.state,'validated');
    assert.equal(inline.result.diagnostics.publicationEligible,false);
    assert.deepEqual(inline.result.diagnostics.publicationReasons,['INLINE_UNIT_KEYS']);
    assert.notEqual((await publish(f,inline.draft.draftId,0)).status,200);
    for(const metadata of [{unknown:[1]},{safe_paper_Q001:[2]},{safe_paper_Q001:[1,1]},null,[]]){
      const invalid=await draft(f,{mutateManifest:m=>{m.questionUnits=metadata;}});
      assert.equal(invalid.result.state,'invalid');assert.notEqual((await publish(f,invalid.draft.draftId,0)).status,200);
    }
    const ambiguous=await draft(f,{inlineUnits:true,mutate:p=>{p.questions[0].unitKeys=[1];},
      mutateManifest:m=>{m.questionUnits={safe_paper_Q002:[1]};}});
    assert.equal(ambiguous.result.state,'invalid');
    assert.deepEqual(ambiguous.result.diagnostics.errors,['INVALID_QUESTION_UNITS']);
  }finally{await f.db.close();}
});

test('two text-choice V2 units publish separately and run as one pinned mixed practice',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    await f.db.exec("insert into public.curriculum_units(id,placement_id,unit_key,label,status) values('unit_math_three','sem1_math',3,'Synthetic unit three','published')");
    const firstScope={...scope,bucket:'pastUnit',entryId:'unit_math_one'};
    const secondScope={...scope,bucket:'pastUnit',entryId:'unit_math_three'};
    const first=await draft(f,{destination:firstScope,idPrefix:'safe_unit_one'});
    const second=await draft(f,{destination:secondScope,unitKey:3,
      unitLabel:'Synthetic unit three',idPrefix:'safe_unit_three'});
    for(const item of [first,second]){
      assert.equal(item.result.state,'validated');
      assert.equal(item.result.diagnostics.publicationEligible,true);
      assert.equal(item.result.diagnostics.publicationCapability,'v2-text-mcq-v1');
    }
    const {transport}=await delivery(f);
    await assert.rejects(globalThis.MoraPublishedContent.loadEntry(firstScope,transport),/DELIVERY_NOT_FOUND/);
    const denied=await f.call('publish',{draftId:first.draft.draftId,
      operationId:randomUUID(),expectedRevision:0},f.student);
    assert.equal(denied.status,409);
    assert.equal((await denied.json()).error,'UPLOAD_ADMIN_REQUIRED');
    assert.equal((await publish(f,first.draft.draftId,0)).status,200);
    await assert.rejects(globalThis.MoraPublishedContent.loadEntry(secondScope,transport),/DELIVERY_NOT_FOUND/);
    assert.equal((await publish(f,second.draft.draftId,0)).status,200);
    const combined=await globalThis.MoraPublishedContent.loadEntries([firstScope,secondScope],transport);
    try{
      assert.deepEqual(combined.questions.map(q=>q.id),[
        'safe_unit_one_Q001','safe_unit_one_Q002','safe_unit_three_Q001','safe_unit_three_Q002']);
      const sources=combined.entries.map(entry=>({placementId:entry.scope.placementId,
        bucket:entry.scope.bucket,entryId:entry.scope.entryId,versionId:entry.versionId}));
      const questionVersions=Object.fromEntries(combined.questions.map(q=>[q.id,combined.entryFor(q).versionId]));
      const answers=[];
      const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:combined.versionId,
        sources,questionVersions,ownerId:null,questions:combined.attemptQuestions(),
        saveAnswer:async(_module,response,_assessment,meta)=>{answers.push(response);return meta.operationId;},
        saveSession:async(_module,version,_mode,summary,_time,meta)=>{
          assert.equal(version,first.draft.draftId);assert.equal(meta.sources.length,2);
          assert.equal(summary.automaticCorrect,4);return meta.operationId;}});
      for(const q of combined.questions)attempt.setAnswer(q.id,'b');
      assert.equal(attempt.complete().summary.automaticCorrect,4);
      await attempt.persist();
      assert.deepEqual(answers.map(item=>item.contentVersionId),[
        first.draft.draftId,first.draft.draftId,second.draft.draftId,second.draft.draftId]);
    }finally{combined.release();}
  }finally{await f.db.close();}
});

test('code-display single-choice papers and units publish with pinned scoring',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const withCode=pack=>{
      if(pack.bucket==='pastPaper')pack.questions[0].type='code_output';
      pack.questions[0].body=[{type:'code',language:'python',value:'print(1 + 1)'},
        {type:'text',value:'What does this print?'}];
    };
    const unitScope={...scope,bucket:'pastUnit',entryId:'unit_math_one'};
    const {transport}=await delivery(f);
    for(const [destination,idPrefix] of [[scope,'safe_paper'],[unitScope,'safe_code_unit']]){
      const candidate=await draft(f,{destination,idPrefix,mutate:withCode});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,true);
      assert.equal(candidate.result.diagnostics.publicationCapability,'v2-code-mcq-v1');
      const saved=(await f.db.query('select validation_token,manifest_hash from mora_private.content_drafts where id=$1',
        [candidate.draft.draftId])).rows[0];
      await assert.rejects(f.finish(f.admin,candidate.draft.draftId,saved.validation_token,
        'validated',saved.manifest_hash,{...candidate.result.diagnostics,publicationCapability:'v2-unknown'}),
      /UPLOAD_INVALID_INPUT/);
      assert.equal((await publish(f,candidate.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        assert.equal(entry.questions[1].type,destination.bucket==='pastPaper'?'code_output':'mcq');
        assert.equal(entry.questions[1].body[0].value,'print(1 + 1)');
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',
          contentVersionId:entry.versionId,ownerId:null,questions:entry.attemptQuestions(),
          saveAnswer:async()=>{},saveSession:async()=>{}});
        for(const q of entry.questions)attempt.setAnswer(q.id,'b');
        assert.equal(attempt.complete().summary.automaticCorrect,2);
      }finally{entry.release();}
    }
  }finally{await f.db.close();}
});

test('image-choice papers and units publish verified assets and pin scored figures',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true,
    validateImage:async bytes=>{
      const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
      return {width:view.getUint32(16),height:view.getUint32(20)};
    }});
  try{
    const withFigure=pack=>{
      pack.images.figure={src:'figure.png',alt:'Synthetic square'};
      pack.questions[0].type='image_based';
      pack.questions[0].body.push({type:'image',assetId:'figure'});
    };
    const unitScope={...scope,bucket:'pastUnit',entryId:'unit_math_one'};
    const {transport}=await delivery(f);
    for(const [destination,idPrefix] of [[scope,'safe_paper'],[unitScope,'safe_image_unit']]){
      const candidate=await draft(f,{destination,idPrefix,imageSize:2,mutate:withFigure});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,true);
      assert.equal(candidate.result.diagnostics.publicationCapability,'v2-image-mcq-v1');
      assert.equal((await publish(f,candidate.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        const imageQuestion=entry.questions[1];
        assert.deepEqual(entry.questionAssets(imageQuestion),['figure']);
        assert.match(await entry.image('figure'),/^blob:/);
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',
          contentVersionId:entry.versionId,ownerId:null,questions:entry.attemptQuestions(),
          saveAnswer:async()=>{},saveSession:async()=>{}});
        for(const q of entry.questions)attempt.setAnswer(q.id,'b');
        assert.equal(attempt.complete().summary.automaticCorrect,2);
      }finally{entry.release();}
      const changed=await draft(f,{destination,idPrefix,imageSize:3,mutate:withFigure});
      assert.equal(changed.result.diagnostics.publicationEligible,true);
      const rejected=await publish(f,changed.draft.draftId,1);
      assert.equal(rejected.data.error,'UPLOAD_QUESTION_ID_CONFLICT');
      assert.equal((await f.scopeStatus(f.admin,destination)).revision,1);
    }
  }finally{await f.db.close();}
});

test('undeclared and unused images fail; standalone question images are rendered and scoped',async()=>{
  const f=await fixture({scoped:true,validateImage:async()=>({width:2,height:2})});
  try{
    const unused=await draft(f,{imageSize:2});
    assert.equal(unused.result.state,'validated');
    assert.equal(unused.result.diagnostics.publicationEligible,false);
    const standalone=await draft(f,{imageSize:2,mutate:p=>{
      p.images.figure={src:'figure.png'};p.questions[0].images=['figure'];
    }});
    assert.equal(standalone.result.state,'validated');
    assert.equal(standalone.result.diagnostics.publicationCapability,'v2-expanded-v1');
    assert.equal((await publish(f,standalone.draft.draftId,0)).data.error,'V2_PUBLICATION_DISABLED');
    const imageTypeWithoutFigure=await draft(f,{mutate:p=>{p.questions[0].type='image_based';}});
    assert.equal(imageTypeWithoutFigure.result.state,'validated');
    assert.equal(imageTypeWithoutFigure.result.diagnostics.publicationEligible,false);
    const missing=await draft(f,{mutate:p=>{
      p.images.figure={src:'figure.png'};p.questions[0].body.push({type:'image',assetId:'figure'});
    }});
    assert.equal(missing.result.state,'invalid');
  }finally{await f.db.close();}
});

test('shared image/code stimulus publishes once and pins both question identities',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true,validateImage:async bytes=>{
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    return {width:view.getUint32(16),height:view.getUint32(20)};
  }});
  try{
    const withStimulus=pack=>{
      pack.images.figure={src:'figure.png',alt:'Synthetic shared figure'};
      pack.stimuli.shared={title:'Shared synthetic prompt',
        body:[{type:'text',value:'Use this prompt for both questions.'},
          {type:'code',language:'python',value:'print(2)'}],images:['figure']};
      for(const q of pack.questions)q.stimulusId='shared';
      pack.questions[0].type='image_based';
      pack.questions[1].type='code_output';
    };
    const {transport}=await delivery(f);
    const candidate=await draft(f,{imageSize:2,mutate:withStimulus});
    assert.equal(candidate.result.state,'validated');
    assert.equal(candidate.result.diagnostics.publicationEligible,true);
    assert.equal(candidate.result.diagnostics.publicationCapability,'v2-stimulus-mcq-v1');
    assert.equal((await publish(f,candidate.draft.draftId,0)).status,200);
    const entry=await globalThis.MoraPublishedContent.loadEntry(scope,transport);
    try{
      assert.deepEqual(entry.questions.map(q=>q.id),['safe_paper_Q001','safe_paper_Q002']);
      assert.equal(entry.stimuli.shared.title,'Shared synthetic prompt');
      for(const q of entry.questions)assert.deepEqual(entry.questionAssets(q),['figure']);
      assert.match(await entry.image('figure'),/^blob:/);
      const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',
        contentVersionId:entry.versionId,ownerId:null,questions:entry.attemptQuestions(),
        saveAnswer:async()=>{},saveSession:async()=>{}});
      for(const q of entry.questions)attempt.setAnswer(q.id,'b');
      assert.equal(attempt.complete().summary.automaticCorrect,2);
    }finally{entry.release();}
    const changed=await draft(f,{imageSize:2,mutate:p=>{
      withStimulus(p);p.stimuli.shared.body[0].value='Changed shared prompt';
    }});
    assert.equal(changed.result.diagnostics.publicationEligible,true);
    assert.equal((await publish(f,changed.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
    const changedFigure=await draft(f,{imageSize:3,mutate:withStimulus});
    assert.equal(changedFigure.result.diagnostics.publicationEligible,true);
    assert.equal((await publish(f,changedFigure.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
    assert.equal((await f.scopeStatus(f.admin,scope)).revision,1);
  }finally{await f.db.close();}
});

test('orphan shared stimuli stay private preview-only',async()=>{
  const f=await fixture({scoped:true});
  try{
    const candidate=await draft(f,{mutate:p=>{
      p.stimuli.orphan={body:[{type:'text',value:'Unused context'}]};
    }});
    assert.equal(candidate.result.state,'validated');
    assert.equal(candidate.result.diagnostics.publicationEligible,false);
    assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'PUBLICATION_PREVIEW_ONLY');
  }finally{await f.db.close();}
});

test('math and table single-choice blocks publish across paper and unit contexts',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true,validateImage:async bytes=>{
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    return {width:view.getUint32(16),height:view.getUint32(20)};
  }});
  try{
    const unitScope={...scope,bucket:'pastUnit',entryId:'unit_math_one'};
    const {transport}=await delivery(f);
    const rich=(pack,shared=false)=>{
      pack.questions[0].body.push({type:'math',latex:'x^2=4',display:true});
      pack.questions[0].options[1].body.push({type:'table',header:true,
        rows:[['Symbol','Value'],['x','2']]});
      pack.questions[1].explanation=[{type:'math',latex:'2^2=4'}];
      if(shared){
        pack.images.figure={src:'figure.png',alt:'Synthetic diagram'};
        pack.stimuli.shared={body:[{type:'math',latex:'x=2'},
          {type:'table',rows:[['Input','Output'],['2','4']],header:true}],images:['figure']};
        for(const q of pack.questions)q.stimulusId='shared';
      }
    };
    for(const [destination,idPrefix,shared] of [
      [scope,'safe_paper',false],[unitScope,'safe_rich_unit',true]]){
      const mutate=pack=>rich(pack,shared);
      const candidate=await draft(f,{destination,idPrefix,imageSize:shared?2:0,mutate});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,true);
      assert.equal(candidate.result.diagnostics.publicationCapability,'v2-math-table-mcq-v1');
      assert.equal((await publish(f,candidate.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        assert.equal(entry.questions[1].body.at(-1).latex,'x^2=4');
        assert.equal(entry.questions[1].options[1].body.at(-1).rows[1][1],'2');
        if(shared)assert.deepEqual(entry.questionAssets(entry.questions[0]),['figure']);
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',
          contentVersionId:entry.versionId,ownerId:null,questions:entry.attemptQuestions(),
          saveAnswer:async()=>{},saveSession:async()=>{}});
        for(const q of entry.questions)attempt.setAnswer(q.id,'b');
        assert.equal(attempt.complete().summary.automaticCorrect,2);
      }finally{entry.release();}
      const changed=await draft(f,{destination,idPrefix,imageSize:shared?2:0,
        mutate:pack=>{rich(pack,shared);pack.questions[0].options[1].body.at(-1).rows[1][1]='3';}});
      assert.equal(changed.result.diagnostics.publicationEligible,true);
      assert.equal((await publish(f,changed.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
      assert.equal((await f.scopeStatus(f.admin,destination)).revision,1);
    }
  }finally{await f.db.close();}
});

test('malformed math/table content cannot pass private validation',async()=>{
  const f=await fixture({scoped:true});
  try{
    for(const block of [{type:'math',latex:''},{type:'table',rows:[[]]}]){
      const candidate=await draft(f,{mutate:p=>{p.questions[0].body=[block];}});
      assert.equal(candidate.result.state,'invalid');
      assert.equal((await f.scopeStatus(f.admin,scope)).revision,0);
    }
  }finally{await f.db.close();}
});

test('text-only multi-select publishes for papers and units with exact-set exam saves',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const {transport}=await delivery(f);
    const multi=pack=>{
      const first=pack.questions[0];
      first.type='multi_select';
      first.options.push({label:'c',body:[{type:'text',value:'Three'}]});
      first.answer={mode:'multiple',value:['a','c']};
    };
    for(const [destination,idPrefix] of [
      [scope,'safe_paper'],[{...scope,bucket:'pastUnit',entryId:'unit_math_one'},'safe_multi_unit']]){
      const first=await draft(f,{destination,idPrefix,mutate:multi});
      assert.equal(first.result.state,'validated');
      assert.equal(first.result.diagnostics.publicationEligible,true);
      assert.equal(first.result.diagnostics.publicationCapability,'v2-multi-select-text-v1');
      await assert.rejects(globalThis.MoraPublishedContent.loadEntry(destination,transport),/DELIVERY_NOT_FOUND/);
      assert.equal((await publish(f,first.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        const selected=entry.questions.find(q=>q.type==='multi_select');
        assert.equal(globalThis.MoraQuestionRuntime.grade(selected,['c','a']).correct,true);
        assert.equal(globalThis.MoraQuestionRuntime.grade(selected,['a','b','c']).correct,false);
        assert.equal(globalThis.MoraQuestionRuntime.grade(selected,['a','a','c']).correct,false);
        const saved=[];
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:entry.versionId,
          ownerId:null,questions:entry.attemptQuestions(),mode:'exam',
          saveAnswer:async(_module,response,_assessment,meta)=>{saved.push(response);return meta.operationId;},
          saveSession:async(_module,_version,_mode,summary,_time,meta)=>{
            assert.equal(summary.automaticCorrect,2);return meta.operationId;}});
        for(const q of entry.questions)attempt.setAnswer(q.id,q.type==='multi_select'?['c','a']:'b');
        assert.throws(()=>attempt.feedback(selected.id),/EXAM_FEEDBACK_LOCKED/);
        assert.equal(attempt.complete().summary.automaticCorrect,2);
        await attempt.persist();
        assert.deepEqual(saved.find(r=>r.questionId===selected.id).value,['a','c']);
      }finally{entry.release();}
      const changed=await draft(f,{destination,idPrefix,mutate:pack=>{
        multi(pack);pack.questions[0].answer.value=['b','c'];}});
      assert.equal(changed.result.diagnostics.publicationEligible,true);
      assert.equal((await publish(f,changed.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
      assert.equal((await f.scopeStatus(f.admin,destination)).revision,1);
    }
  }finally{await f.db.close();}
});

test('unsupported multi-select match rules remain private preview-only',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    for(const mutate of [
      p=>{p.questions[0].type='multi_select';p.questions[0].answer={mode:'multiple',value:['b'],matchMode:'all'};},
      p=>{p.questions[0].type='multi_select';p.questions[0].answer={mode:'multiple',value:['b'],matchMode:'any'};}
    ]){
      const candidate=await draft(f,{mutate});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,false);
      assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'PUBLICATION_PREVIEW_ONLY');
    }
  }finally{await f.db.close();}
});

test('multi-select capability validation stays service-only',async()=>{
  const f=await fixture({scoped:true});
  try{
    const access=await f.db.query(`select
      has_function_privilege('anon','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') anon,
      has_function_privilege('authenticated','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') student,
      has_function_privilege('service_role','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') service`);
    assert.deepEqual(access.rows[0],{anon:false,student:false,service:true});
    const candidate=await draft(f,{mutate:p=>{
      p.questions[0].type='multi_select';p.questions[0].answer={mode:'multiple',value:['b']};}});
    assert.equal(candidate.result.diagnostics.publicationCapability,'v2-multi-select-text-v1');
    assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'V2_PUBLICATION_DISABLED');
  }finally{await f.db.close();}
});

test('text-only exact numeric papers and units publish, grade, and save both fields',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const {transport}=await delivery(f);
    const numeric=pack=>{
      for(const q of pack.questions){
        q.type='numeric';delete q.options;
        q.body=[{type:'text',value:q.source.order===1?'Enter both roots of four.':'Enter the positive root of four.'}];
        q.answer=q.source.order===1?{mode:'numeric',value:[-2,2],matchMode:'all',tolerance:0}
          :{mode:'numeric',value:2};
      }
    };
    for(const [destination,idPrefix] of [
      [scope,'safe_paper'],[{...scope,bucket:'pastUnit',entryId:'unit_math_one'},'safe_numeric_unit']]){
      const first=await draft(f,{destination,idPrefix,mutate:numeric});
      assert.equal(first.result.state,'validated');
      assert.equal(first.result.diagnostics.publicationCapability,'v2-numeric-exact-text-v1');
      assert.equal((await publish(f,first.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        const q=entry.questions[0];
        for(const [values,correct] of [
          [['2','-2'],true],[['-2','2.0'],true],[['-2','2.001'],false],
          [['2','2'],false],[['2',''],false]])
          assert.equal(globalThis.MoraQuestionRuntime.grade(q,values).correct,correct);
        const saved=[];
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:entry.versionId,
          ownerId:null,questions:entry.attemptQuestions(),mode:'exam',
          saveAnswer:async(_module,response,_assessment,meta)=>{saved.push(response);return meta.operationId;},
          saveSession:async(_module,_version,_mode,summary,_time,meta)=>{
            assert.equal(summary.automaticCorrect,2);return meta.operationId;}});
        for(const item of entry.questions)attempt.setAnswer(item.id,
          item.source.order===1?['2','-2']:['2']);
        assert.throws(()=>attempt.feedback(q.id),/EXAM_FEEDBACK_LOCKED/);
        assert.equal(attempt.complete().summary.automaticCorrect,2);
        await attempt.persist();
        assert.deepEqual(saved[0].value,['2','-2']);
      }finally{entry.release();}
      const changed=await draft(f,{destination,idPrefix,mutate:pack=>{
        numeric(pack);pack.questions.find(q=>q.source.order===1).answer.value=[-2,3];}});
      assert.equal(changed.result.diagnostics.publicationEligible,true);
      assert.equal((await publish(f,changed.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
      assert.equal((await f.scopeStatus(f.admin,destination)).revision,1);
    }
  }finally{await f.db.close();}
});

test('numeric questions with unrendered options stay private',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try{
    const numeric=pack=>{pack.questions[0].type='numeric';delete pack.questions[0].options;
      pack.questions[0].answer={mode:'numeric',value:2,tolerance:0};};
    for(const mutate of [
      pack=>{numeric(pack);pack.questions[0].options=[{label:'a',body:[{type:'text',value:'2'}]}];}
    ]){
      const candidate=await draft(f,{mutate});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,false);
      assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'PUBLICATION_PREVIEW_ONLY');
    }
  }finally{await f.db.close();}
});

test('exact numeric capability stays service-only and public rollout defaults off',async()=>{
  const f=await fixture({scoped:true});
  try{
    const access=await f.db.query(`select
      has_function_privilege('anon','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') anon,
      has_function_privilege('authenticated','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') student,
      has_function_privilege('service_role','mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)','EXECUTE') service`);
    assert.deepEqual(access.rows[0],{anon:false,student:false,service:true});
    const candidate=await draft(f,{mutate:pack=>{for(const q of pack.questions){
      q.type='numeric';delete q.options;q.answer={mode:'numeric',value:2};}}});
    assert.equal(candidate.result.diagnostics.publicationCapability,'v2-numeric-exact-text-v1');
    assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'V2_PUBLICATION_DISABLED');
  }finally{await f.db.close();}
});

test('expanded V2 paper and unit modes share delivery, grading, manual saves and image identity',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true,validateImage:async bytes=>{
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    return {width:view.getUint32(16),height:view.getUint32(20)};
  }});
  try{
    const {transport}=await delivery(f);
    const expand=pack=>{
      const base=pack.questions.find(q=>q.source.order===1);
      const prefix=base.id.replace(/_Q001$/,'');
      const make=(n,type,body,answer)=>{
        const q=structuredClone(base);
        q.id=`${prefix}_Q${String(n).padStart(3,'0')}`;
        q.source={order:n,qno:String(n)};q.type=type;q.body=body;q.answer=answer;
        delete q.options;return q;
      };
      const short=make(1,'short_answer',[{type:'text',value:'Type two.'}],{mode:'text',value:'two'});
      const numeric=make(2,'numeric',[{type:'math',latex:'x=2'}],
        {mode:'numeric',value:2,tolerance:0.01,toleranceType:'absolute'});
      const matching=make(3,'matching',[{type:'text',value:'Match the counters.'}],
        {mode:'matching',value:[{leftId:'left_a',rightId:'right_1'},
          {leftId:'left_b',rightId:'right_2'}]});
      matching.matching={left:[{id:'left_a',body:[{type:'text',value:'One'}]},
        {id:'left_b',body:[{type:'text',value:'Two'}]}],
        right:[{id:'right_1',body:[{type:'text',value:'Single'}]},
          {id:'right_2',body:[{type:'text',value:'Pair'}]}]};
      const written=make(4,'written',[{type:'text',value:'Explain the pattern.'}],
        {mode:'self_mark',value:null});
      written.explanation=[{type:'text',value:'Compare both sides.'}];
      const code=make(5,'code_output',[{type:'code',language:'python',value:'print("Result")'}],
        {mode:'text',value:'Result'});
      const multi=make(6,'multi_select',[{type:'math',latex:'2+2=4'}],
        {mode:'multiple',value:['a','c']});
      multi.options=[{label:'a',body:[{type:'text',value:'2'}]},
        {label:'b',body:[{type:'table',rows:[['Value'],['3']]}]},
        {label:'c',body:[{type:'text',value:'4'}]}];
      const image=make(7,'image_based',[{type:'text',value:'Use this figure.'}],
        {mode:'single',value:'b'});
      image.images=['figure'];image.options=structuredClone(base.options);
      const structured=make(8,'structured',[{type:'text',value:'Describe the steps.'}],
        {mode:'manual',value:null});
      pack.images.figure={src:'figure.png',alt:'Synthetic diagram'};
      pack.questions=[structured,image,multi,code,written,matching,numeric,short];
    };
    for(const [destination,idPrefix] of [
      [scope,'safe_paper'],[{...scope,bucket:'pastUnit',entryId:'unit_math_one'},'safe_expanded_unit']]){
      const first=await draft(f,{destination,idPrefix,imageSize:2,mutate:expand});
      assert.equal(first.result.state,'validated');
      assert.equal(first.result.diagnostics.publicationCapability,'v2-expanded-v1');
      await assert.rejects(globalThis.MoraPublishedContent.loadEntry(destination,transport),/DELIVERY_NOT_FOUND/);
      assert.equal((await publish(f,first.draft.draftId,0)).status,200);
      const entry=await globalThis.MoraPublishedContent.loadEntry(destination,transport);
      try{
        assert.deepEqual(entry.questions.map(q=>q.source.order),[1,2,3,4,5,6,7,8]);
        const byOrder=new Map(entry.questions.map(q=>[q.source.order,q]));
        assert.deepEqual(entry.questionAssets(byOrder.get(7)),['figure']);
        assert.ok((await entry.image('figure')).startsWith('blob:'));
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(1),['TWO']).correct,true);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(2),['2.005']).correct,true);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(2),['2.02']).correct,false);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(3),[
          {leftId:'left_a',rightId:'right_1'},{leftId:'left_b',rightId:'right_2'}]).correct,true);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(5),['result']).correct,false);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(5),['Result']).correct,true);
        assert.equal(globalThis.MoraQuestionRuntime.grade(byOrder.get(6),['a','b','c']).correct,false);
        const answers=new Map([[1,['TWO']],[2,['2.005']],[3,[
          {leftId:'left_a',rightId:'right_1'},{leftId:'left_b',rightId:'right_2'}]],
          [4,'Synthetic explanation'],[5,['Result']],[6,['c','a']],[7,'b'],
          [8,'Synthetic steps']]);
        const saved=[];
        const attempt=globalThis.MoraV2Attempt.create({moduleKey:'math',contentVersionId:entry.versionId,
          ownerId:null,questions:entry.attemptQuestions(),mode:'exam',
          saveAnswer:async(_module,response,assessment,meta)=>{
            saved.push({response,assessment});return meta.operationId;},
          saveSession:async(_module,_version,_mode,summary,_time,meta)=>{
            assert.equal(summary.automaticTotal,6);assert.equal(summary.manualCompleted,2);
            return meta.operationId;}});
        for(const q of entry.questions)attempt.setAnswer(q.id,answers.get(q.source.order));
        assert.throws(()=>attempt.feedback(byOrder.get(1).id),/EXAM_FEEDBACK_LOCKED/);
        assert.equal(attempt.complete().summary.automaticCorrect,6);
        attempt.selfAssess(byOrder.get(4).id,'correct');
        assert.equal(attempt.summary().selfAssessedCorrect,1);
        await attempt.persist();
        assert.equal(saved.length,8);
        assert.equal(saved.find(item=>item.response.questionId===byOrder.get(4).id).assessment,'correct');
      }finally{entry.release();}
      const changed=await draft(f,{destination,idPrefix,imageSize:2,mutate:pack=>{
        expand(pack);pack.questions.find(q=>q.source.order===2).answer.value=3;}});
      assert.equal(changed.result.diagnostics.publicationEligible,true);
      assert.equal((await publish(f,changed.draft.draftId,1)).data.error,'UPLOAD_QUESTION_ID_CONFLICT');
      assert.equal((await f.scopeStatus(f.admin,destination)).revision,1);
    }
  }finally{await f.db.close();}
});

test('private corrections stay possible, but changed public answers cannot publish',async()=>{
  const f=await fixture({scoped:true,allowV2Publication:true});
  try {
    const first=await draft(f),corrected=await draft(f,{answer:'a'});
    assert.equal(first.result.diagnostics.publicationEligible,true);
    assert.equal(corrected.result.diagnostics.publicationEligible,true);
    assert.equal((await f.db.query("select count(*)::int n from public.curriculum_question_ids where id like 'safe_paper_%'")).rows[0].n,0);
    assert.equal((await publish(f,first.draft.draftId,0)).status,200);
    const rejected=await publish(f,corrected.draft.draftId,1);
    assert.equal(rejected.status,409);
    assert.equal(rejected.data.error,'UPLOAD_QUESTION_ID_CONFLICT');
    assert.equal((await f.scopeStatus(f.admin,scope)).revision,1);
    await f.resetRate();
    const legacy=await f.manage(f.admin,'begin',{operationId:randomUUID(),...scope});
    const files=await packageFiles(legacy.draftId,p=>{
      p.bucket='pastPaper';p.questions[0].id='safe_paper_Q001';
      p.questions[0].year='2024 Batch A';
    },'math');
    const manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));
    Object.assign(manifest,scope,{units:[{id:1,label:'Synthetic unit one'}],
      papers:[{year:'2024 Batch A',label:'Synthetic 2024 paper'}]});
    files['manifest.json']=encode(manifest);
    await f.put(legacy,'manifest.json',files['manifest.json'],'manifest');
    await f.put(legacy,'sample.json',files['sample.json']);
    const legacyResult=await f.call('validate',{draftId:legacy.draftId});
    assert.equal((await legacyResult.json()).error,'UPLOAD_QUESTION_ID_CONFLICT');
    assert.equal((await f.db.query("select count(*)::int n from public.curriculum_question_ids where id='safe_paper_Q001'")).rows[0].n,0);
  } finally {await f.db.close();}
});

test('unsupported V2 formats remain valid private previews but cannot publish',async()=>{
  const f=await fixture({scoped:true});
  try {
    for(const mutate of [
      p=>{p.questions[0].status='draft';},
      p=>{p.questions[0].type='code_output';p.questions[0].explanation=[{type:'code',value:'print(1)'}];},
      p=>{p.questions[0].type='code_output';p.questions[0].body=[{type:'code',value:'print(1)'}];
        delete p.questions[0].options;p.questions[0].answer={mode:'text',value:'line 1\nline 2'};},
      p=>{p.questions[0].source.order=1;}
    ]) {
      const candidate=await draft(f,{mutate});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,false);
      assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'PUBLICATION_PREVIEW_ONLY');
    }
    const image=await draft(f,{mutate:p=>{p.images.figure={src:'figure.png'};p.questions[0].body=[{type:'image',assetId:'figure'}];}});
    assert.equal(image.result.state,'invalid'); // Missing asset cannot even validate.
  } finally {await f.db.close();}
});

test('unit publication keeps unsupported modes and draft questions private',async()=>{
  const f=await fixture({scoped:true});
  try{
    const destination={...scope,bucket:'pastUnit',entryId:'unit_math_one'};
    for(const mutate of [
      p=>{p.questions[0].type='code_output';p.questions[0].explanation=[{type:'code',value:'print(1)'}];},
      p=>{p.questions[0].type='numeric';p.questions[0].answer={mode:'numeric',value:2,tolerance:0.01};},
      p=>{p.questions[0].status='draft';}
    ]){
      const candidate=await draft(f,{destination,idPrefix:'private_unit',mutate});
      assert.equal(candidate.result.state,'validated');
      assert.equal(candidate.result.diagnostics.publicationEligible,false);
      assert.equal((await publish(f,candidate.draft.draftId,0)).data.error,'PUBLICATION_PREVIEW_ONLY');
    }
    assert.equal((await f.scopeStatus(f.admin,destination)).revision,0);
  }finally{await f.db.close();}
});

test('a module-only V2 upload cannot acquire the scoped paper capability',async()=>{
  const f=await fixture();
  try {
    const d=await f.manage(f.admin,'begin',{operationId:randomUUID(),moduleKey:'synthetic'});
    const pack={schemaVersion:2,subject:'synthetic',bucket:'pastPaper',stimuli:{},images:{},
      questions:[{...question(1),id:'module_only_Q001',year:'2024 Batch A'}]};
    const bytes=encode(pack),sha256=await f.core.sha256(bytes);
    const manifest={contentVersion:1,moduleKey:'synthetic',versionId:d.draftId,
      units:[{id:1,label:'Synthetic unit'}],papers:[{year:'2024 Batch A',label:'Synthetic paper'}],
      packs:[{packId:'sample',bucket:'pastPaper',bytes:bytes.length,sha256,questionCount:1}],
      assets:[],questionImages:{}};
    await f.put(d,'manifest.json',encode(manifest),'manifest');await f.put(d,'sample.json',bytes);
    const result=await(await f.call('validate',{draftId:d.draftId})).json();
    assert.equal(result.state,'validated');assert.equal(result.diagnostics.publicationEligible,false);
  } finally {await f.db.close();}
});
