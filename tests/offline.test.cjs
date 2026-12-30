const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
function worker(fetch) {
  const handlers={},puts=[];
  const ctx={URL,Response,location:{origin:'https://mora.test'},self:{addEventListener:(kind,cb)=>handlers[kind]=cb},caches:{open:async()=>({put:async(key)=>puts.push(typeof key==='string'?key:key.url)}),match:async()=>null},fetch};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../service-worker.js'),'utf8'),ctx);
  return {handlers,puts};
}
test('document icons resolve to existing root assets from nested quiz routes',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const links=[...html.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]+href="([^"]+)"/g)];
  assert.equal(links.length,2);
  for(const link of links)for(const page of ['/','/subjects/fluid/past-papers/full','/semester/sem2/mechanical/math']){
    const icon=new URL(link[1],'https://mora.test'+page);
    assert.equal(icon.pathname,'/assets/icons/icon-192.png');
    assert.ok(fs.existsSync(path.join(__dirname,'..',icon.pathname)));
  }
});
test('404 responses and standalone pages cannot overwrite the offline app shell',async()=>{
  for(const [url,status,wanted] of [['/missing',404,[]],['/short_notes/example.html',200,['https://mora.test/short_notes/example.html']],['/subjects/math',200,['/index.html']]]){
    const {handlers,puts}=worker(async()=>new Response('html',{status,headers:{'Content-Type':'text/html'}}));
    let response;const pending=[];
    handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://mora.test'+url},respondWith:p=>{response=p},waitUntil:p=>pending.push(p)});
    await response;await Promise.all(pending);assert.deepEqual(puts,wanted);
  }
});
test('download acknowledgement uses the transferred port and reflects failures',async()=>{
  for(const type of ['CACHE_SUBJECT','CACHE_IMAGES'])for(const status of [200,404]){
    const {handlers}=worker(async()=>new Response('data',{status}));
    let pending,message;handlers.message({data:{type,url:'/subject_data/math.js',urls:['/IMAGES/m.png']},ports:[{postMessage:value=>{message=value}}],source:{postMessage:()=>{throw Error('wrong channel')}},waitUntil:p=>{pending=p}});
    await pending;assert.equal(message.ok,status===200);
  }
});
test('app shell readiness checks every required cached dependency',async()=>{
  const source=fs.readFileSync(path.join(__dirname,'../service-worker.js'),'utf8');
  for(const missing of [null,'/js/question_renderer.js']){
    const handlers={};let result,pending;
    vm.runInNewContext(source,{URL,Response,location:{origin:'https://mora.test'},
      self:{addEventListener:(kind,cb)=>handlers[kind]=cb},
      caches:{open:async()=>({match:async path=>path===missing?undefined:new Response('ready')})}});
    handlers.message({data:{type:'CHECK_APP_SHELL'},ports:[{postMessage:value=>{result=value}}],
      waitUntil:value=>{pending=value}});
    await pending;
    assert.equal(result.type,'APP_SHELL_STATUS');
    assert.equal(result.ok,missing===null);
  }
});
test('exams are protected from PWA update reloads',()=>{
  const src=fs.readFileSync(path.join(__dirname,'../pwa.js'),'utf8');
  const a=src.indexOf('  function isActiveQuiz()'),b=src.indexOf('  function show(',a);
  const ctx={state:{screen:'examQuiz'}};vm.runInNewContext(src.slice(a,b),ctx);
  assert.equal(ctx.isActiveQuiz(),true);ctx.state.screen='results';assert.equal(ctx.isActiveQuiz(),false);
});
test('versioned app assets serve cache-first while navigations and manifest remain network-first',async()=>{
  const source=fs.readFileSync(path.join(__dirname,'../service-worker.js'),'utf8');
  const version=source.match(/PRECACHE_ASSET_VERSION\s*=\s*'([0-9]+)'/)?.[1];
  assert.ok(version);
  const fetches=[];
  const handlers={};
  const ctx={URL,Response,Request,location:{origin:'https://mora.test'},self:{addEventListener:(k,cb)=>handlers[k]=cb},
    caches:{open:async()=>({put:async()=>{}}),match:async req=>{
      const u=typeof req==='string'?req:req.url;
      return u.includes(`?v=${version}`)||u.includes('/vendor/inter/')?new Response('cached-js',{status:200,headers:{'Content-Type':'text/javascript'}}):undefined;
    }},
    fetch:async req=>{fetches.push(typeof req==='string'?req:req.url);return new Response('net',{status:200,headers:{'Content-Type':'text/html'}});}};
  vm.runInNewContext(source,ctx);
  let res;
  handlers.fetch({request:{method:'GET',mode:'cors',url:`https://mora.test/quiz_app.js?v=${version}`},respondWith:p=>{res=p},waitUntil:()=>{}});
  assert.equal(await (await res).text(),'cached-js');
  assert.equal(fetches.length,0,'versioned asset should hit cache-first without network fetch');
  handlers.fetch({request:{method:'GET',mode:'cors',url:'https://mora.test/vendor/inter/InterVariable.woff2'},respondWith:p=>{res=p},waitUntil:()=>{}});
  assert.equal(await (await res).text(),'cached-js');
  assert.equal(fetches.length,0,'immutable vendor font should hit cache-first without network fetch');
  handlers.fetch({request:{method:'GET',mode:'cors',url:`https://mora.test/manifest.json?v=${version}`},respondWith:p=>{res=p},waitUntil:()=>{}});
  assert.equal(await (await res).text(),'net');
  assert.equal(fetches.length,1,'manifest.json must stay network-first');
  handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://mora.test/'},respondWith:p=>{res=p},waitUntil:()=>{}});
  assert.equal(await (await res).text(),'net');
  assert.equal(fetches.length,2,'HTML navigation must stay network-first');
});
