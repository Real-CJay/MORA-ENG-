// Synthetic metadata and question identities only. No real bank imports.
function subjects(){return Object.fromEntries(['materials','mechanics','fluid','math'].map(key=>[key,{
  key,label:'Synthetic '+key,desc:'Synthetic fixture',semesterId:'sem1',departmentIds:['all'],
  color:'#6c8bef',icon:'📘',units:{1:'Synthetic unit'},pastUnit:[{id:'__dev_synthetic_curriculum_'+key}],pastPaper:[],allTarget:[]
}]));}
function snapshot(revision=1){
  const row=(id,label)=>({id,label,status:'published',sort_order:0});
  return {schemaVersion:1,visibility:'published',revision,
    semesters:[{...row('sem1','Synthetic common semester'),kind:'common'},{...row('sem2','Synthetic departmental semester'),kind:'departmental'}],
    departments:[{...row('mechanical','Mechanical'),semester_id:'sem2'},{...row('civil','Civil'),semester_id:'sem2'}],
    streams:[{...row('mechatronics','Mechatronics'),department_id:'mechanical'}],
    modules:[...Object.keys(subjects()).map(id=>({...row(id,'Synthetic '+id),description:'Synthetic fixture',color:'#6c8bef',icon:'book',content_kind:'bundled',department_identity_id:null})),
      {...row('empty','Empty module'),description:'No content yet',color:'#6c8bef',icon:'book',content_kind:'none',department_identity_id:null}],
    placements:[...Object.keys(subjects()).map(id=>({...row('sem1_'+id,''),module_id:id,semester_id:'sem1',department_id:null,stream_id:null})),
      {...row('shared_math',''),module_id:'math',semester_id:'sem2',department_id:'mechanical',stream_id:'mechatronics'},
      {...row('empty_module',''),module_id:'empty',semester_id:'sem1',department_id:null,stream_id:null}]
  };
}
function identitySnapshot(){
 const data=snapshot();data.identityVersion=1;
 data.department_identities=['mechanical','civil'].map(id=>({id:'identity_'+id,label:id==='mechanical'?'Mechanical':'Civil',status:'published',sort_order:0}));
 data.stream_identities=[{id:'identity_mechatronics',label:'Mechatronics',department_identity_id:'identity_mechanical',status:'published',sort_order:0}];
 for(const d of data.departments)d.identity_id='identity_'+d.id;
 data.streams[0].identity_id='identity_mechatronics';return data;
}
function contentSnapshot(){
 const data=identitySnapshot();data.contentMetadataVersion=2;
 data.units=[{id:'unit_math_one',placement_id:'sem1_math',unit_key:1,label:'Synthetic unit one',status:'published',sort_order:0},
 {id:'unit_math_draft',placement_id:'sem1_math',unit_key:2,label:'Synthetic draft unit',status:'draft',sort_order:1},
 {id:'unit_math_sem2',placement_id:'shared_math',unit_key:1,label:'Different semester unit',status:'published',sort_order:0}];
 data.papers=[{id:'paper_math_2024',placement_id:'sem1_math',paper_key:'2024 Batch A',label:'Synthetic 2024 paper',status:'published',sort_order:0}];
 return data;
}
module.exports={subjects,snapshot,identitySnapshot,contentSnapshot};
