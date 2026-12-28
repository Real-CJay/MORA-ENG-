// app_directory_data.js - Question Directory data helpers.
(function () {
  'use strict';

  const directoryData = window.MoraDirectoryData = window.MoraDirectoryData || {};
  const subjectData = window.MoraSubjectData;
  if (!subjectData) {
    throw new Error('MoraSubjectData must load before app_directory_data.js');
  }

  const sourceDefs = [
    ['pastUnit', 'Unit-wise Past Paper', 'pastUnit'],
    ['pastPaper', 'Full Past Paper', 'pastPaper'],
    ['targetNormal', 'Normal Target', 'targetNormal'],
    ['targetHard', 'Hard Target', 'targetHard']
  ];

  let published=[],request=0;
  function plain(blocks){
    if(Array.isArray(blocks))return blocks.map(plain).filter(Boolean).join(' ');
    if(!blocks)return '';
    if(typeof blocks==='string')return blocks;
    if(blocks.type==='image')return blocks.alt||'[Figure]';
    return plain(blocks.body||blocks.blocks||blocks.value||blocks.text||blocks.latex||'');
  }

  function textRows(pack,subjectKey,info,entry){
    const source=entry.bucket;
    const sourceLabel=sourceDefs.find(row=>row[0]===source)?.[1]||source;
    return pack.questions.map(item=>{
      const stimulus=pack.stimuli?.[item.stimulusId];
      const q={id:item.id,text:plain([stimulus?.body,item.body])||item.id,
        opts:item.options?.map(plain),exp:plain(item.explanation)};
      return {id:[subjectKey,source,entry.versionId,item.id].join(':'),published:true,
        subjectKey,subjectLabel:info.label,color:/^#[0-9a-f]{6}$/i.test(info.color)?info.color:'#3B5BFF',
        source,sourceLabel,unit:item.unit,unitLabel:pack.manifest?.units?.[item.unit]||'',
        year:item.year||entry.year||'',q};
    });
  }

  async function ensureDirectoryDataLoaded(isCurrent=()=>true) {
    const serial=++request;
    const current=()=>request===serial&&isCurrent();
    published=[];
    const legacy=await Promise.allSettled(Object.keys(SUBJECTS).map(key=>subjectData.ensureSubjectData(key)));
    let incomplete=legacy.some(result=>result.status==='rejected');
    const registry=window.MoraCurriculum;
    const locations=registry?.publicLocations?.()||[];
    const groups=[];
    if(!locations.length&&registry?.getStatus?.().error)incomplete=true;
    const tasks=locations.flatMap(loc=>{
      const entries=registry.getModuleEntries(loc.key,loc.placementId);
      if(!entries?.units.length&&!entries?.papers.length)return [];
      return sourceDefs.map(([bucket])=>({...loc,bucket,entries}));
    });
    let index=0;
    await Promise.all(Array.from({length:Math.min(tasks.length,3)},async()=>{
      while(current()&&index<tasks.length){
        const i=index++, {key,placementId,bucket,entries}=tasks[i];
        const scope={moduleKey:key,placementId,bucket,project:SUPABASE_URL};
        const allowed=new Set((bucket==='pastPaper'?entries.papers:entries.units).map(e=>e.id));
        const info=registry.getModuleInfo(key,placementId);
        groups[i]=[];
        let list,cached=false;
        try{
          const inventory=await publishedContentTransport('list',{placementId,bucket});
          if(inventory.moduleKey!==key||inventory.placementId!==placementId||
              !Array.isArray(inventory.entries)||inventory.entries.length>100)throw Error('Invalid directory inventory');
          list=inventory.entries;
        }catch(_){
          incomplete=true;
          cached=true;
          try{list=(await window.MoraPublishedCache.listReady(scope)).filter(e=>e.bucket===bucket);}
          catch(_){continue;}
        }
        for(const entry of list){
          if(!current())return;
          if(!allowed.has(entry.entryId)||entry.bucket!==bucket){incomplete=true;continue;}
          const target={...scope,entryId:entry.entryId};
          let pack;
          try{
            pack=cached?await window.MoraPublishedCache.openCached(target):
              await window.MoraPublishedContent.loadVersion(target,entry.versionId,publishedContentTransport);
            if(current())groups[i].push(...textRows(pack,key,info,entry));
          }catch(_){incomplete=true;}
          finally{pack?.release();}
        }
      }
    }));
    if(current())published=groups.flat();
    return {incomplete};
  }
  window.addEventListener?.('mora-auth-ready',()=>{request++;published=[];});

  function directoryRecords() {
    const rows = [];
    Object.entries(SUBJECTS).forEach(([subjectKey, s]) => {
      sourceDefs.forEach(([prop, label, source]) => {
        (s[prop] || []).forEach(q => {
          rows.push({
            id: `${subjectKey}:${source}:${q.id}`,
            subjectKey,
            subjectLabel: s.label,
            color: s.color,
            source,
            sourceLabel: label,
            unit: q.unit,
            unitLabel: q.unit ? (s.units?.[q.unit] || `Unit ${q.unit}`) : '',
            year: q.year || '',
            q
          });
        });
      });
    });
    return rows.concat(published);
  }

  directoryData.ensureDirectoryDataLoaded = ensureDirectoryDataLoaded;
  directoryData.directoryRecords = directoryRecords;

  window.ensureDirectoryDataLoaded = ensureDirectoryDataLoaded;
  window.directoryRecords = directoryRecords;
})();
