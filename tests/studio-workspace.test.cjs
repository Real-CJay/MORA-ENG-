const {test}=require('node:test'),assert=require('node:assert/strict');
const {IDBFactory}=require('fake-indexeddb');
require('../js/app_studio_workspace.js');
const id='00000000-0000-0000-0000-000000000001';
const data=()=>({formatVersion:1,selection:{semesterId:'sem1',departmentId:'',streamId:'',moduleKey:'synthetic',bucket:'pastUnit',entryId:'unit_one'},
  chunks:[{rawText:'synthetic unfinished JSON',index:1}],crops:[],chunkAnalysis:[],chunkDraft:'unfinished',analysisDraft:'',fullJsonText:'',mergedPack:null,tab:'validate',pdfName:'synthetic.pdf',currentPage:1,zoomLevel:1});
test('local records survive a new store instance and remain owner/backend scoped',async()=>{
  const db=new IDBFactory(),store=MoraStudioWorkspace.createStore(db);
  await store.save('project_one','owner_one',id,0,data(),'<img onerror=malicious>');
  const reopened=MoraStudioWorkspace.createStore(db);
  assert.equal((await reopened.read('project_one','owner_one',id)).data.chunkDraft,'unfinished');
  assert.equal(await reopened.read('project_two','owner_one',id),null);
  assert.equal((await reopened.list('project_one','owner_two')).length,0);
  assert.equal((await reopened.list('project_one','owner_one'))[0].data,undefined);
});
test('competing updates and stale deletes fail without changing the previous copy',async()=>{
  const store=MoraStudioWorkspace.createStore(new IDBFactory());await store.save('p','o',id,0,data(),'First');
  const changed=data();changed.chunkDraft='corrected';await store.save('p','o',id,1,changed,'Second');
  await assert.rejects(store.save('p','o',id,1,data(),'Stale'),/WORKSPACE_CONFLICT/);
  await assert.rejects(store.remove('p','o',id,1),/WORKSPACE_CONFLICT/);
  assert.equal((await store.read('p','o',id)).data.chunkDraft,'corrected');
  await store.remove('p','o',id,2);assert.equal(await store.read('p','o',id),null);
});
test('crop blobs survive reload; upload authority, invalid limits and absent storage are rejected',async()=>{
  const db=new IDBFactory(),store=MoraStudioWorkspace.createStore(db),d=data();
  d.crops=[{assetId:'synthetic_image',blob:new Blob(['synthetic png'],{type:'image/png'}),width:10,height:10}];
  await store.save('p','o',id,0,d,'Crop');
  const restored=await MoraStudioWorkspace.createStore(db).read('p','o',id);
  assert.equal(await restored.data.crops[0].blob.text(),'synthetic png');
  await assert.rejects(store.save('p','o',id,1,{...d,uploadTicket:'forbidden'},'Bad'),/WORKSPACE_INVALID/);
  await assert.rejects(store.save('p','o',id,1,{...d,selection:{...d.selection,accessToken:'forbidden'}},'Bad'),/WORKSPACE_INVALID/);
  const bad=data();bad.chunkDraft='x'.repeat(2097153);
  await assert.rejects(store.save('p','o',id,1,bad,'Bad'),/WORKSPACE_TEXT_LIMIT/);
  d.crops[0].width=4097;await assert.rejects(store.save('p','o',id,1,d,'Bad'),/WORKSPACE_CROP_LIMIT/);
  assert.equal((await store.read('p','o',id)).revision,1);
  await assert.rejects(MoraStudioWorkspace.createStore(null).list('p','o'),/WORKSPACE_STORAGE_UNAVAILABLE/);
});
