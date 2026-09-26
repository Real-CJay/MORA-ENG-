// Reconstruct an attempt only from its recorded, previously published sources.
// No source is inferred from today's catalog or current publication head.
(function(root){
  'use strict';
  const validId=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(value);
  async function open(session,transport){
    const sources=session?.source_versions;
    if(!validId(session?.module_key)||!Array.isArray(sources)||!sources.length||sources.length>100)
      throw Error('HISTORY_SOURCE_UNAVAILABLE');
    const entries=[],questions=new Map();
    try{
      for(const source of sources){
        if(!validId(source?.placementId)||!validId(source?.entryId)||!validId(source?.versionId)||
          !['pastUnit','pastPaper','targetNormal','targetHard'].includes(source.bucket))
          throw Error('HISTORY_SOURCE_INVALID');
        const entry=await root.MoraPublishedContent.loadVersion({moduleKey:session.module_key,
          placementId:source.placementId,bucket:source.bucket,entryId:source.entryId},
          source.versionId,transport);
        entries.push(entry);
        for(const question of entry.questions){
          const key=`${entry.versionId}|${question.id}`;
          const prior=questions.get(key);
          if(prior&&JSON.stringify(prior.question)!==JSON.stringify(question))
            throw Error('HISTORY_QUESTION_CONFLICT');
          questions.set(key,{entry,question});
        }
      }
      return Object.freeze({
        resolve(response){
          if(!validId(response?.contentVersionId)||!validId(response?.questionId))return null;
          const item=questions.get(`${response.contentVersionId}|${response.questionId}`);
          return item?.question.answer?.mode===response.mode?item:null;
        },
        release(){for(const entry of entries)entry.release();}
      });
    }catch(error){for(const entry of entries)entry.release();throw error;}
  }
  root.MoraV2HistoryReview=Object.freeze({open});
})(typeof window!=='undefined'?window:globalThis);
