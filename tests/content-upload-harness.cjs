const {fixture,packageFiles,encode}=require('./content-upload-fixture.cjs');
let backend;
async function get(){if(!backend)backend=fixture();return backend;}
async function handle(req,res,pathname){
  if(!['/content-upload-test','/functions/v1/content-upload','/__content-fixture'].includes(pathname)&&!pathname.startsWith('/__content-put/'))return false;
  try {
    const f=await get();
    if(pathname==='/content-upload-test'){
      const files=await packageFiles();
      res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'}).end(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Synthetic upload test</title>
      <link rel="stylesheet" href="/quiz_style.css"><style>body{padding:24px}#host{max-width:960px;margin:auto}button{margin:6px}input{display:block;margin:8px}fieldset{padding:20px}h1{font-size:28px}</style>
      <h1>Local synthetic upload test</h1><p>No live backend, real question banks, progress saves or charges. Full SQL + handler; storage is in memory.</p>
      <button onclick="sample()">Select synthetic files</button><button onclick="sample(true)">Select invalid answer</button>
      <button onclick="switchRole(true)">Admin</button><button onclick="switchRole(false)">Student</button>
      <button onclick="loseNext=true">Lose next completion response</button><button onclick="delayNext=true">Delay next request</button>
      <div id="host"></div><script>
      let authGeneration=0,admin=true,loseNext=false,delayNext=false;
      window.SUPABASE_URL=location.origin; window.SUPABASE_ANON='synthetic-only';
      function getUserId(){return admin?'${f.admin}':'${f.student}';}function isAdmin(){return admin;}
      window._sb={auth:{getSession:async()=>({data:{session:{access_token:getUserId(),user:{id:getUserId()}}}})}};
      const nativeFetch=window.fetch.bind(window);
      window.fetch=async(url,options)=>{const a=options?.body&&typeof options.body==='string'?JSON.parse(options.body).action:'';
        if(delayNext){delayNext=false;await new Promise(r=>setTimeout(r,2500));}
        const result=await nativeFetch(url,options);if(loseNext&&a==='complete'){loseNext=false;throw Error('Simulated lost acknowledgement. Retry safely.');}return result;};
      function switchRole(value){admin=value;authGeneration++;dispatchEvent(new Event('mora-auth-ready'));if(admin)MoraContentStudio.open({host:document.getElementById('host')});}
      async function sample(invalid=false){
        MoraContentStudio.open({host:document.getElementById('host')});
        const source=${JSON.stringify(Object.fromEntries(Object.entries(files).map(([n,b])=>[n,new TextDecoder().decode(b)])))};
        if(invalid){const p=JSON.parse(source['sample.json']);p.questions[0].ans=99;source['sample.json']=JSON.stringify(p);const m=JSON.parse(source['manifest.json']),b=new TextEncoder().encode(source['sample.json']);m.packs[0].bytes=b.length;m.packs[0].sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),n=>n.toString(16).padStart(2,'0')).join('');source['manifest.json']=JSON.stringify(m);}
        const inputs=document.querySelectorAll('input[type=file]');
        ['manifest.json','sample.json'].forEach((name,i)=>{const dt=new DataTransfer();dt.items.add(new File([source[name]],name,{type:'application/json'}));inputs[i].files=dt.files;});
      }
      </script><script>window.MoraCurriculum={adminSnapshot:async()=>{const result=${JSON.stringify(require('./curriculum-fixture.cjs').contentSnapshot())};result.visibility='admin';return result;}};</script><script src="/js/curriculum_content_metadata.js"></script><script src="/js/app_content_studio.js"></script><script>MoraContentStudio.open({host:document.getElementById('host')});</script>`);
    }else if(pathname==='/__content-fixture'){
      res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({drafts:(await f.db.query('select count(*) from mora_private.content_drafts')).rows[0].count,objects:f.objects.size}));
    }else{
      let n=0;const chunks=[];for await(const b of req){n+=b.length;if(n>2097152)throw Error('TEST_SIZE_LIMIT');chunks.push(b);}const bytes=new Uint8Array(Buffer.concat(chunks));
      if(pathname.startsWith('/__content-put/')){
        const slot=await f.manage(f.admin,'slot',{uploadId:pathname.split('/').pop()});
        if(f.objects.has(slot.objectKey)){res.writeHead(412).end();return true;}
        if(req.method!=='PUT'||req.headers['if-none-match']!=='*'||bytes.length!==slot.bytes||req.headers['content-type']!==slot.mime)throw Error('TEST_PUT_REJECTED');
        f.objects.set(slot.objectKey,bytes);res.writeHead(200).end();
      }else{
        f.storage.ticket=async s=>({putUrl:'/__content-put/'+s.uploadId,putHeaders:{'Content-Type':s.mime,'If-None-Match':'*'}});
        const result=await f.handler(new Request('http://synthetic.test/upload',{method:'POST',headers:{authorization:req.headers.authorization||'','content-type':'application/json'},body:bytes}));
        res.writeHead(result.status,Object.fromEntries(result.headers)).end(Buffer.from(await result.arrayBuffer()));
      }
    }
  }catch(e){res.writeHead(500,{'Content-Type':'application/json'}).end(JSON.stringify({error:'Synthetic harness failure'}));console.error(e.message);}
  return true;
}
module.exports={handle};


