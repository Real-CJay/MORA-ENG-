// Stage 12.4.b: a version-pinned V2 attempt. Rendering and storage are injected.
// Completion is synchronous; persistence queues the frozen result separately.
(function (root) {
  'use strict';
  const id=/^[A-Za-z0-9_-]{1,120}$/;
  const validId=value=>typeof value==='string'&&id.test(value);
  const copy=value=>structuredClone(value);
  function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);Object.freeze(value);
  }return value;}
  function create(options) {
    const {moduleKey,contentVersionId,ownerId,questions,sources=[],questionVersions=null,mode='practice',now=()=>Date.now(),
      saveAnswer,saveSession,saveSmart=null,saveRegrade=null,flagStore=null,operationId=()=>crypto.randomUUID()}=options||{};
    if(!Object.hasOwn(options||{},'ownerId')||!validId(moduleKey)||!validId(contentVersionId)||
      (ownerId!==null&&!validId(ownerId))||
      !['practice','exam'].includes(mode)||
      !Array.isArray(questions)||!questions.length||questions.length>5000||
      !Array.isArray(sources)||sources.length>100||
      (questionVersions!==null&&(typeof questionVersions!=='object'||Array.isArray(questionVersions)))||
      typeof now!=='function'||typeof saveAnswer!=='function'||typeof saveSession!=='function'||
      (saveSmart!==null&&typeof saveSmart!=='function')||(saveRegrade!==null&&typeof saveRegrade!=='function'))
      throw Error('INVALID_V2_ATTEMPT');
    const items=freeze(copy(questions)),pinnedSources=freeze(copy(sources)),
      pinnedVersions=questionVersions===null?null:freeze(copy(questionVersions)),
      byId=new Map(),responses=new Map(),assessments=new Map(),records=new Map(),revealedHints=new Map(),
      flags=new Set(),checked=new Set(),aiHints=new Map();
    const allowedVersions=new Set(pinnedSources.map(source=>source.versionId));
    for(const question of items){
      if(!validId(question?.id)||byId.has(question.id))throw Error('INVALID_V2_ATTEMPT');
      const version=pinnedVersions?.[question.id]||contentVersionId;
      if(!validId(version)||(pinnedVersions&&(!Object.hasOwn(pinnedVersions,question.id)||
        !allowedVersions.has(version))))throw Error('INVALID_V2_ATTEMPT');
      root.MoraV2Responses.capture(question,null,version);
      byId.set(question.id,question);
    }
    if(pinnedVersions&&Object.keys(pinnedVersions).length!==items.length)throw Error('INVALID_V2_ATTEMPT');
    const savedMode=options.fullPaper===true?'fullpaper':mode;
    const versionFor=questionId=>pinnedVersions?.[questionId]||contentVersionId;
    let startedAt=now();
    if(!Number.isFinite(startedAt))throw Error('INVALID_V2_ATTEMPT');
    let pausedAt=null,pausedMs=0,completedAt=null,result=null,inFlight=null,sessionSaved=false;
    const sessionOperationId=operationId(),smartOperationId=saveSmart?operationId():null;
    const regradeOperationId=saveRegrade?operationId():null;
    let smartSaved=false,regradeSaved=false;
    if(saveRegrade&&!validId(regradeOperationId))throw Error('INVALID_V2_ATTEMPT');
    if(!validId(sessionOperationId)||(saveSmart&&!validId(smartOperationId)))throw Error('INVALID_V2_ATTEMPT');
    const elapsedAt=time=>Math.min(86400,Math.max(0,Math.floor((time-startedAt-pausedMs-(pausedAt===null?0:time-pausedAt))/1000)));
    const state=()=>result?'complete':pausedAt!==null?'paused':'active';
    function setAnswer(questionId,raw){
      if(result||pausedAt!==null)throw Error('ATTEMPT_NOT_ACTIVE');
      const question=byId.get(questionId);
      if(!question)throw Error('UNKNOWN_QUESTION');
      const response=freeze(root.MoraV2Responses.capture(question,raw,versionFor(questionId)));
      responses.set(questionId,response);
      assessments.delete(questionId);
      return copy(response.value);
    }
    function getAnswer(questionId){
      if(!byId.has(questionId))throw Error('UNKNOWN_QUESTION');
      return responses.has(questionId)?copy(responses.get(questionId).value):null;
    }
    function toggleFlag(questionId){
      if(!byId.has(questionId)||state()==='paused')return false;
      if(flagStore)return flagStore.toggle(questionId);
      if(flags.delete(questionId))return false;
      flags.add(questionId);
      return true;
    }
    function markChecked(questionId){
      if(mode==='practice'&&state()==='active'&&byId.has(questionId))checked.add(questionId);
    }
    function revealHint(questionId,level){
      if(result||pausedAt!==null)throw Error('ATTEMPT_NOT_ACTIVE');
      if(!byId.has(questionId))throw Error('UNKNOWN_QUESTION');
      if(level!==1&&level!==2)throw Error('INVALID_HINT_LEVEL');
      const previous=revealedHints.get(questionId)||0;
      if(level>previous+1)throw Error('HINT_ORDER_REQUIRED');
      revealedHints.set(questionId,Math.max(previous,level));
      return revealedHints.get(questionId);
    }
    function hintLevel(questionId){
      if(!byId.has(questionId))throw Error('UNKNOWN_QUESTION');
      return revealedHints.get(questionId)||0;
    }
    function revealAiHint(questionId,step){
      if(state()!=='active'||mode!=='practice')throw Error('ATTEMPT_NOT_ACTIVE');
      if(!byId.has(questionId))throw Error('UNKNOWN_QUESTION');
      if(!Number.isInteger(step)||step<1||step>3)throw Error('INVALID_HINT_LEVEL');
      aiHints.set(questionId,Math.max(step,aiHints.get(questionId)||0));
    }
    const assisted=()=>revealedHints.size>0||aiHints.size>0;
    function feedback(questionId){
      if(!byId.has(questionId))throw Error('UNKNOWN_QUESTION');
      if(mode==='exam'&&!result)throw Error('EXAM_FEEDBACK_LOCKED');
      const question=byId.get(questionId);
      return root.MoraV2Responses.mark(question,responses.get(questionId)||
        root.MoraV2Responses.capture(question,null,versionFor(questionId)),versionFor(questionId),
        records.get(questionId)?.assessment||assessments.get(questionId)||null);
    }
    function pause(){if(result||pausedAt!==null)return false;pausedAt=now();return true;}
    function resume(){if(result||pausedAt===null)return false;pausedMs+=Math.max(0,now()-pausedAt);pausedAt=null;return true;}
    function startClock(){
      if(result||pausedAt!==null)return;
      startedAt=now();pausedMs=0;
    }
    function elapsed(){return elapsedAt(completedAt??now());}
    function complete(){
      if(result)return result;
      completedAt=now();
      const marks=[];
      for(const [index,question] of items.entries()){
        const version=versionFor(question.id);
        const response=responses.get(question.id)||freeze(root.MoraV2Responses.capture(question,null,version));
        const assessment=assessments.get(question.id)||null;
        const mark=root.MoraV2Responses.mark(question,response,version,assessment);
        const answerOperationId=operationId();
        if(!validId(answerOperationId))throw Error('INVALID_V2_ATTEMPT');
        records.set(question.id,{response,assessment,operationId:answerOperationId,position:index+1,saved:false,
          occurredAt:new Date(completedAt).toISOString()});
        marks.push(mark);
      }
      result=freeze({mode,moduleKey,contentVersionId,timeTaken:elapsedAt(completedAt),assisted:assisted(),
        summary:root.MoraV2Responses.summarize(marks),
        answers:marks.map(mark=>mark.response)});
      return result;
    }
    function selfAssess(questionId,assessment){
      if(!result&&mode==='exam')throw Error('ATTEMPT_NOT_COMPLETE');
      if(!result&&pausedAt!==null)throw Error('ATTEMPT_NOT_ACTIVE');
      const question=byId.get(questionId),record=records.get(questionId);
      if(!question)throw Error('UNKNOWN_QUESTION');
      const version=versionFor(questionId);
      const response=record?.response||responses.get(questionId)||root.MoraV2Responses.capture(question,null,version);
      const marked=root.MoraV2Responses.mark(question,response,version,assessment);
      if(marked.automatic)throw Error('INVALID_SELF_ASSESSMENT');
      if(!result){assessments.set(questionId,assessment);return marked;}
      if(record.assessment===assessment)return marked;
      const nextId=operationId();if(!validId(nextId))throw Error('INVALID_V2_ATTEMPT');
      record.assessment=assessment;record.operationId=nextId;record.saved=false;
      record.occurredAt=new Date(Math.max(now(),Date.parse(record.occurredAt)+1)).toISOString();
      return marked;
    }
    function summary(){
      if(!result)throw Error('ATTEMPT_NOT_COMPLETE');
      return root.MoraV2Responses.summarize(items.map(question=>{
        const record=records.get(question.id);
        return root.MoraV2Responses.mark(question,record.response,versionFor(question.id),record.assessment);
      }));
    }
    async function persist(){
      if(!result)throw Error('ATTEMPT_NOT_COMPLETE');
      if(inFlight)return inFlight;
      inFlight=(async()=>{
        do {
          const batch=ownerId&&options.enqueueBatch?{operations:[],after:[]}:null;
          const saved=[];
          const acknowledge=fn=>{if(batch)saved.push(fn);else fn();};
          for(const question of items){
            const record=records.get(question.id);
            if(record.saved)continue;
            const savedId=record.operationId;
            const acknowledged=await saveAnswer(moduleKey,copy(record.response),record.assessment,
              {batch,operationId:savedId,occurredAt:record.occurredAt,userId:ownerId,
                sessionId:sessionOperationId,position:record.position});
            if(acknowledged!==savedId)throw Error('V2_SAVE_NOT_QUEUED');
            acknowledge(()=>{if(record.operationId===savedId)record.saved=true;});
          }
          if(!sessionSaved){
            const acknowledged=await saveSession(moduleKey,contentVersionId,savedMode,result.summary,result.timeTaken,
              {batch,operationId:sessionOperationId,occurredAt:new Date(completedAt).toISOString(),userId:ownerId,
                sources:copy(pinnedSources),assisted:result.assisted});
            if(acknowledged!==sessionOperationId)throw Error('V2_SAVE_NOT_QUEUED');
            acknowledge(()=>{sessionSaved=true;});
          }
          if(saveRegrade&&!regradeSaved){
            try{
              const acknowledged=await saveRegrade(moduleKey,savedMode,result.answers,result.timeTaken,
                {batch,operationId:regradeOperationId,sessionId:sessionOperationId,
                  occurredAt:new Date(completedAt).toISOString(),userId:ownerId});
              if(ownerId&&acknowledged!==regradeOperationId)throw Error('V2_SAVE_NOT_QUEUED');
            }catch(error){
              // Valid individual responses can together exceed the single grading request limit.
              if(!batch||error?.code!=='GRADING_TOO_LARGE')throw error;
              batch.after.push(()=>{
                if(root.getUserId?.()===ownerId)root.showAuthToast?.(
                  'Personal progress queued. This attempt is too large for server grading and will stay out of rankings.','warning');
              });
            }
            acknowledge(()=>{regradeSaved=true;});
          }
          if(saveSmart&&!smartSaved){
            const answers=items.flatMap(q=>{
              const record=records.get(q.id),mark=root.MoraV2Responses.mark(q,record.response,versionFor(q.id),record.assessment);
              return mark.automatic&&mark.completed?[{questionId:q.id,versionId:versionFor(q.id),correct:mark.correct}]:[];
            });
            await saveSmart(moduleKey,answers,{batch,operationId:smartOperationId,occurredAt:new Date(completedAt).toISOString(),userId:ownerId});
            acknowledge(()=>{smartSaved=true;});
          }
          if(batch&&batch.operations.length){
            await options.enqueueBatch(batch.operations);
            saved.forEach(fn=>fn());
            batch.invalidate?.();
            batch.after.forEach(fn=>fn());
            root.dispatchEvent?.(new Event('mora-progress-queued'));
          }else if(saved.length)throw Error('V2_SAVE_NOT_QUEUED');
          // A review mark may have changed while any of the receipts was pending.
        } while([...records.values()].some(record=>!record.saved));
      })().finally(()=>{inFlight=null;});
      return inFlight;
    }
    return Object.freeze({state,isPractice:()=>mode==='practice',setAnswer,getAnswer,toggleFlag,isFlagged:questionId=>
      byId.has(questionId)&&(flagStore?flagStore.has(questionId):flags.has(questionId)),
      markChecked,isChecked:questionId=>checked.has(questionId),revealHint,hintLevel,revealAiHint,assisted,feedback,pause,resume,startClock,elapsed,complete,selfAssess,summary,persist,
      questions:()=>copy(items)});
  }
  root.MoraV2Attempt=Object.freeze({create});
})(typeof window!=='undefined'?window:globalThis);
