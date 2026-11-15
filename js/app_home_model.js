// Read-only Home projection. Existing curriculum, question and progress owners remain authoritative.
(function () {
  'use strict';
  const palettes = {
    materials:['#059669','#047857','#E8F7F1'], math:['#DB2777','#BE185D','#FDF0F6'],
    mechanics:['#D97706','#92400E','#FFF7E8'], fluid:['#2563EB','#1D4ED8','#EFF5FF'],
    electrical:['#EA580C','#C2410C','#FFF2EA'], cs:['#8B5CF6','#6D28D9','#F4EFFF']
  };
  function coverage(ids, records, complete) {
    if (!complete || !Array.isArray(ids) || ids.some(id=>typeof id!=='string'||!id)) return null;
    const available = new Set(ids), attempted = new Set();
    for (const row of records || []) if (available.has(row.question_id) &&
      Number(row.correct_count) + Number(row.incorrect_count) > 0) attempted.add(row.question_id);
    return {attempted:attempted.size,total:available.size,percent:available.size?Math.round(100*attempted.size/available.size):0};
  }
  function build({enrollment,semesters,source,subjects={},learning}) {
    if (enrollment?.status!=='ready'||semesters?.status!=='ready') return [];
    const roster = window.MoraEnrolledDashboard?.build(enrollment,source,semesters) || [];
    return roster.map(module=>{
      const subject=Object.hasOwn(subjects,module.key)?subjects[module.key]:null;
      const loaded=!!subject && (subject._questionsLoaded===true || window.MoraSubjectData?.isSubjectLoaded(module.key)===true);
      const ids=loaded?['pastUnit','pastPaper','allTarget'].flatMap(bucket=>(subject[bucket]||[]).map(q=>q.id)):null;
      // Published-session summaries do not contain question identities. Never turn them into coverage.
      const history=learning?.homePerformance;
      const authored=source.getModuleEntries?.(module.key);
      const metadataIncomplete=typeof source.getModuleEntries==='function' &&
        (!authored || authored.units?.length>0 || authored.papers?.length>0);
      const published=metadataIncomplete || history?.publishedModules?.includes(module.key);
      const rows=(history?.rows||[]).filter(row=>row.subject===module.key);
      const reliable=!!history?.complete && !published && !history?.pendingModules?.includes(module.key) && !!subject;
      const stats=learning?.bySubject?.[module.key];
      return {...module,palette:Object.hasOwn(palettes,module.key)?palettes[module.key]:['#3B5BFF','#253ECC','#EEF2FF'],
        inventoryLoaded:loaded,hasBundled:!!subject,questionCount:!published&&ids&&ids.every(id=>typeof id==='string'&&id)?new Set(ids).size:null,
        coverage:coverage(ids,rows,reliable),accuracy:stats?.attempted>0?stats.accuracy:null};
    });
  }
  function initial(modules,sessions) {
    const keys=new Set(modules.map(m=>m.key));
    const recent=(sessions||[]).filter(s=>keys.has(s.subject)&&Number.isFinite(Date.parse(s.completed_at)))
      .sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at))[0];
    return recent?.subject||modules[0]?.key||null;
  }
  window.MoraHomeModel=Object.freeze({build,coverage,initial});
})();
