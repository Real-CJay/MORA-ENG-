// Stage 12.4.a: immutable published-content assembly. The transport is injected;
// Stage 12.4.c supplies the restricted private-R2 delivery endpoint. No client
// ever chooses an R2 object key or obtains a draft through this interface.
(function (root) {
  'use strict';
  const id=/^[A-Za-z0-9_-]{1,120}$/;
  const sha=/^[a-f0-9]{64}$/;
  const mimes={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};
  // Matches the existing catalog, attempt-source and saved-history boundary.
  const maxSources=100;
  const assert=(ok,code)=>{if(!ok)throw Error(code);};
  const bytes=value=>value instanceof Uint8Array?value:new Uint8Array(value);
  function deepFreeze(value){
    if(value&&typeof value==='object'&&!Object.isFrozen(value)){
      for(const child of Object.values(value))deepFreeze(child);
      Object.freeze(value);
    }
    return value;
  }
  const decode=value=>new TextDecoder('utf-8',{fatal:true}).decode(bytes(value));
  async function digest(value){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(value)))].map(n=>n.toString(16).padStart(2,'0')).join('');}
  function scopeOf(input){
    const scope={moduleKey:input?.moduleKey,placementId:input?.placementId,entryId:input?.entryId,bucket:input?.bucket};
    assert(Object.values(scope).every(value=>typeof value==='string'&&id.test(value)),'INVALID_CONTENT_SCOPE');
    assert(['pastUnit','pastPaper','targetNormal','targetHard'].includes(scope.bucket),'INVALID_CONTENT_SCOPE');
    return scope;
  }
  function questionAssets(pack,question){
    if(!question.body){const mapped=pack.manifest.questionImages?.[question.id];return mapped?[mapped.assetId]:[];}
    const stimuli=question.stimulusId?{[question.stimulusId]:pack.stimuli?.[question.stimulusId]}:{};
    return root.MoraContentSchema.requiredAssets({...pack,questions:[question],stimuli});
  }
  async function loadVerified(input,transport,expectedVersionId=null){
    const scope=scopeOf(input);
    assert(typeof transport==='function','CONTENT_TRANSPORT_REQUIRED');
    if(expectedVersionId!==null)assert(typeof expectedVersionId==='string'&&id.test(expectedVersionId),'INVALID_CONTENT_VERSION');
    const head=await transport(expectedVersionId===null?'head':'version',
      expectedVersionId===null?scope:{...scope,versionId:expectedVersionId});
    assert(head?.visibility==='published'&&head?.access==='free'&&typeof head.versionId==='string'&&id.test(head.versionId)
      &&Number.isSafeInteger(head.revision)&&head.revision>0,'CONTENT_NOT_AVAILABLE');
    assert(expectedVersionId===null||head.versionId===expectedVersionId,'PUBLISHED_VERSION_MISMATCH');
    assert(sha.test(head.manifestHash),'INVALID_PUBLISHED_HEAD');
    const manifestRaw=bytes(await transport('manifest',{...scope,versionId:head.versionId}));
    assert(manifestRaw.length>0&&manifestRaw.length<=262144&&await digest(manifestRaw)===head.manifestHash,'PUBLISHED_MANIFEST_INTEGRITY');
    const manifest=root.MoraContentSchema.parse(decode(manifestRaw));
    assert(manifest?.contentVersion===1&&manifest.versionId===head.versionId
      &&manifest.moduleKey===scope.moduleKey&&manifest.placementId===scope.placementId
      &&manifest.entryId===scope.entryId&&manifest.bucket===scope.bucket
      &&Array.isArray(manifest.packs)&&manifest.packs.length>0&&manifest.packs.length<=20
      &&Array.isArray(manifest.assets)&&manifest.assets.length<=200,'INVALID_PUBLISHED_MANIFEST');
    const assets=new Map();
    for(const asset of manifest.assets){
      assert(id.test(asset.assetId)&&sha.test(asset.sha256)&&mimes[asset.mime]
        &&Number.isInteger(asset.bytes)&&asset.bytes>0&&asset.bytes<=2097152&&!assets.has(asset.assetId),'INVALID_PUBLISHED_MANIFEST');
      assets.set(asset.assetId,asset);
    }
    const packs=[];
    for(const item of manifest.packs){
      assert(id.test(item.packId)&&item.bucket===scope.bucket&&sha.test(item.sha256)
        &&Number.isInteger(item.bytes)&&item.bytes>0&&item.bytes<=2097152,'INVALID_PUBLISHED_MANIFEST');
      const raw=bytes(await transport('pack',{...scope,versionId:head.versionId,packId:item.packId}));
      assert(raw.length===item.bytes&&await digest(raw)===item.sha256,'PUBLISHED_PACK_INTEGRITY');
      const pack=root.MoraContentSchema.parse(decode(raw));
      assert(pack.schemaVersion===2&&pack.subject===scope.moduleKey&&pack.bucket===scope.bucket
        &&Array.isArray(pack.questions)&&pack.questions.length===item.questionCount,'INVALID_PUBLISHED_PACK');
      const v2=pack.questions.some(question=>question.body!==undefined);
      if(v2)root.MoraContentSchema.validate(pack);
      else assert(pack.questions.every(question=>typeof question.id==='string'&&id.test(question.id)
        &&Array.isArray(question.opts)&&question.opts.length>=2&&Number.isInteger(question.ans)
        &&question.ans>=0&&question.ans<question.opts.length),'INVALID_PUBLISHED_PACK');
      packs.push(pack);
    }
    const v2=packs.some(pack=>pack.questions.some(question=>question.body!==undefined));
    assert(!v2||packs.every(pack=>pack.questions.every(question=>question.body!==undefined)),'MIXED_PUBLISHED_FORMATS');
    const merged=v2?root.MoraContentSchema.merge(packs):{
      questions:packs.flatMap(pack=>pack.questions),
      stimuli:{},images:{}
    };
    // Apply only after both manifest and pack bytes have passed their hashes.
    merged.questions=root.MoraContentSchema.applyUnitMetadata(merged.questions,manifest.questionUnits);
    root.MoraContentSchema.validateTutorCategories(merged.questions,manifest.questionTutorCategories);
    root.MoraContentSchema.validateQuestionHints(merged.questions,manifest.questionHints);
    const seen=new Set();
    for(const question of merged.questions){
      assert(!seen.has(question.id),'DUPLICATE_PUBLISHED_QUESTION');seen.add(question.id);
    }
    const needed=new Set();
    for(const question of merged.questions)for(const assetId of questionAssets({...merged,manifest},question))needed.add(assetId);
    for(const assetId of needed)assert(assets.has(assetId),'MISSING_PUBLISHED_ASSET');
    const urls=new Map(),inFlight=new Map();
    let released=false;
    async function image(assetId){
      assert(needed.has(assetId),'UNREFERENCED_PUBLISHED_ASSET');
      assert(!released,'PUBLISHED_ENTRY_RELEASED');
      if(urls.has(assetId))return urls.get(assetId);
      if(inFlight.has(assetId))return inFlight.get(assetId);
      const loading=loadImage(assetId).finally(()=>inFlight.delete(assetId));
      inFlight.set(assetId,loading);
      return loading;
    }
    async function loadImage(assetId){
      const asset=assets.get(assetId),raw=bytes(await transport('asset',{...scope,versionId:head.versionId,assetId}));
      assert(raw.length===asset.bytes&&await digest(raw)===asset.sha256,'PUBLISHED_ASSET_INTEGRITY');
      assert(!released,'PUBLISHED_ENTRY_RELEASED');
      const url=URL.createObjectURL(new Blob([raw],{type:asset.mime}));
      urls.set(assetId,url);
      return url;
    }
    deepFreeze(scope);deepFreeze(merged);deepFreeze(manifest);
    return Object.freeze({scope,versionId:head.versionId,revision:head.revision,
      questions:merged.questions,stimuli:merged.stimuli||{},images:merged.images||{},manifest,
      attemptQuestions:()=>structuredClone(merged.questions),questionAssets:question=>questionAssets({...merged,manifest},question),image,
      cachedImage:assetId=>!released&&urls.has(assetId)?urls.get(assetId):null,
      release(){released=true;for(const url of urls.values())URL.revokeObjectURL(url);urls.clear();}
    });
  }
  const loadEntry=(input,transport)=>loadVerified(input,transport);
  const loadVersion=(input,versionId,transport)=>loadVerified(input,transport,versionId);
  function questionIdentity(entry,question){
    const stimulus=question.stimulusId?entry.stimuli?.[question.stimulusId]||null:null;
    const assets=[...entry.questionAssets(question)].sort().map(assetId=>{
      const asset=entry.manifest?.assets?.find(item=>item.assetId===assetId);
      return [assetId,asset?.sha256||null,asset?.mime||null];
    });
    // Only V2 unit metadata may differ between otherwise identical copies.
    // Keep every presentation/answer/source and asset conflict protected.
    const presentation={...question};
    if(question.body){delete presentation.unit;delete presentation.unitKeys;}
    return JSON.stringify([presentation,stimulus,assets]);
  }
  function combineEntries(entries){
    assert(Array.isArray(entries)&&entries.length>0&&entries.length<=maxSources,'INVALID_CONTENT_SCOPE');
    const questions=[],seen=new Map(),owners=new Map();
    for(const entry of entries)for(const question of entry.questions){
      const identity=questionIdentity(entry,question),previous=seen.get(question.id);
      if(previous){
        assert(previous.identity===identity,'PUBLISHED_QUESTION_CONFLICT');
        if(question.body){
          const first=questions[previous.index];
          const unitKeys=[...new Set([...root.MoraContentSchema.unitKeys(first),...root.MoraContentSchema.unitKeys(question)])].sort((a,b)=>a-b);
          const merged={...first,unitKeys};root.MoraContentSchema.unitKeys(merged);
          questions[previous.index]=Object.freeze({...merged,unitKeys:Object.freeze(unitKeys)});
        }
        continue;
      }
      seen.set(question.id,{identity,index:questions.length});owners.set(question.id,entry);questions.push(question);
    }
    return Object.freeze({entries:Object.freeze([...entries]),questions:Object.freeze(questions),
      versionId:entries[0].versionId,scope:entries[0].scope,
      entryFor:question=>owners.get(question?.id)||null,
      attemptQuestions:()=>structuredClone(questions),
      release(){for(const entry of entries)entry.release();}});
  }
  async function loadEntries(inputs,transport){
    assert(Array.isArray(inputs)&&inputs.length>0&&inputs.length<=maxSources,'INVALID_CONTENT_SCOPE');
    const entries=[];
    try{
      for(const input of inputs)entries.push(await loadEntry(input,transport));
      return combineEntries(entries);
    }catch(error){for(const entry of entries)entry.release();throw error;}
  }
  root.MoraPublishedContent=Object.freeze({maxSources,loadEntry,loadVersion,loadEntries,combineEntries});
})(typeof window!=='undefined'?window:globalThis);
