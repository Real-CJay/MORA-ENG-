// Shared, metadata-only selection rules for Curriculum Admin and Content Studio.
(function () {
  'use strict';
  const id=/^[a-z][a-z0-9_-]{0,63}$/;
  const usable=row=>row.status!=='archived';
  function validate(data,required=false){
    if(data?.contentMetadataVersion===undefined&&!required)return data;
    if(data?.contentMetadataVersion!==2)throw Error('CONTENT_METADATA_REQUIRED');
    if(data.visibility!=='admin'||data.schemaVersion!==1||data.identityVersion!==1||!Number.isSafeInteger(data.revision)||data.revision<1)throw Error('INVALID_CONTENT_CATALOG');
    for(const type of ['semesters','departments','streams','modules','placements','units','papers']){
      if(!Array.isArray(data[type])||data[type].length>10000)throw Error('INVALID_CONTENT_CATALOG');
      const ids=new Set(),keys=new Set();
      for(const row of data[type]){
        if(!row||typeof row.id!=='string'||!id.test(row.id)||ids.has(row.id)||!['draft','published','archived'].includes(row.status))throw Error('INVALID_CONTENT_CATALOG');
        ids.add(row.id);
        if(type!=='placements'&&(typeof row.label!=='string'||!row.label.trim()||[...row.label].length>(['units','papers'].includes(type)?120:160)))throw Error('INVALID_CONTENT_CATALOG');
        if(type==='units'||type==='papers'){
          const key=type==='units'?row.unit_key:row.paper_key;
          if(!data.placements.some(p=>p.id===row.placement_id)||!Number.isInteger(row.sort_order))throw Error('INVALID_CONTENT_CATALOG');
          if(type==='units'?(!Number.isInteger(key)||key<1||key>2147483647):(typeof key!=='string'||!key||key!==key.trim()||[...key].length>120))throw Error('INVALID_CONTENT_CATALOG');
          const unique=JSON.stringify([row.placement_id,key]);if(keys.has(unique))throw Error('INVALID_CONTENT_CATALOG');keys.add(unique);
        }
      }
    }
    return data;
  }
  function options(data,selection){
    const semesters=data.semesters.filter(usable);
    const semester=semesters.find(r=>r.id===selection.semesterId);
    const departments=semester?data.departments.filter(r=>usable(r)&&r.semester_id===semester.id):[];
    const department=departments.find(r=>r.id===selection.departmentId);
    const streams=department?data.streams.filter(r=>usable(r)&&r.department_id===department.id):[];
    const stream=streams.find(r=>r.id===selection.streamId);
    const placements=semester?data.placements.filter(r=>usable(r)&&r.semester_id===semester.id&&(r.department_id||'')===(department?.id||'')&&(r.stream_id||'')===(stream?.id||'')):[];
    const modules=data.modules.filter(r=>usable(r)&&placements.some(p=>p.module_id===r.id));
    const module=modules.find(r=>r.id===selection.moduleKey);
    const placement=module&&placements.find(p=>p.module_id===module.id);
    const entries=placement?data[selection.bucket==='pastPaper'?'papers':'units'].filter(r=>usable(r)&&r.placement_id===placement.id):[];
    return {semesters,departments,streams,modules,placement,entries};
  }
  function resolve(data,selection){
    if(!['pastUnit','pastPaper'].includes(selection.bucket))return null;
    const choices=options(data,selection),entry=choices.entries.find(r=>r.id===selection.entryId);
    if(!entry)return null;
    return {moduleKey:choices.placement.module_id,placementId:entry.placement_id,bucket:selection.bucket,entryId:entry.id,
      unitOrPaper:selection.bucket==='pastPaper'?entry.paper_key:String(entry.unit_key),
      year:selection.bucket==='pastPaper'?entry.paper_key:'',
      // IDs, unlike labels or stripped year strings, preserve distinct contexts.
      idPrefix:entry.id};
  }
  window.MoraCurriculumContent={validate,options,resolve};
})();
