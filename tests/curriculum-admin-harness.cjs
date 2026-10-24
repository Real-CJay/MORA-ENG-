const fixture=require('./curriculum-fixture.cjs');
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
exports.html=()=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Curriculum admin test</title><link rel="stylesheet" href="/quiz_style.css"><style>body{padding:16px}button{margin:3px;max-width:100%;white-space:normal}summary{cursor:pointer}details details{margin-left:16px}</style></head><body>
<h1>Local synthetic curriculum admin</h1><p>No live backend, real question banks or progress saves.</p>
<button onclick="location.reload()">Reset fixture</button><button onclick="testAccount('admin',true)">Admin</button><button onclick="testAccount('student',false)">Student</button><button onclick="testAccount(null,false)">Guest</button>
<button onclick="testOnline=!testOnline;dispatchEvent(new Event(testOnline?'online':'offline'))">Toggle offline</button>
<div id="host"></div>
<script>
const SUBJECTS=${json(fixture.subjects())};let testCatalog=${json(fixture.contentSnapshot())};
testCatalog.modules.push({id:'archived',label:'Archived fixture',description:'',status:'archived',sort_order:0,color:'#6c8bef',icon:'book',content_kind:'none'});
for(const p of testCatalog.placements)p.auto_enroll=false;
let testUser='admin',testAdmin=true,authGeneration=0,testOnline=true,testWrites=[],testFailure='',testReadHook=null,testWriteHook=null;
Object.defineProperty(navigator,'onLine',{get:()=>testOnline,configurable:true});
function isAdmin(){return testAdmin;}function getUserId(){return testUser;}
function testAccount(id,admin){testUser=id;testAdmin=admin;authGeneration++;dispatchEvent(new Event('mora-auth-ready'));mountTabs();}
function renderAdminStatistics(){return Promise.resolve('<p>Synthetic statistics</p>');}function renderAdminSettings(){return '<p>Synthetic settings</p>';}
async function testRpc(name,args){
 if(!testOnline)throw Error('Offline');
 if(name==='curriculum_snapshot'){
  if(testReadHook)await testReadHook();
  if(args.p_admin&&!testAdmin)return {error:{message:'ADMIN_REQUIRED'}};
  const result=structuredClone(testCatalog);result.visibility=args.p_admin?'admin':'published';
  if(!args.p_admin){
   for(const key of ['semesters','departments','streams','modules','placements','department_identities','stream_identities','units','papers'])if(result[key])result[key]=result[key].filter(r=>r.status==='published');
   result.stream_identities=result.stream_identities.filter(s=>result.department_identities.some(d=>d.id===s.department_identity_id));
   result.departments=result.departments.filter(d=>result.semesters.some(s=>s.id===d.semester_id)&&(!d.identity_id||result.department_identities.some(i=>i.id===d.identity_id)));
   result.streams=result.streams.filter(s=>result.departments.some(d=>d.id===s.department_id)&&(!s.identity_id||result.stream_identities.some(i=>i.id===s.identity_id)));
   result.placements=result.placements.filter(p=>result.semesters.some(s=>s.id===p.semester_id)&&result.modules.some(m=>m.id===p.module_id)&&(!p.department_id||result.departments.some(d=>d.id===p.department_id))&&(!p.stream_id||result.streams.some(s=>s.id===p.stream_id)));
   for(const key of ['units','papers'])if(result[key])result[key]=result[key].filter(r=>result.placements.some(p=>p.id===r.placement_id));
  }
  for(const type of ['departments','streams'])for(const row of result[type]){const i=result[type==='departments'?'department_identities':'stream_identities'].find(i=>i.id===row.identity_id);if(i)row.label=i.label;}
  return {data:result};
 }
 if(!testAdmin)return {error:{message:'ADMIN_REQUIRED'}};
 testWrites.push(structuredClone(args));if(testWriteHook)await testWriteHook();
 if(args.p_revision!==testCatalog.revision)return {error:{message:'CATALOG_CONFLICT'}};
 if(testFailure==='before'){testFailure='';throw Error('Lost connection');}
 if(args.p_entity==='module_placements'){
  const owner=testCatalog.department_identities.find(i=>i.id===args.p_patch.department_identity_id),dep=testCatalog.departments.find(d=>d.id===args.p_patch.department_id);
  if(!owner||!dep||dep.identity_id!==owner.id||dep.semester_id!==args.p_patch.semester_id)return {error:{message:'INVALID_DEPARTMENT_MODULE'}};
  testCatalog.modules.push({id:args.p_id,label:args.p_patch.label,description:args.p_patch.description||'',status:'draft',sort_order:args.p_patch.sort_order||0,color:'#6c8bef',icon:'book',content_kind:'none',department_identity_id:owner.id});
  testCatalog.placements.push({id:args.p_patch.placement_id,module_id:args.p_id,semester_id:args.p_patch.semester_id,department_id:args.p_patch.department_id,stream_id:args.p_patch.stream_id||null,status:'draft',sort_order:args.p_patch.sort_order||0});
  testCatalog.revision+=2;if(testFailure==='after'){testFailure='';throw Error('Lost acknowledgement');}return {data:testCatalog.revision};
 }
 const rows=testCatalog[args.p_entity],row=rows.find(r=>r.id===args.p_id);
 if(['units','papers'].includes(args.p_entity)){
  const parent=testCatalog.placements.find(p=>p.id===(row?.placement_id||args.p_patch.placement_id));
  const key=args.p_entity==='units'?'unit_key':'paper_key';
  if(!parent)return {error:{message:'INVALID_PLACEMENT_PARENT'}};
  if(row?.status==='archived')return {error:{message:'ARCHIVED_READ_ONLY'}};
  if(args.p_patch.status==='published'&&parent.status!=='published')return {error:{message:'PARENT_NOT_PUBLISHED'}};
  if(args.p_action==='create'&&rows.some(r=>r.placement_id===parent.id&&r[key]===args.p_patch[key]))return {error:{message:'DUPLICATE_CONTENT_KEY'}};
 }
 if(args.p_action==='create'){
  if(row)return {error:{message:'CATALOG_ID_EXISTS'}};
  if(args.p_entity==='placements'){
   const module=testCatalog.modules.find(m=>m.id===args.p_patch.module_id),dep=testCatalog.departments.find(d=>d.id===args.p_patch.department_id);
   if(module?.department_identity_id&&module.department_identity_id!==dep?.identity_id)return {error:{message:'DEPARTMENT_MODULE_SCOPE_MISMATCH'}};
  }
  rows.push({id:args.p_id,label:'',description:'',status:'draft',sort_order:0,color:'#6c8bef',icon:'book',content_kind:'none',...args.p_patch});
 }else Object.assign(row,args.p_patch);
 testCatalog.revision++;
 if(testFailure==='after'){testFailure='';throw Error('Lost acknowledgement');}
 return {data:testCatalog.revision};
}
</script>
<script src="/js/curriculum_registry.js"></script><script src="/js/curriculum_content_metadata.js"></script><script src="/js/app_curriculum_admin.js"></script><script src="/js/app_content_studio.js"></script><script src="/js/app_admin_tabs.js"></script>
<script>
window.MoraSampleExplorer={open:({host})=>host.textContent='Synthetic sample bank',close:()=>{}};
function mountTabs(){document.getElementById('host').innerHTML=MoraAdminTabs.render();MoraAdminTabs.mount();}
MoraCurriculum.initialize({project:'local-synthetic-admin',rpc:testRpc,accountGeneration:()=>authGeneration}).then(mountTabs);
</script></body></html>`;
