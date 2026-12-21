const {test,before,after,beforeEach}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {webcrypto}=require('node:crypto'),{fixture}=require('./content-upload-fixture.cjs');
let f;before(async()=>{f=await fixture({scoped:true});});beforeEach(async()=>f.resetRate());after(async()=>f?.db.close());
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.isConnected=true;this.textContent='';this.value='';this.files=[];this._style={};}
 get style(){return this._style;}set style(v){this._style=typeof v==='string'?{cssText:v}:v;}
 append(...xs){this.children.push(...xs);}prepend(...xs){this.children.unshift(...xs);}appendChild(x){this.append(x);}replaceChildren(...xs){this.children=xs;}
 setAttribute(k,v){this[k]=v;}addEventListener(k,fn){if(fn)(this.handlers[k]||=[]).push(fn);}focus(){}
 querySelector(sel){return all(this).find(x=>sel[0]==='#'?x.id===sel.slice(1):x.tag===sel);}
 click(){if(this.disabled)return;for(const fn of this.handlers.click||[])fn({target:this,preventDefault(){}});}
 getBoundingClientRect(){return {left:10,top:20,width:200,height:300};}
 setPointerCapture(id){this.captured=id;}hasPointerCapture(id){return this.captured===id;}releasePointerCapture(){this.captured=null;}
 getContext(){return {drawImage:(...args)=>{this.drawn=args;}};}toBlob(fn){fn(new Blob(['synthetic image'],{type:'image/png'}));}
}
const all=e=>[e,...e.children.flatMap(all)],text=e=>all(e).map(x=>x.textContent).join(' ');
async function settle(host,label){for(let i=0;i<2000;i++){if(text(host).includes(label))return;await new Promise(setImmediate);}assert.fail(text(host));}
function ui(receipts=new Map(),indexedDB,workspaceHooks){
 const host=new Element('div'),calls=[],copied=[],writes=[],catalog=structuredClone(f.catalog),c={console,DOMException,AbortController,crypto:webcrypto,Blob,File,TextEncoder,Uint8Array,URL,setTimeout,clearTimeout,structuredClone,indexedDB,
  AbortSignal,navigator:{onLine:true,clipboard:{writeText:async value=>{copied.push(value);}}},document:{createElement:t=>new Element(t),createTextNode:t=>Object.assign(new Element('#text'),{textContent:t})},
  sessionStorage:{getItem:k=>receipts.get(k)||null,setItem:(k,v)=>receipts.set(k,v),removeItem:k=>receipts.delete(k)},
  owner:f.admin,admin:true,authGeneration:0,SUPABASE_URL:'http://local.test',SUPABASE_ANON:'synthetic',confirm:()=>true,handlers:{}};
 c.window=c;c.getUserId=()=>c.owner;c.isAdmin=()=>c.admin;c.addEventListener=(n,fn)=>(c.handlers[n]||=[]).push(fn);c.removeEventListener=()=>{};
 c.MoraCurriculum={adminSnapshot:async()=>structuredClone(catalog),write:async(entity,action,id,patch,revision)=>{
  writes.push({entity,action,id,patch,revision});
  if(!c.admin)throw Error('ADMIN_REQUIRED');
  if(c.writeHold)await c.writeHold;
  if(revision!==catalog.revision)throw Error('CATALOG_CONFLICT');
  if(action==='create'){
    if(catalog[entity].some(row=>row.id===id||row.placement_id===patch.placement_id&&row[entity==='units'?'unit_key':'paper_key']===patch[entity==='units'?'unit_key':'paper_key']))throw Error('DUPLICATE');
    catalog[entity].push({id,...patch});
  }else{
    const row=catalog[entity].find(row=>row.id===id);if(!row)throw Error('CATALOG_NOT_FOUND');Object.assign(row,patch);
  }
  catalog.revision++;
  if(c.loseWrite){c.loseWrite=false;throw Error('Lost acknowledgement');}
  return catalog.revision;
 }};
 const pendingFetches=new Set();
 const simulatedFetch=async(url,options)=>{
  if(options.signal.aborted)throw new DOMException('Aborted','AbortError');
  if(String(url).endsWith('/pdf.worker.min.js')){
    assert.match(options.integrity,/^sha384-/);return new Response('synthetic worker');
  }
  if(options.method==='PUT'){
    const slot=await f.manage(f.admin,'slot',{uploadId:c.slot});
    if(f.objects.has(slot.objectKey))return new Response(null,{status:412});
    f.objects.set(slot.objectKey,new Uint8Array(await options.body.arrayBuffer()));return new Response();
  }
  const input=JSON.parse(options.body);calls.push(input);if(c.hold)await c.hold;
  let response=await f.handler(new Request(url,options));
  if(input.action==='reserve'&&response.ok){
    // Model a completed HTTP response without leaving a cloned stream branch
    // alive when the UI deliberately discards a late account's response.
    const data=await response.json();c.slot=data.uploadId;
    response=Response.json(data,{status:response.status,headers:response.headers});
  }
  if(input.action===c.lose){c.lose=null;throw Error('Lost acknowledgement');}return response;
 };
 c.fetch=(...args)=>{const task=simulatedFetch(...args);pendingFetches.add(task);task.then(()=>pendingFetches.delete(task),()=>pendingFetches.delete(task));return task;};
 const drain=async()=>{while(pendingFetches.size)await Promise.allSettled([...pendingFetches]);};
 vm.createContext(c);vm.runInContext('const _sb={auth:{getSession:async()=>({data:{session:{access_token:owner,user:{id:owner}}}})}};',c);
 for(const file of ['curriculum_content_metadata.js','content_schema.js','app_content_upload.js',...(indexedDB?['app_studio_workspace.js']:[]),'app_content_studio.js']){
  if(file==='app_content_studio.js'&&workspaceHooks){const original=c.MoraStudioWorkspace;
   c.MoraStudioWorkspace={...original,createStore:()=>workspaceHooks(original.createStore(),c)};}
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js',file),'utf8'),c);
 }
 c.MoraContentStudio.open({host});
 const click=label=>{const b=all(host).find(x=>x.tag==='button'&&x.textContent===label);assert.ok(b,label);b.click();};
 const select=(name,value)=>{const el=all(host).find(x=>x.name===name);assert.ok(el,name);el.value=value;for(const fn of el.handlers.change||[])fn({target:el});};
 const input=(name,value)=>{const el=all(host).find(x=>x.name===name);assert.ok(el,name);el.value=value;for(const fn of el.handlers.input||[])fn({target:el});};
 async function assemble(mutate=()=>{}){
  await settle(host,'Choose a unit');select('semesterId','sem1');select('moduleKey','math');select('entryId','unit_math_one');click('3. Validate & Merge');
  const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[{id:'studio_ui_question',source:{order:1,qno:'1'},type:'mcq',unit:1,body:[{type:'text',value:'Choose two.'}],options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'}}]};
  mutate(pack);all(host).find(x=>x.tag==='textarea').value='```json\n'+JSON.stringify(pack)+'\n```';click('Validate & Add Chunk');
 }
 return {c,host,calls,copied,writes,catalog,click,select,input,assemble,receipts,drain};
}
test('cropper supports touch, mouse and pen at scaled coordinates and cancels interrupted drags',async()=>{
 const u=ui();await u.assemble(pack=>{pack.images.synthetic_figure={src:'synthetic_figure.png'};pack.questions[0].body.push({type:'image',assetId:'synthetic_figure'});});
 u.click('Merge & Save to Studio');u.click('4. Guided Cropping');
 u.c.pdfjsLib={GlobalWorkerOptions:{},getDocument:()=>({promise:Promise.resolve({numPages:1,destroy(){},getPage:async()=>({getViewport:({scale})=>({width:200*scale,height:300*scale}),render:()=>({promise:Promise.resolve(),cancel(){}})})})})};
 u.c.document.head={appendChild:script=>script.onload()};
 const input=all(u.host).find(x=>x.tag==='input'&&x.type==='file');input.files=[{arrayBuffer:async()=>new ArrayBuffer(0)}];
 await input.handlers.change[0]({target:input});
 const canvas=all(u.host).find(x=>x.tag==='canvas');assert.match(canvas.style.cssText,/touch-action:none/);
 assert.ok(all(u.host).some(x=>x.className==='studio-crop-layout'));
 assert.ok(all(u.host).some(x=>x.className==='studio-crop-checklist'));
 const fire=(name,x,y,id=1,type='touch',extra={})=>{for(const fn of canvas.handlers[name]||[])fn({clientX:x,clientY:y,pointerId:id,pointerType:type,isPrimary:true,button:0,preventDefault(){},...extra});};
 const save=all(u.host).find(x=>x.tag==='button'&&x.textContent==='Save Crop');
 const controls=all(u.host).find(x=>x.children.includes(save));
 assert.equal(controls.className,'studio-crop-assignment');
 assert.equal(controls.children.find(x=>x.tag==='select')['aria-label'],'Image to assign this crop to');
 controls.children.find(x=>x.tag==='select').value='synthetic_figure';
 fire('pointerdown',30,40);fire('pointermove',100,120,2);assert.equal(canvas.captured,1);
 fire('pointerup',90,100);assert.equal(canvas.captured,null);assert.equal(controls.style.display,'flex');
 const created=[],create=u.c.document.createElement;u.c.document.createElement=tag=>{const e=create(tag);created.push(e);return e;};
 u.click('Save Crop');assert.match(text(u.host),/All images cropped/);
 const output=created.find(x=>x.tag==='canvas');assert.equal(output.width,120);assert.equal(output.height,120);
 fire('pointerdown',40,50);fire('pointerup',40,50);assert.equal(controls.style.display,'none');
 fire('pointerdown',40,50);fire('pointermove',100,150);fire('pointercancel',100,150);assert.equal(controls.style.display,'none');
 fire('pointerdown',40,50);fire('lostpointercapture',40,50);assert.equal(controls.style.display,'none');
 fire('pointerdown',150,200,3,'mouse');fire('pointerup',-100,-100,3,'mouse');assert.equal(controls.style.display,'flex');
 const overlay=all(u.host).find(x=>x.style.cssText?.includes('border:2px dashed'));assert.equal(overlay.style.left,'0px');assert.equal(overlay.style.top,'0px');
 fire('pointerdown',40,50,4,'pen');fire('pointerup',110,130,4,'pen');assert.equal(controls.style.display,'flex');
 u.c.MoraContentStudio.close();
});

test('actual Studio resumes the same unit draft after a lost acknowledgement without auto-publishing',async()=>{
 const u=ui();await u.assemble();u.click('Merge & Save to Studio');u.click('5. Private Testing');u.c.lose='complete';u.click('Upload Private Draft');
 await settle(u.host,'Lost acknowledgement');const begin=u.calls.find(c=>c.action==='begin').payload;assert.equal(begin.placementId,'sem1_math');assert.equal(begin.entryId,'unit_math_one');
 u.click('Retry same draft');await settle(u.host,'Validated. Preview and test it');assert.equal(u.calls.filter(c=>c.action==='begin').at(-1).payload.operationId,begin.operationId);
 u.click('6. Public Release');assert.ok(all(u.host).some(x=>x.textContent==='Publish publicly'));
 u.click('Publish publicly');await settle(u.host,'Load and test the verified preview first');
 assert.equal(u.calls.filter(c=>c.action==='publish').length,0);
 u.click('1. Setup');u.select('semesterId','sem2');u.click('5. Private Testing');assert.ok(!text(u.host).includes('Load verified preview'));
 u.c.MoraContentStudio.close();
});
test('Studio packages every registered membership unit and preserves one canonical question',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');
 u.catalog.units.push({id:'unit_math_three',placement_id:'sem1_math',unit_key:3,label:'Synthetic secondary unit',status:'draft',sort_order:2});
 await f.db.exec("insert into public.curriculum_units(id,placement_id,unit_key,label,status) values('unit_math_three','sem1_math',3,'Synthetic secondary unit','draft')");
 try{
  u.click('Retry / refresh curriculum');await settle(u.host,'Choose a unit');
  await u.assemble(p=>{p.questions[0].unitKeys=[1,3];});
  u.click('Merge & Save to Studio');u.click('1. Setup');u.click('Publish folders shown above');
  await settle(u.host,'Curriculum folders published');
  assert.deepEqual(u.writes.map(w=>w.id),['unit_math_three']);
  u.click('5. Private Testing');
  const details=all(u.host).find(node=>node.tag==='details'&&node.querySelector('summary')?.textContent==='Tutor categories');
  assert.ok(details);
  details.open=true;
  details.handlers.toggle[0]();
  const category=details.querySelector('select');
  assert.equal(category.children[0].textContent,'Automatic (standard)');
  category.value='reasoning';
  category.handlers.change[0]();
  const hintsEditor=all(u.host).find(node=>node.tag==='details'&&node.querySelector('summary')?.textContent==='Question hints');
  assert.ok(hintsEditor);
  hintsEditor.open=true;hintsEditor.handlers.toggle[0]();
  const hints=all(hintsEditor).filter(node=>node.tag==='textarea');
  assert.equal(hints.length,2);
  hints[0].value='';hints[1].value='Compare the values.';
  u.click('Save hints');
  assert.match(text(hintsEditor),/Both hints are required/);
  hints[0].value='Start with the units.';
  u.click('Save hints');
  assert.match(text(hintsEditor),/Hints saved/);
  u.click('Upload Private Draft');
  await settle(u.host,'Validated. Preview and test it');
  const manifests=[...f.objects.values()].map(b=>{try{return JSON.parse(new TextDecoder().decode(b));}catch(_){return null;}})
   .filter(m=>m?.contentVersion===1&&m.units.some(x=>x.id===3));
  assert.equal(manifests.length,1);assert.deepEqual(manifests[0].units.map(u=>u.id),[1,3]);
  assert.equal(manifests[0].packs[0].questionCount,1);
  assert.deepEqual(manifests[0].questionUnits,{studio_ui_question:[1,3]});
  assert.deepEqual(manifests[0].questionTutorCategories,{studio_ui_question:'reasoning'});
  assert.deepEqual(manifests[0].questionHints,{studio_ui_question:['Start with the units.','Compare the values.']});
  const storedPacks=[...f.objects.values()].map(b=>{try{return JSON.parse(new TextDecoder().decode(b));}catch(_){return null;}}).filter(p=>p?.questions);
  assert.ok(storedPacks.every(p=>p.questions.every(q=>!Object.hasOwn(q,'unitKeys'))));
  assert.ok(storedPacks.every(p=>p.questions.every(q=>!Object.hasOwn(q,'tutorCategory'))));
  assert.ok(storedPacks.every(p=>p.questions.every(q=>!Object.hasOwn(q,'hints'))));
  assert.equal(u.calls.filter(c=>c.action==='begin').length,1);
 }finally{u.c.MoraContentStudio.close();await f.db.exec("delete from public.curriculum_units where id='unit_math_three'");}
});

test('Studio rejects a secondary unit that is not registered for the placement',async()=>{
 const u=ui();await u.assemble(p=>{p.questions[0].unitKeys=[1,999];});
 assert.match(text(u.host),/INVALID_UNIT/);assert.equal(u.calls.length,0);u.c.MoraContentStudio.close();
});

test('eligible paper uses scoped revision and requires verified preview before publication',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');
 u.select('semesterId','sem1');u.select('moduleKey','math');u.select('bucket','pastPaper');u.select('entryId','paper_math_2024');
 u.click('3. Validate & Merge');
 const pack={schemaVersion:2,subject:'math',bucket:'pastPaper',stimuli:{},images:{},questions:[{
  id:'studio_paper_Q001',source:{order:1,qno:'1'},type:'mcq',unit:1,year:'2024 Batch A',
  body:[{type:'text',value:'Synthetic choice'}],
  options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],
  answer:{mode:'single',value:'b'}
 }]};
 all(u.host).find(x=>x.tag==='textarea').value=JSON.stringify(pack);
 u.click('Validate & Add Chunk');u.click('Merge & Save to Studio');u.click('5. Private Testing');
 u.click('Upload Private Draft');await settle(u.host,'Validated. Preview and test it');
 const status=u.calls.find(x=>x.action==='publishStatus');
 assert.equal(status.payload.placementId,'sem1_math');
 assert.equal(status.payload.entryId,'paper_math_2024');
 u.click('6. Public Release');assert.ok(all(u.host).some(x=>x.textContent==='Publish publicly'));
 u.click('Publish publicly');await settle(u.host,'Load and test the verified preview first');
 assert.equal(u.calls.filter(x=>x.action==='publish').length,0);
 u.c.MoraContentStudio.close();
});
test('Studio finds and rechecks an already uploaded private draft without rebuilding JSON or uploading files',async()=>{
 const first=ui();await first.assemble();first.click('Merge & Save to Studio');first.click('5. Private Testing');
 first.click('Upload Private Draft');await settle(first.host,'Validated. Preview and test it');
 const draftId=first.calls.find(x=>x.action==='validate').payload.draftId;
 first.c.MoraContentStudio.close();
 const recovered=ui();recovered.click('6. Public Release');recovered.click('Find existing private drafts');
 await settle(recovered.host,'My private drafts');
 assert.ok(!text(recovered.host).includes('Manifest JSON'));
 recovered.click('Select and recheck');await settle(recovered.host,'Recheck passed');
 assert.equal(recovered.calls.find(x=>x.action==='status')?.payload.draftId,draftId);
 assert.equal(recovered.calls.find(x=>x.action==='validate')?.payload.draftId,draftId);
 assert.ok(!recovered.calls.some(x=>['begin','reserve','complete','publish'].includes(x.action)));
 assert.ok(text(recovered.host).includes('Publish publicly'));
 recovered.c.MoraContentStudio.close();
});
test('actual Studio rejects empty answers and invalid destination metadata before upload',async()=>{
 const a=ui();await a.assemble(p=>p.questions[0].answer={});assert.ok(text(a.host).includes('INVALID_ANSWER'));assert.ok(!text(a.host).includes('Merge & Save to Studio'));a.c.MoraContentStudio.close();
 const b=ui();await b.assemble(p=>p.questions[0].unit=99);assert.ok(text(b.host).includes('INVALID_UNIT'));assert.ok(!text(b.host).includes('Merge & Save to Studio'));assert.equal(b.calls.length,0);b.c.MoraContentStudio.close();
});
test('corrected chunk replaces its predecessor and shows its source range',async()=>{
 const u=ui();await u.assemble(p=>{p.questions[0].source={order:3,qno:'3'};});
 assert.match(text(u.host),/source 3–3/);
 u.click('Edit / replace');
 const field=all(u.host).find(x=>x.tag==='textarea'),pack=JSON.parse(field.value.replace(/^```json\s*|\s*```$/g,''));
 pack.questions[0].source={order:2,qno:'2'};field.value=JSON.stringify(pack);
 u.click('Validate & Replace Selected Chunk');
 assert.match(text(u.host),/Chunks \(1\/1 valid, 1 questions\)/);
 assert.match(text(u.host),/source 2–2/);
 assert.ok(!text(u.host).includes('source 3–3'));
 u.c.MoraContentStudio.close();
});
test('past-paper prompts require registered numeric units and explain missing-unit correction without guessing',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');u.select('bucket','pastPaper');u.select('entryId','paper_math_2024');
 u.click('Copy Prompt to Clipboard');await new Promise(setImmediate);assert.match(u.copied.at(-1),/"questionTypes": \["mcq", "code_output"\]/);assert.doesNotMatch(u.copied.at(-1),/algorithm_trace/);
 u.click('2. Master Prompts');u.click('Copy Master Prompt');await new Promise(setImmediate);
 assert.match(u.copied.at(-1),/unit: positive integer/);assert.match(u.copied.at(-1),/1 \(Synthetic unit one\)/);assert.match(u.copied.at(-1),/2 \(Synthetic draft unit\)/);assert.match(u.copied.at(-1),/year: MUST BE "2024 Batch A"/);assert.match(u.copied.at(-1),/numeric exact: \{"mode":"numeric","value":3\.14,"tolerance":0\}/);assert.doesNotMatch(u.copied.at(-1),/unit: string or number/);
 assert.match(u.copied.at(-1),/Include hints as exactly two short strings/);assert.match(u.copied.at(-1),/Hint 2 gives a more useful next step/);
 assert.match(u.copied.at(-1),/LIVE STUDIO LAYOUT RULES:/);assert.match(u.copied.at(-1),/Visual diagram MCQ options:/);assert.match(u.copied.at(-1),/1\. Short Title :: Statement text/);assert.match(u.copied.at(-1),/do not add matchMode to mode multiple/);assert.doesNotMatch(u.copied.at(-1),/"mode":"multiple","value":\["a","c"\],"matchMode"/);assert.match(u.copied.at(-1),/Do NOT emit interactive playground blocks for standard v1 uploads/);
 const chunkInput=()=>all(u.host).find(x=>x.tag==='textarea');
 chunkInput().value=JSON.stringify([{chunk:1,questions:'1-2',questionTypes:['algorithm_trace'],blockTypes:['text'],answerModes:['single']}]);u.click('Import Chunks');assert.match(text(u.host),/questionTypes must list only supported values/);
 chunkInput().value=JSON.stringify([{chunk:1,questions:'1-2',questionTypes:['code_output'],blockTypes:['text','code'],answerModes:['text']}]);u.click('Import Chunks');u.click('Copy');await new Promise(setImmediate);assert.match(u.copied.at(-1),/Every question needs a numeric unit/);assert.match(u.copied.at(-1),/"year":"2024 Batch A"/);
 u.click('3. Validate & Merge');
 const pack={schemaVersion:2,subject:'math',bucket:'pastPaper',stimuli:{},images:{},questions:[{id:'paper_synthetic_q1',source:{order:1,qno:'1'},type:'mcq',year:'2024 Batch A',body:[{type:'text',value:'Synthetic question'}],options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'}}]};
 const input=all(u.host).find(x=>x.tag==='textarea');input.value=JSON.stringify(pack);u.click('Validate & Add Chunk');assert.match(text(u.host),/INVALID_QUESTION_FIELDS/);
 u.click('Copy Correction Prompt');await new Promise(setImmediate);assert.match(u.copied.at(-1),/paper_synthetic_q1/);assert.match(u.copied.at(-1),/numeric "unit"/);assert.match(u.copied.at(-1),/1 \(Synthetic unit one\)/);assert.match(u.copied.at(-1),/question types/);assert.match(u.copied.at(-1),/ask me to classify/);
 assert.match(u.copied.at(-1),/Preserve existing.*hints/);
 pack.questions[0].unit='unknown';u.click('Remove');all(u.host).find(x=>x.tag==='textarea').value=JSON.stringify(pack);u.click('Validate & Add Chunk');assert.match(text(u.host),/INVALID_QUESTION_METADATA/);
 pack.questions[0].unit=1;u.click('Remove');all(u.host).find(x=>x.tag==='textarea').value=JSON.stringify(pack);u.click('Validate & Add Chunk');assert.match(text(u.host),/Chunk 1: ✓ Valid/);u.c.MoraContentStudio.close();
});
test('Setup creates placement-owned draft units and papers, selects them, and renames labels',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');
 u.click('New unit');u.input('unit_key','3');u.input('entry_label','Synthetic unit three');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 const unit=u.catalog.units.find(row=>row.unit_key===3);assert.equal(unit.placement_id,'sem1_math');assert.equal(unit.status,'draft');assert.equal(u.host.querySelector('#studio-entryId').value,unit.id);
 u.click('Rename selected');u.input('entry_label','Renamed synthetic unit');u.click('Save name');await settle(u.host,'Saved and confirmed');assert.equal(unit.label,'Renamed synthetic unit');assert.equal(unit.unit_key,3);
 u.click('New past paper');u.input('paper_key','2025 Session A');u.input('entry_label','Synthetic 2025 paper');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 const paper=u.catalog.papers.find(row=>row.paper_key==='2025 Session A');assert.equal(paper.placement_id,'sem1_math');assert.equal(paper.status,'draft');assert.equal(u.host.querySelector('#studio-bucket').value,'pastPaper');assert.equal(u.host.querySelector('#studio-entryId').value,paper.id);
 assert.equal(u.writes.length,3);assert.ok(u.writes.every(w=>w.entity==='units'||w.entity==='papers'));u.c.MoraContentStudio.close();
});
test('Setup assigns the next unit number when the number is left empty',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');
 u.click('New unit');assert.equal(all(u.host).find(x=>x.name==='unit_key').value,'');
 u.input('entry_label','Automatic unit');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 const first=u.catalog.units.find(row=>row.label==='Automatic unit');assert.equal(first.unit_key,3);
 u.click('New unit');u.input('entry_label','Automatic following unit');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 assert.equal(u.catalog.units.find(row=>row.label==='Automatic following unit').unit_key,4);
 assert.equal(u.writes[0].patch.unit_key,3);assert.equal(u.writes[1].patch.unit_key,4);u.c.MoraContentStudio.close();
});
test('Studio publishes existing folders with revision checks and never recreates them',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');
 const placement=u.catalog.placements.find(r=>r.id==='sem1_math'),unit=u.catalog.units.find(r=>r.id==='unit_math_one');
 placement.status='draft';unit.status='draft';
 u.click('Retry / refresh curriculum');await settle(u.host,'Choose a unit');
 u.select('semesterId','sem1');u.select('moduleKey','math');u.select('entryId','unit_math_one');
 const ids=u.catalog.units.map(r=>r.id);u.click('Publish folders shown above');await settle(u.host,'Curriculum folders published');
 assert.equal(placement.status,'published');assert.equal(unit.status,'published');
 assert.deepEqual(u.catalog.units.map(r=>r.id),ids);assert.ok(u.writes.every(r=>r.action==='update'));
 assert.deepEqual(u.writes.map(r=>r.revision),[1,2]);assert.equal(u.calls.length,0);
 u.c.MoraContentStudio.close();
});
test('Studio stops after an uncertain folder write, refreshes, and retries only remaining folders',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');
 u.catalog.placements.find(r=>r.id==='sem1_math').status='draft';u.catalog.units.find(r=>r.id==='unit_math_one').status='draft';
 u.click('Retry / refresh curriculum');await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');u.select('entryId','unit_math_one');
 u.c.loseWrite=true;u.click('Publish folders shown above');await settle(u.host,'Publishing stopped');
 assert.equal(u.writes.length,1);assert.equal(u.catalog.units.find(r=>r.id==='unit_math_one').status,'draft');
 u.click('Publish folders shown above');await settle(u.host,'Curriculum folders published');
 assert.deepEqual(u.writes.map(r=>r.id),['sem1_math','unit_math_one']);u.c.MoraContentStudio.close();
});
test('draft drawer starts collapsed, preserves hidden drafts and collapses after selection',async()=>{
 const u=ui();await u.assemble();u.click('Merge & Save to Studio');u.click('5. Private Testing');u.click('Upload Private Draft');await settle(u.host,'Validated.');
 u.click('6. Public Release');u.click('Find my private drafts');await settle(u.host,'My private drafts');
 const drawer=host=>all(host).find(x=>x.tag==='details'&&x.children.some(c=>c.tag==='summary'&&c.textContent.startsWith('My private drafts')));
 assert.equal(drawer(u.host).open,true);
 u.click('Hide');await settle(u.host,'Draft hidden');
 const checkbox=all(u.host).find(x=>x.tag==='input'&&x.type==='checkbox');checkbox.checked=true;for(const fn of checkbox.handlers.change)fn();
 assert.ok(all(u.host).some(x=>x.textContent==='Restore'));u.click('Restore');await settle(u.host,'Draft restored');
 u.click('Select and recheck');await settle(u.host,'Recheck passed');assert.equal(drawer(u.host).open,false);
 assert.ok(all(u.host).some(x=>x.textContent==='Publish publicly'));u.c.MoraContentStudio.close();
 const recovered=ui();recovered.click('6. Public Release');recovered.click('Find existing private drafts');await settle(recovered.host,'My private drafts');
 assert.equal(drawer(recovered.host).open,false);recovered.c.MoraContentStudio.close();
});
test('Setup imports an existing complete V2 JSON directly to Guided Cropping',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');u.select('entryId','unit_math_one');
 const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[{id:'direct_import_q1',type:'mcq',unit:1,body:[{type:'text',value:'Synthetic question'}],options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'}}]};
 u.input('full_json',JSON.stringify({...pack,subject:'wrong'}));u.click('Validate full JSON & open cropping');
 assert.match(text(u.host),/CHUNK_DESTINATION_MISMATCH/);assert.equal(u.host.querySelector('#studio-entryId').value,'unit_math_one');
 u.input('full_json','```json\n'+JSON.stringify(pack)+'\n```');u.click('Validate full JSON & open cropping');
 assert.match(text(u.host),/4\. Guided Cropping/);assert.match(text(u.host),/No image blocks found/);
 assert.equal(u.c.MoraContentStudio.canLeave(),true);u.click('5. Private Testing');assert.ok(text(u.host).includes('Upload Private Draft'));
 assert.equal(u.calls.length,0);u.c.MoraContentStudio.close();
});

test('Studio restores revalidated chunks/merged JSON after reload without cloud writes or upload recovery',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),rows=await store.list('http://local.test',f.admin);
 assert.equal(rows.length,1);const saved=await store.read('http://local.test',f.admin,rows[0].id);
 assert.equal(saved.data.chunks.length,1);assert.equal(saved.data.mergedPack.questions.length,1);
 assert.equal(saved.data.uploadPackage,undefined);u.c.MoraContentStudio.close();
 const recovered=ui(new Map(),db);await settle(recovered.host,'Restore');await settle(recovered.host,'Choose a unit');
 recovered.click('Restore');await settle(recovered.host,'Local copy rechecked');
 assert.match(text(recovered.host),/4\. Guided Cropping/);assert.match(text(recovered.host),/No image blocks found/);
 assert.equal(recovered.calls.length,0);assert.equal(recovered.writes.length,0);
 recovered.click('3. Validate & Merge');assert.match(text(recovered.host),/1\/1 valid/);recovered.c.MoraContentStudio.close();
});

test('unfinished pasted JSON autosaves and another owner cannot see or restore its workspace',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');u.select('entryId','unit_math_one');
 u.input('full_json','{unfinished synthetic JSON');await new Promise(resolve=>setTimeout(resolve,550));await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),rows=await store.list('http://local.test',f.admin);
 assert.equal((await store.read('http://local.test',f.admin,rows[0].id)).data.fullJsonText,'{unfinished synthetic JSON');
 u.c.MoraContentStudio.close();const other=ui(new Map(),db);other.c.owner=f.other;other.c.authGeneration++;
 for(const handler of other.c.handlers['mora-auth-ready'])handler();other.c.MoraContentStudio.open({host:other.host});
 await settle(other.host,'Choose a unit');assert.ok(!all(other.host).some(x=>x.tag==='button'&&x.textContent==='Restore'));
 assert.equal((await store.list('http://local.test',f.other)).length,0);other.c.MoraContentStudio.close();
});

test('changed curriculum rejects recovered merged content and retains the saved copy',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),rows=await store.list('http://local.test',f.admin),row=await store.read('http://local.test',f.admin,rows[0].id);
 row.data.mergedPack.subject='other';await store.save('http://local.test',f.admin,row.id,row.revision,row.data,'Invalid destination');u.c.MoraContentStudio.close();
 const recovered=ui(new Map(),db);await settle(recovered.host,'Restore');await settle(recovered.host,'Choose a unit');
 recovered.click('Restore');await settle(recovered.host,'Could not restore this workspace');
 assert.equal((await store.list('http://local.test',f.admin)).length,1);assert.equal(recovered.calls.length,0);
 assert.ok(!text(recovered.host).includes('No image blocks found'));recovered.c.MoraContentStudio.close();
});

test('UI conflict pauses autosave; explicit Save as new retains both competing copies',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),row=(await store.list('http://local.test',f.admin))[0];
 const other=await store.read('http://local.test',f.admin,row.id);other.data.chunkDraft='Other window draft';
 await store.save('http://local.test',f.admin,row.id,other.revision,other.data,'Other window');
 const draft=all(u.host).find(x=>x.tag==='textarea');draft.value='Current window draft';for(const handler of draft.handlers.input)handler();
 u.click('Save now');await settle(u.host,'Another window changed this workspace');
 assert.equal((await store.read('http://local.test',f.admin,row.id)).data.chunkDraft,'Other window draft');
 u.click('Save as new workspace');await settle(u.host,'Saved locally on this device');
 assert.equal((await store.list('http://local.test',f.admin)).length,2);u.c.MoraContentStudio.close();
});

test('failed local storage keeps the previous snapshot and never claims the changed input was saved',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db,(store,c)=>({...store,
  save:(...args)=>c.failLocal?Promise.reject(Error('WORKSPACE_QUOTA')):store.save(...args)}));
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),row=(await store.list('http://local.test',f.admin))[0];
 u.c.failLocal=true;u.click('1. Setup');u.input('full_json','unsaved synthetic edit');u.click('Save now');
 await settle(u.host,'Local save failed');assert.equal((await store.read('http://local.test',f.admin,row.id)).data.fullJsonText,'');
 assert.ok(!text(u.host).includes('Saved locally on this device'));u.c.MoraContentStudio.close();
});

test('account switch during local restore ignores the late recovered result',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');u.c.MoraContentStudio.close();
 let release;const gate=new Promise(resolve=>{release=resolve;});
 const recovered=ui(new Map(),db,store=>({...store,read:async(...args)=>{await gate;return store.read(...args);}}));
 await settle(recovered.host,'Restore');await settle(recovered.host,'Choose a unit');recovered.click('Restore');
 recovered.c.admin=false;recovered.c.authGeneration++;for(const handler of recovered.c.handlers['mora-auth-ready'])handler();
 release();await new Promise(setImmediate);await new Promise(setImmediate);
 assert.equal(text(recovered.host),'');assert.equal(recovered.calls.length,0);
});

test('unfinished text recovers even before Setup is complete; empty Studio does not warn on unload',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await settle(u.host,'Choose a unit');let prevented=false;
 for(const handler of u.c.handlers.beforeunload)handler({preventDefault(){prevented=true;}});
 assert.equal(prevented,false);
 u.input('full_json','unfinished synthetic text before setup');u.click('Save now');await settle(u.host,'Saved locally on this device');u.c.MoraContentStudio.close();
 const recovered=ui(new Map(),db);await settle(recovered.host,'Restore');await settle(recovered.host,'Choose a unit');
 recovered.click('Restore');await settle(recovered.host,'Local copy rechecked');
 assert.equal(all(recovered.host).find(x=>x.name==='full_json').value,'unfinished synthetic text before setup');
 assert.equal(recovered.calls.length,0);recovered.c.MoraContentStudio.close();
});

test('changing destination forks a local project instead of replacing its previously merged content',async()=>{
 const {IDBFactory}=require('fake-indexeddb'),db=new IDBFactory(),u=ui(new Map(),db);
 await u.assemble();u.click('Merge & Save to Studio');u.click('Save now');await settle(u.host,'Saved locally on this device');
 const store=u.c.MoraStudioWorkspace.createStore(),original=(await store.list('http://local.test',f.admin))[0];
 u.click('1. Setup');u.select('bucket','pastPaper');u.click('Save now');
 let rows=[];for(let i=0;i<200;i++){rows=await store.list('http://local.test',f.admin);if(rows.length===2)break;await new Promise(resolve=>setTimeout(resolve,5));}
 assert.equal(rows.length,2);const old=await store.read('http://local.test',f.admin,original.id);
 assert.equal(old.data.selection.entryId,'unit_math_one');assert.equal(old.data.mergedPack.questions.length,1);
 const next=await store.read('http://local.test',f.admin,rows.find(row=>row.id!==original.id).id);
 assert.equal(next.data.selection.bucket,'pastPaper');assert.equal(next.data.mergedPack,null);u.c.MoraContentStudio.close();
});
test('Setup reconciles a lost save acknowledgement and protects conflicting edits',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','math');
 u.click('New past paper');u.input('paper_key','2026 Session B');u.input('entry_label','Synthetic paper B');u.c.loseWrite=true;u.click('Save draft');await settle(u.host,'Saved and confirmed');
 assert.equal(u.catalog.papers.filter(row=>row.paper_key==='2026 Session B').length,1);assert.equal(u.writes.length,1);
 u.click('Rename selected');u.input('entry_label','Revised paper B');u.catalog.revision++;u.click('Save name');await settle(u.host,'Another edit changed the curriculum');
 assert.equal(u.catalog.papers.find(row=>row.paper_key==='2026 Session B').label,'Synthetic paper B');assert.equal(u.writes.length,2);
 u.click('Save name');await settle(u.host,'Saved and confirmed');assert.equal(u.catalog.papers.find(row=>row.paper_key==='2026 Session B').label,'Revised paper B');u.c.MoraContentStudio.close();
});
test('Setup can create the missing unit and paper for a module with no content entries',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');u.select('semesterId','sem1');u.select('moduleKey','empty');
 u.click('New past paper');u.input('paper_key','2024');u.input('entry_label','Synthetic first paper');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 u.click('2. Master Prompts');assert.match(text(u.host),/No units are registered/);
 u.click('1. Setup');u.click('New unit');u.input('unit_key','1');u.input('entry_label','Synthetic first unit');u.click('Save draft');await settle(u.host,'Saved and confirmed');
 u.select('bucket','pastPaper');u.select('entryId',u.catalog.papers.find(row=>row.paper_key==='2024'&&row.placement_id==='empty_module').id);
 u.click('2. Master Prompts');assert.ok(!text(u.host).includes('No units are registered'));assert.equal(u.catalog.units.filter(row=>row.placement_id==='empty_module').length,1);u.c.MoraContentStudio.close();
});
test('account change while Studio upload is delayed clears UI and ignores the late response',async()=>{
 const u=ui();await u.assemble();u.click('Merge & Save to Studio');u.click('5. Private Testing');let release;u.c.hold=new Promise(r=>release=r);u.click('Upload Private Draft');
 for(let i=0;i<1000&&!u.calls.length;i++)await new Promise(setImmediate);assert.equal(u.calls.length,1);
 u.c.admin=false;u.c.owner=f.student;u.c.authGeneration++;for(const fn of u.c.handlers['mora-auth-ready'])fn();release();
 for(let i=0;i<30;i++)await new Promise(setImmediate);assert.equal(u.host.children.length,0);assert.equal(u.calls.length,1);
 await u.drain();
});
test('Studio upload timeout exposes an explicit retry and never starts another operation automatically',async()=>{
 const u=ui();await u.assemble();u.click('Merge & Save to Studio');u.click('5. Private Testing');
 u.c.setTimeout=(fn,ms)=>setTimeout(fn,ms===30000?10:ms);let release;u.c.hold=new Promise(r=>release=r);
 u.click('Upload Private Draft');await settle(u.host,'Request timed out');assert.equal(u.calls.length,1);
 assert.ok(text(u.host).includes('Retry same draft'));u.c.MoraContentStudio.close();release();await u.drain();
});
test('Tab 4 batch image import matches pre-made PNG filenames to required assetIds without PDF cropping',async()=>{
 const u=ui();await u.assemble(pack=>{
  pack.images.fig_alpha={src:'fig_alpha.png'};pack.images.fig_beta={src:'fig_beta.png'};
  pack.questions[0].body.push({type:'image',assetId:'fig_alpha'});
  pack.questions[0].options[0].body=[{type:'image',assetId:'fig_beta'}];
 });
 u.click('Merge & Save to Studio');u.click('4. Guided Cropping');
 const imgInput=all(u.host).find(x=>x.tag==='input'&&x.type==='file'&&x['aria-label']==='Import pre-made image files');
 assert.ok(imgInput,'Direct PNG import file input missing');
 const makePng=(w,h)=>{const b=new Uint8Array(24);b.set([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a],0);const dv=new DataView(b.buffer);dv.setUint32(16,w,false);dv.setUint32(20,h,false);return b;};
 const f1=new File([makePng(640,320)],'fig_alpha.png',{type:'image/png'});
 const f2=new File([makePng(400,200)],'FIG_BETA.png',{type:'image/png'});
 imgInput.files=[f1,f2];
 await imgInput.handlers.change[0]({target:imgInput});
 assert.match(text(u.host),/All images cropped/);
 assert.match(text(u.host),/Matched 2 image\(s\)/);
 u.c.MoraContentStudio.close();
});
test('Tab 4 batch image import accepts .svg files and safely rasterizes them to crisp 2x PNG via canvas',async()=>{
 const u=ui();await u.assemble(pack=>{
  pack.images.beam_fig={src:'beam_fig.png'};
  pack.questions[0].body.push({type:'image',assetId:'beam_fig'});
 });
 u.click('Merge & Save to Studio');u.click('4. Guided Cropping');
 const imgInput=all(u.host).find(x=>x.tag==='input'&&x.type==='file'&&x['aria-label']==='Import pre-made image files');
 assert.ok(imgInput,'Direct image import file input missing');
 assert.match(imgInput.accept,/image\/svg\+xml/);
 const canvases=[];const origCreate=u.c.document.createElement;
 u.c.document.createElement=tag=>{
  const node=origCreate(tag);
  if(tag==='canvas'){
   const origCtx=node.getContext;
   node.getContext=type=>{
    const ctx=origCtx.call(node,type);
    ctx.fillRect=(...args)=>{node.filled=args;};
    return ctx;
   };
   canvases.push(node);
  }
  return node;
 };
 u.c.Image=class FakeImage{
  set src(val){this._src=val;this.naturalWidth=320;this.naturalHeight=160;queueMicrotask(()=>this.onload?.());}
  get src(){return this._src;}
 };
 const svgFile=new File(['<svg viewBox="0 0 320 160"><line x1="0" y1="80" x2="320" y2="80" stroke="#000"/></svg>'],'beam_fig.svg',{type:'image/svg+xml'});
 imgInput.files=[svgFile];
 await imgInput.handlers.change[0]({target:imgInput});
 assert.match(text(u.host),/All images cropped/);
 assert.match(text(u.host),/Matched 1 image\(s\)/);
 const raster=canvases.at(-1);
 assert.ok(raster,'SVG should be drawn onto an offscreen canvas');
 assert.equal(raster.width,688,'320px SVG should rasterize at 2x + 24px padding on each side');
 assert.equal(raster.height,368,'160px SVG should rasterize at 2x + 24px padding on each side');
 assert.deepEqual(raster.filled,[0,0,688,368],'SVG rasterization should paint a crisp white background');
 u.c.MoraContentStudio.close();
});
test('Tab 6 Public Release offers inline draft-folder publishing without leaving Content Studio',async()=>{
 const u=ui();await settle(u.host,'Choose a unit');
 u.catalog.papers.push({id:'paper_draft_2025',placement_id:'sem1_math',paper_key:'2025',label:'2025 (24 Batch)',status:'draft',sort_order:70});
 u.click('Retry / refresh curriculum');await settle(u.host,'Choose a unit');
 u.select('semesterId','sem1');u.select('moduleKey','math');u.select('bucket','pastPaper');u.select('entryId','paper_draft_2025');
 u.click('6. Public Release');
 assert.match(text(u.host),/Publish destination folders first/);
 assert.match(text(u.host),/2025 \(24 Batch\)/);
 const pubBtn=all(u.host).find(x=>x.tag==='button'&&/^Publish draft folders \(\d+\)$/.test(x.textContent));
 assert.ok(pubBtn,'Publish draft folders button missing');
 pubBtn.handlers.click[0]({preventDefault(){}});
 await settle(u.host,'Curriculum folders published');
 assert.equal(u.writes.some(w=>w.entity==='papers'&&w.action==='update'&&w.id==='paper_draft_2025'&&w.patch.status==='published'),true);
 assert.doesNotMatch(text(u.host),/Publish destination folders first/);
 u.c.MoraContentStudio.close();
});
