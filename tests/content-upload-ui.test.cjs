const {test,before,after,beforeEach}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {webcrypto}=require('node:crypto');const {fixture,packageFiles}=require('./content-upload-fixture.cjs');
const source=fs.readFileSync(require('node:path').join(__dirname,'../js/app_content_upload.js'),'utf8');
let f;before(async()=>{const {imageHeader}=await import('../supabase/functions/content-upload/image-header.mjs');f=await fixture({validateImage:imageHeader});});beforeEach(async()=>f.resetRate());after(async()=>f?.db.close());
class Element {
  constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];this.handlers={};this.isConnected=true;this.files=[];}
  append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this.children=nodes;}setAttribute(){}get style(){return this._style||= {};}
  addEventListener(type,fn){this.handlers[type]=fn;}click(){return this.handlers.click?.({preventDefault(){}});}
}
const all=e=>[e,...e.children.flatMap(all)],text=e=>all(e).map(x=>x.textContent).join(' ');
async function settled(host,expected){for(let i=0;i<2000;i++){if(text(host).includes(expected))return;await new Promise(setImmediate);}assert.fail('UI did not show '+expected+': '+text(host));}
function ui(receipts=new Map()) {
  const created=[],revoked=[];
  const host=new Element('div'),calls=[],context={console,DOMException,AbortController,setTimeout,clearTimeout,crypto:webcrypto,Blob,File,TextEncoder,Uint8Array,Map,Set,URL:{createObjectURL:b=>{const u=URL.createObjectURL(b);created.push(u);return u;},revokeObjectURL:u=>{revoked.push(u);URL.revokeObjectURL(u);}},
    navigator:{onLine:true},document:{createElement:tag=>new Element(tag),createTextNode:t=>new Element('#text',t)},
    sessionStorage:{getItem:k=>receipts.get(k)||null,setItem:(k,v)=>receipts.set(k,v),removeItem:k=>receipts.delete(k)},
    owner:f.admin,admin:true,authGeneration:0,getUserId:()=>context.owner,isAdmin:()=>context.admin,
    SUPABASE_URL:'http://synthetic.test',SUPABASE_ANON:'synthetic',handlers:{},confirm:()=>true};
  context.window=context;context.addEventListener=(e,fn)=>context.handlers[e]=fn;
  context.fetch=async(url,options)=>{
    if(options.signal.aborted)throw new DOMException('Aborted','AbortError');
    if(options.method==='PUT'){
      const id=context.lastSlot,slot=await f.manage(f.admin,'slot',{uploadId:id});
      if(f.objects.has(slot.objectKey))return new Response(null,{status:412});
      f.objects.set(slot.objectKey,new Uint8Array(await options.body.arrayBuffer()));return new Response();
    }
    const input=JSON.parse(options.body);calls.push(input);
    if(context.hold){await context.hold;context.hold=null;}
    const response=await f.handler(new Request(url,options));
    if(input.action==='reserve'&&response.ok)context.lastSlot=(await response.clone().json()).uploadId;
    if((input.action==='complete'&&context.lose)||input.action===context.loseAction){context.lose=false;context.loseAction=null;throw Error('Lost acknowledgement');}
    return response;
  };
  vm.createContext(context);
  // Deliberately lexical: there is NO window._sb property.
  vm.runInContext('const _sb={auth:{getSession:async()=>({data:{session:{access_token:owner,user:{id:owner}}}})}};',context);
  vm.runInContext(source,context);context.MoraContentUploadAdmin.open({host});
  const click=label=>{const b=all(host).find(x=>x.tag==='button'&&x.textContent===label);assert.ok(b,label);return b.click();};
  async function submit(withImage=false){
    const files=await packageFiles(null,withImage?p=>{p.questions[0].id='synthetic_image1';}:undefined),inputs=all(host).filter(x=>x.tag==='input');
    if(withImage){const {png}=await import('./image-fixtures.mjs');const bytes=png(),m=JSON.parse(new TextDecoder().decode(files['manifest.json']));files['figure.png']=bytes;m.assets=[{assetId:'figure',sha256:await f.core.sha256(bytes),bytes:bytes.length,mime:'image/png',width:2,height:2}];m.questionImages.synthetic_image1={assetId:'figure',alt:'Synthetic square'};files['manifest.json']=new TextEncoder().encode(JSON.stringify(m));}
    inputs[0].files=[new File([files['manifest.json']],'manifest.json')];inputs[1].files=Object.entries(files).filter(([n])=>n!=='manifest.json').map(([n,b])=>new File([b],n));all(host).find(x=>x.tag==='form').handlers.submit({preventDefault(){}});
  }
  return {host,context,calls,click,submit,receipts,created,revoked};
}
test('lexical auth works; lost acknowledgement resumes and server preview answers save nothing',async()=>{
  const u=ui();u.context.lose=true;await u.submit();await settled(u.host,'Lost acknowledgement');
  const begin=u.calls.find(c=>c.action==='begin').payload.operationId;
  u.click('Retry same draft');await settled(u.host,'Validated.');
  assert.equal(u.calls.filter(c=>c.action==='begin').at(-1).payload.operationId,begin);
  // The stored manifest is skipped using status; a retry doesn't consume another reservation.
  assert.equal(u.calls.filter(c=>c.action==='reserve'&&c.payload.filename==='manifest.json').length,1);
  u.click('Load verified preview');await settled(u.host,'Choose the larger number.');
  const before=u.calls.length,radio=all(u.host).filter(x=>x.tag==='input'&&x.type==='radio')[1];radio.handlers.change();u.click('Check answer');
  assert.ok(text(u.host).includes('Correct. Nothing saved.'));assert.equal(u.calls.length,before);
  assert.equal(u.context._sb,undefined);
});
test('reload/reselection restores receipt without making duplicate drafts',async()=>{
  const a=ui();a.context.lose=true;await a.submit();await settled(a.host,'Lost acknowledgement');a.context.MoraContentUploadAdmin.close();
  const b=ui(a.receipts);await b.submit();await settled(b.host,'Validated.');
  assert.equal(b.calls[0].payload.operationId,a.calls[0].payload.operationId);
  b.click('New draft');assert.equal(b.receipts.size,0);
});
test('cancel retains busy guard until old request ends; stale account response never continues',async()=>{
  const a=ui();let release;a.context.hold=new Promise(r=>release=r);await a.submit();
  for(let until=Date.now()+5000;!a.calls.length&&Date.now()<until;)await new Promise(resolve=>setTimeout(resolve,5));
  assert.ok(a.calls.length);
  a.click('Cancel request');assert.ok(!all(a.host).some(x=>x.textContent==='Retry same draft'));
  release();await settled(a.host,'Retry same draft');assert.equal(a.calls.length,1);
  const b=ui();let finish;b.context.hold=new Promise(r=>finish=r);await b.submit();for(let until=Date.now()+5000;!b.calls.length&&Date.now()<until;)await new Promise(resolve=>setTimeout(resolve,5));
  assert.ok(b.calls.length);
  b.context.owner=f.student;b.context.admin=false;b.context.authGeneration++;b.context.handlers['mora-auth-ready']();finish();
  for(let i=0;i<20;i++)await new Promise(setImmediate);assert.equal(b.calls.length,1);assert.equal(b.host.children.length,0);
});
test('offline start produces a stable error without sending requests',async()=>{
  const u=ui();u.context.navigator.onLine=false;await u.submit();await settled(u.host,'Offline.');assert.equal(u.calls.length,0);
});
test('browser network or CORS failure gives the admin an exact-origin diagnostic',async()=>{
  const u=ui();u.context.location={origin:'http://localhost:4195'};
  u.context.fetch=async()=>{throw new TypeError('Failed to fetch');};
  await u.submit();await settled(u.host,'UPLOAD_ALLOWED_ORIGINS');
  assert.match(text(u.host),/http:\/\/localhost:4195/);
});
test('a remaining scored-ID conflict explains the blocked revision',async()=>{
  const u=ui();
  u.context.fetch=async()=>new Response(JSON.stringify({error:'UPLOAD_QUESTION_ID_CONFLICT'}),{status:409,headers:{'Content-Type':'application/json'}});
  await u.submit();await settled(u.host,'Question ID conflict:');
  assert.match(text(u.host),/different scored content/);
  assert.ok(all(u.host).some(x=>x.tag==='button'&&x.textContent==='Retry same draft'));
});
test('client manifest grammar matches server duplicate-key and nesting protections',async()=>{
  const {parseStrictJSON}=await import('../supabase/functions/content-upload/strict-json.mjs');
  const c={};vm.createContext(c);vm.runInContext(source.slice(source.indexOf('  function parseManifest('),source.indexOf('  async function sendFile(')),c);
  for(const input of ['{"a":1,"a":2}','{"a":{"x":1,"\\u0078":2}}','[1,]','{"a":01}','{"a":1e999}','['.repeat(40)+'0'+']'.repeat(40)]){
    assert.throws(()=>c.parseManifest(input));assert.throws(()=>parseStrictJSON(input));
  }
});
test('preview resolves the server-verified image and revokes its private URL on close',async()=>{
  const u=ui();await u.submit(true);await settled(u.host,'Validated.');u.click('Load verified preview');await settled(u.host,'Check answer');
  const img=all(u.host).find(x=>x.tag==='img');assert.ok(img);assert.equal(img.alt,'Synthetic square');assert.equal(img.src,u.created[0]);
  assert.equal(u.calls.filter(c=>c.action==='preview').length,3);
  u.click('Retry image');await settled(u.host,'Image reloaded.');
  assert.equal(u.calls.filter(c=>c.action==='preview').length,4);
  assert.notEqual(all(u.host).find(x=>x.tag==='img').src,img.src);
  assert.deepEqual(u.revoked,[u.created[0]]);
  u.context.MoraContentUploadAdmin.close();assert.deepEqual(u.revoked,u.created);
});
test('V2 retry image eligibility includes question and shared-stimulus assets only',()=>{
  const context={MoraContentSchema:{requiredAssets:pack=>{
    const ids=[];
    for(const q of pack.questions){for(const b of q.body)if(b.type==='image')ids.push(b.assetId);}
    for(const stimulus of Object.values(pack.stimuli))for(const b of stimulus.body)if(b.type==='image')ids.push(b.assetId);
    return ids;
  }}};
  context.window=context;vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('  function questionImageIds('),source.indexOf('  async function previewImage(')),context);
  const p={pack:{stimuli:{shared:{body:[{type:'image',assetId:'shared_figure'}]},unrelated:{body:[{type:'image',assetId:'other_figure'}]}}},manifest:{questionImages:{}}};
  assert.deepEqual([...context.questionImageIds(p,{id:'v2_1',body:[{type:'text',value:'Refer to figure'}],stimulusId:'shared'})],['shared_figure']);
  assert.deepEqual([...context.questionImageIds(p,{id:'v2_2',body:[{type:'image',assetId:'own_figure'}]})],['own_figure']);
  assert.deepEqual([...context.questionImageIds(p,{id:'v2_3',body:[{type:'text',value:'No figure'}]})],[]);
});
test('private V2 preview uses a no-save, version-pinned attempt',async()=>{
  require('../js/question_runtime.js');require('../js/app_v2_responses.js');require('../js/app_v2_attempt.js');
  const context={MoraV2Attempt:globalThis.MoraV2Attempt};context.window=context;vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('  function resetPreviewAttempt('),source.indexOf('  async function previewImage(')),context);
  const question={id:'synthetic_choice',body:[{type:'text',value:'Synthetic choice'}],
    options:[{label:'a'},{label:'b'}],answer:{mode:'single',value:'b'}};
  const preview={manifest:{moduleKey:'synthetic',versionId:'draft_one'},questions:[question],mode:'exam'};
  context.resetPreviewAttempt(preview,'admin_one');
  preview.responseApi={getAnswer:()=> 'b'};
  context.syncPreviewAnswer(preview,question);
  assert.equal(preview.attempt.getAnswer(question.id),'b');
  assert.throws(()=>preview.attempt.feedback(question.id),/EXAM_FEEDBACK_LOCKED/);
  preview.attempt.complete();
  assert.match(context.previewSummary(preview),/1\/1 automatic correct/);
  assert.match(context.previewSummary(preview),/Nothing was saved/);
  await assert.rejects(preview.attempt.persist(),/PREVIEW_SAVE_FORBIDDEN/);
});

test('verified private preview restores manifest topics before creating its no-save attempt',async()=>{
  require('../js/content_schema.js');
  const question={id:'preview_topic',unit:1,source:{order:1,qno:'1'},type:'mcq',
    body:[{type:'text',value:'Synthetic'}],options:[{label:'a',body:[{type:'text',value:'A'}]},
      {label:'b',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'b'}};
  const manifest={packs:[{packId:'pack_one'}],questionUnits:{preview_topic:[1,2]}};
  const pack={schemaVersion:2,subject:'synthetic',bucket:'pastUnit',questions:[question]};
  let captured;
  const context={AbortController,MoraContentSchema:globalThis.MoraContentSchema,
    release(){},draw(){},assertCurrent(){},current:()=>true,previewImage:async()=>{},
    resetPreviewAttempt:p=>{captured=p;},rpc:async(_s,action,payload)=>action==='status'
      ?{uploads:[{filename:'manifest.json',uploadId:'manifest'},{filename:'pack_one.json',uploadId:'pack'}]}
      :new Blob([JSON.stringify(payload.uploadId==='manifest'?manifest:pack)])};
  context.window=context;vm.createContext(context);
  const code=source.slice(source.indexOf('  async function preview('),source.indexOf('  async function refreshPublication('))
    .replace(/await import\('\/js\/question_renderer\.js(?:\?v=\d+)?'\)/,'{}');
  vm.runInContext(code,context);
  const state={owner:'admin_one'};await context.preview(state);
  assert.deepEqual(Array.from(captured.questions[0].unitKeys),[1,2]);
  assert.equal(question.unitKeys,undefined);assert.equal(state.busy,false);
});
test('publication is separate, confirmed and a lost response retries one receipt',async()=>{
  const first=ui();await first.submit();await settled(first.host,'Validated.');
  assert.ok(text(first.host).includes('This draft is still private.'));
  first.click('Publish publicly');assert.match(text(first.host),/Load and test the verified preview first/);
  assert.equal(first.calls.filter(c=>c.action==='publish').length,0);
  first.click('Load verified preview');await settled(first.host,'Check answer');
  first.click('Publish publicly');await settled(first.host,'Published revision 1.');
  assert.ok(text(first.host).includes('This validated version is public at revision 1.'));
  assert.equal(first.calls.filter(c=>c.action==='publish').length,1);

  const second=ui();await second.submit();await settled(second.host,'Validated.');
  second.click('Load verified preview');await settled(second.host,'Check answer');
  second.context.loseAction='publish';second.click('Publish publicly');await settled(second.host,'Lost acknowledgement');
  const operation=second.calls.find(c=>c.action==='publish').payload.operationId;
  second.click('Publish publicly');await settled(second.host,'Published revision 2.');
  const publishes=second.calls.filter(c=>c.action==='publish');
  assert.equal(publishes.length,2);assert.equal(publishes[1].payload.operationId,operation);
});

test('acknowledged publication keeps the active revision and grading retry when status refresh fails',async()=>{
  const h=ui();await h.submit();await settled(h.host,'Validated.');
  h.click('Load verified preview');await settled(h.host,'Check answer');
  const fetch=h.context.fetch;
  let sent=0;
  h.context.fetch=async(url,options)=>{
    const input=JSON.parse(options.body);
    if(input.action==='publish'){
      sent++;
      return Response.json({revision:input.payload.expectedRevision+1,gradingStatus:'pending'});
    }
    if(input.action==='publishStatus')throw Error('connection lost');
    return fetch(url,options);
  };
  h.click('Publish publicly');await settled(h.host,'Status refresh pending.');
  assert.match(text(h.host),/This validated version is public at revision/);
  assert.doesNotMatch(text(h.host),/This draft is still private/);
  assert.match(text(h.host),/Retry server grading setup/);
  assert.equal(sent,1);
});
