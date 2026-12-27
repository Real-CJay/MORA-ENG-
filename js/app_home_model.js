// Read-only Home projection. Existing curriculum, question and progress owners remain authoritative.
(function () {
  'use strict';
  const palettes = {
    materials:['#059669','#047857','#E8F7F1'], math:['#DB2777','#BE185D','#FDF0F6'],
    mechanics:['#D97706','#92400E','#FFF7E8'], fluid:['#2563EB','#1D4ED8','#EFF5FF'],
    electrical:['#EA580C','#C2410C','#FFF2EA'], cs:['#8B5CF6','#6D28D9','#F4EFFF']
  };
  function palette(key,label){
    const normalize=value=>String(value||'').toLowerCase().replace(/[^a-z]/g,'');
    const aliases={computerscience:'cs',computing:'cs',mathematics:'math',maths:'math',fluidmechanics:'fluid',fluiddynamics:'fluid',materialscience:'materials',materialsscience:'materials',electricalengineering:'electrical',staticsanddynamics:'mechanics'};
    const alias=value=>Object.hasOwn(aliases,normalize(value))?aliases[normalize(value)]:null;
    const canonical=Object.hasOwn(palettes,key)?key:alias(key)||alias(label);
    return window.MoraDesktopUI?.moduleTheme(key,label)||(canonical&&Object.hasOwn(palettes,canonical)?palettes[canonical]:null)||['#3B5BFF','#253ECC','#EEF2FF'];
  }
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
    const semesterLabels=new Map((source.getSemesters?.()||[]).map(row=>[row.id,row.label]));
    const modules=roster.map(module=>{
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
      return {...module,palette:palette(module.key,module.label),
        semesterLabels:[...semesterLabels].filter(([id,label])=>label&&module.locations.some(location=>location.semesterId===id)).map(([,label])=>label),
        inventoryLoaded:loaded,hasBundled:!!subject,questionCount:!published&&ids&&ids.every(id=>typeof id==='string'&&id)?new Set(ids).size:null,
        coverage:coverage(ids,rows,reliable),accuracy:stats?.attempted>0?stats.accuracy:null,
        ...detail({key:module.key,subject:loaded?subject:null,learning,publishedComplete:loaded&&!published,historyComplete:reliable}),
        detailReady:loaded&&!published};
    });
    const dates=new Map();
    for(const s of learning?.sessions||[]){const at=Date.parse(s.completed_at);if(Number.isFinite(at))dates.set(s.subject,Math.max(at,dates.get(s.subject)||0));}
    return modules.map((m,i)=>({...m,order:i})).sort((a,b)=>(dates.get(b.key)||0)-(dates.get(a.key)||0)||a.order-b.order).slice(0,5);
  }
  function detail({key,subject,learning,entries=[],answers=[],authored,publishedComplete=true,historyComplete=true}) {
    const attempted=new Set(), recent=[], inventory=new Map(), groups=new Map();
    const rows=learning?.homePerformance?.rows||[];
    for(const row of rows)if(row.subject===key&&Number(row.correct_count)+Number(row.incorrect_count)>0)attempted.add('legacy:'+row.question_id);
    for(const row of learning?.recentAnswers||[])if(row.subject===key)recent.push({id:'legacy:'+row.question_id,at:Date.parse(row.answered_at)||0});
    const hasLegacy=Boolean(subject&&['pastUnit','pastPaper','allTarget','targetNormal','targetHard'].some(b=>Array.isArray(subject[b])&&subject[b].length>0));
    if(hasLegacy)for(const [unit,label] of Object.entries(subject?.units||{}))groups.set('legacy:'+unit,{key:'legacy:'+unit,unitKey:Number(unit),label,kind:'legacy',ids:new Set()});
    if(hasLegacy)for(const bucket of ['pastUnit','pastPaper','allTarget','targetNormal','targetHard'])for(const q of subject?.[bucket]||[]){
      if(typeof q.id!=='string'||!q.id)continue;
      const id='legacy:'+q.id;inventory.set(id,true);
      if(bucket!=='pastPaper')for(const unit of q.unitKeys||[q.unit])groups.get('legacy:'+unit)?.ids.add(id);
    }
    const indexed=window.MoraPublishedMenu?.index(entries)||[];
    const progress=window.MoraPublishedMenu?.progress(entries,answers)||{};
    for(const q of indexed){const id='published:'+q.versionId+':'+q.id;inventory.set(id,true);if(progress[q.id]?.completed)attempted.add(id);}
    for(const row of answers)recent.push({id:'published:'+row.content_version_id+':'+row.question_id,at:Date.parse(row.answered_at)||0});
    for(const unit of !hasLegacy?(window.MoraPublishedMenu?.unitGroups(entries,authored,['pastUnit','pastPaper','targetNormal','targetHard'])||[]):[]){
      const id='published:'+unit.unitKey;
      groups.set(id,{key:id,unitKey:unit.unitKey,label:unit.label,kind:'published',ids:new Set(indexed.filter(q=>(q.unitKeys||[q.unit]).includes(unit.unitKey)).map(q=>'published:'+q.versionId+':'+q.id))});
    }
    const complete=publishedComplete;
    const reliable=complete&&publishedComplete&&historyComplete;
    const topics=[...groups.values()].filter(g=>g.ids.size).map(g=>{
      const count=[...g.ids].filter(id=>attempted.has(id)).length;
      return {...g,ids:undefined,count:g.ids.size,attempted:reliable?count:null,completed:reliable&&count===g.ids.size,
        recent:Math.max(0,...recent.filter(r=>g.ids.has(r.id)).map(r=>r.at))};
    });
    const recentTopic=reliable?topics.filter(t=>!t.completed&&t.recent).sort((a,b)=>b.recent-a.recent)[0]:null;
    const featured=!reliable?topics[0]:recentTopic||topics.find(t=>!t.completed)||topics.slice().sort((a,b)=>b.recent-a.recent)[0];
    const total=inventory.size,done=[...inventory.keys()].filter(id=>attempted.has(id)).length;
    return {topics,featuredKey:featured?.key||null,questionCount:publishedComplete&&complete?total:null,
      coverage:reliable?{attempted:done,total,percent:total?Math.round(done/total*100):0}:null};
  }
  function windowTopics(topics,key){
    const index=Math.max(0,topics.findIndex(t=>t.key===key));
    const start=Math.min(Math.max(0,index-1),Math.max(0,topics.length-4));
    return topics.slice(start,start+4);
  }
  function initial(modules,sessions) {
    const keys=new Set(modules.map(m=>m.key));
    const recent=(sessions||[]).filter(s=>keys.has(s.subject)&&Number.isFinite(Date.parse(s.completed_at)))
      .sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at))[0];
    return recent?.subject||modules[0]?.key||null;
  }
  window.MoraHomeModel=Object.freeze({build,coverage,initial,detail,windowTopics});
})();
