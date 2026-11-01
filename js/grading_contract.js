// Pure grading-key projection shared by trusted tooling and the server.
// Browser copies are never accepted as authoritative keys.
(function(root){
  'use strict';
  function project(question){
    const q=root.MoraQuestionRuntime.adaptBundled(question);
    const options=q.options?.map(o=>({label:Array.isArray(question.opts)?o.id:o.label}));
    if(Array.isArray(question.opts))options?.sort((a,b)=>Number(a.label)-Number(b.label));
    return {id:q.id,type:q.type,body:[],answer:structuredClone(q.answer),
      ...(options?{options}:{}),
      ...(q.matching?{matching:{allowReuse:!!q.matching.allowReuse,
        left:q.matching.left.map(o=>({id:o.id})),right:q.matching.right.map(o=>({id:o.id}))}}:{})};
  }
  function grade(moduleKey,answers,keys){
    if(!Array.isArray(answers)||!answers.length||answers.length>5000||!Array.isArray(keys)||keys.length!==answers.length)
      throw Error('GRADING_INVALID_INPUT');
    const byRef=new Map(keys.map(k=>[JSON.stringify([k.versionId,k.question.id]),k.question]));
    if(byRef.size!==keys.length)throw Error('GRADING_INVALID_KEYS');
    const seen=new Set(),marks=[];
    for(const a of answers){
      if(!a||Object.keys(a).sort().join(',')!=='questionId,value,versionId'||seen.has(a.questionId))
        throw Error('GRADING_INVALID_INPUT');
      seen.add(a.questionId);
      const q=byRef.get(JSON.stringify([a.versionId,a.questionId]));
      if(!q)throw Error('GRADING_VERSION_UNAVAILABLE');
      const response=root.MoraV2Responses.capture(q,a.value,a.versionId);
      marks.push(root.MoraV2Responses.mark(q,response,a.versionId));
    }
    const s=root.MoraV2Responses.summarize(marks);
    return {automaticCorrect:s.automaticCorrect,automaticTotal:s.automaticTotal,
      manualTotal:s.manualTotal,manualCompleted:s.manualCompleted};
  }
  root.MoraGradingContract=Object.freeze({project,grade});
})(typeof window!=='undefined'?window:globalThis);
