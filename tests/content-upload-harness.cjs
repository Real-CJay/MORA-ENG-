const {fixture,packageFiles,encode}=require('./content-upload-fixture.cjs');
let backend;
async function get(){if(!backend)backend=fixture({scoped:true,allowV2Publication:true});return backend;}
async function handle(req,res,pathname){
  if(!['/content-upload-test','/functions/v1/content-upload','/__content-fixture','/__content-curriculum'].includes(pathname)&&!pathname.startsWith('/__content-put/'))return false;
  try {
    const f=await get();
    if(pathname==='/content-upload-test'){
      const files=await packageFiles();
      res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'}).end(`<!doctype html><html lang="en" data-theme="light"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Synthetic upload test</title>
      <link rel="stylesheet" href="/quiz_style.css"><link rel="stylesheet" href="/desktop_shell.css"><link rel="stylesheet" href="/desktop_ui.css"><link rel="stylesheet" href="/vendor/katex/katex.min.css"><script src="/vendor/katex/katex.min.js"></script><script src="/vendor/katex/contrib/auto-render.min.js"></script><script src="/js/math_protocol.js"></script><script src="/js/math_worker_client.js"></script><script src="/vendor/dompurify/purify.min.js"></script><script src="/vendor/format-parser/entities.min.js"></script><script src="/js/safe_formatting.js"></script><style>body{padding:24px}#host{max-width:1180px;margin:auto}h1{font-size:28px}</style>
      <h1>Local synthetic upload test</h1><p>No live backend, real question banks, progress saves or charges. Full SQL + handler; storage is in memory.</p>
      <button onclick="sample()">Load synthetic V2</button><button onclick="sample(true)">Select invalid answer</button>
      <button onclick="sample(false,true)">Load code-choice candidate</button>
      <button onclick="sample(false,false,true)">Load shared-stimulus candidate</button>
      <button onclick="sample(false,false,false,true)">Load math/table candidate</button>
      <button onclick="sample(false,false,false,false,true)">Load multi-select candidate</button>
      <button onclick="sample(false,false,false,false,false,true)">Load exact numeric candidate</button>
      <button onclick="sample(false,false,false,false,false,false,true)">Load expanded V2 acceptance set</button>
      <button onclick="switchRole(true)">Admin</button><button onclick="switchRole(false)">Student</button>
      <button onclick="loseNext=true">Lose next completion response</button><button onclick="delayNext=true">Delay next request</button>
      <main id="app"><div id="host"></div></main><script>
      let authGeneration=0,admin=true,loseNext=false,delayNext=false;
      window.SUPABASE_URL=location.origin; window.SUPABASE_ANON='synthetic-only';
      function getUserId(){return admin?'${f.admin}':'${f.student}';}function isAdmin(){return admin;}
      window._sb={auth:{getSession:async()=>({data:{session:{access_token:getUserId(),user:{id:getUserId()}}}})}};
      const nativeFetch=window.fetch.bind(window);
      window.fetch=async(url,options)=>{const a=options?.body&&typeof options.body==='string'?JSON.parse(options.body).action:'';
        if(delayNext){delayNext=false;await new Promise(r=>setTimeout(r,2500));}
        const result=await nativeFetch(url,options);if(loseNext&&a==='complete'){loseNext=false;throw Error('Simulated lost acknowledgement. Retry safely.');}return result;};
      function switchRole(value){admin=value;authGeneration++;dispatchEvent(new Event('mora-auth-ready'));if(admin)MoraContentStudio.open({host:document.getElementById('host')});}
      async function sample(invalid=false,codeOnly=false,sharedOnly=false,richOnly=false,multiOnly=false,numericOnly=false,expandedOnly=false){
        if(!admin)return;
        MoraContentStudio.open({host:document.getElementById('host')});
        for(let i=0;i<100&&!document.querySelector('#studio-semesterId');i++)await new Promise(r=>setTimeout(r,20));
        const choose=(id,value)=>{const input=document.getElementById('studio-'+id);input.value=value;input.dispatchEvent(new Event('change'));};
        choose('semesterId','sem1');choose('moduleKey','math');choose('entryId','unit_math_one');
        const click=text=>[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.textContent)===text).click();
        click('3. Validate & Merge');
        const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[
          {id:'studio_synthetic_mcq',source:{order:1,qno:'1'},type:'mcq',unit:1,body:[{type:'code',language:'python',value:'print(1 + 1)'},{type:'text',value:'What does the code print?'}],
           options:[{label:'a',body:[{type:'text',value:'1'}]},{label:'b',body:[{type:'text',value:'2'}]}],
           answer:{mode:'single',value:'b'},explanation:[{type:'text',value:'Two is larger than one.'}]},
          {id:'studio_synthetic_exact',source:{order:2,qno:'2'},type:'numeric',unit:1,body:[{type:'text',value:'Enter both numbers whose square is four.'}],
           answer:{mode:'numeric',value:[-2,2],matchMode:'all',tolerance:0},explanation:[]},
          {id:'studio_synthetic_pairs',source:{order:3,qno:'3'},type:'matching',unit:1,body:[{type:'text',value:'Match the synthetic counters.'}],
           matching:{left:[{id:'left_a',body:[{type:'text',value:'One counter'}]},{id:'left_b',body:[{type:'text',value:'Two counters'}]}],right:[{id:'right_1',body:[{type:'text',value:'Single'}]},{id:'right_2',body:[{type:'text',value:'Pair'}]}]},
           answer:{mode:'matching',value:[{leftId:'left_a',rightId:'right_1'},{leftId:'left_b',rightId:'right_2'}]},explanation:[]},
          {id:'studio_synthetic_written',source:{order:4,qno:'4'},type:'written',unit:1,body:[{type:'text',value:'Explain your synthetic reasoning.'}],
           answer:{mode:'self_mark',value:null},explanation:[{type:'text',value:'Compare your reasoning with this model response.'}]}
        ]};
        if(codeOnly)pack.questions=[pack.questions[0]];
        if(sharedOnly){
          const first=pack.questions[0];
          first.type='code_output';first.body=[{type:'text',value:'What does the shared code print?'}];first.stimulusId='shared';
          pack.questions=[first,{...first,id:'studio_synthetic_shared_2',source:{order:2,qno:'2'},
            type:'mcq',body:[{type:'text',value:'Select the same result again.'}]}];
          pack.stimuli.shared={title:'Shared code for both questions',
            body:[{type:'code',language:'python',value:'print(2)'}]};
        }
        if(richOnly){
          const first=pack.questions[0];
          first.body=[{type:'text',value:'Which value satisfies this equation?'},{type:'math',latex:'x^2=4'}];
          first.options[1].body=[{type:'text',value:'2'},{type:'table',header:true,
            rows:[['Symbol','Value'],['x','2']]}];
          first.explanation=[{type:'math',latex:'2^2=4'}];
          first.hints=['Try squaring the candidate values.', 'A positive root has a positive sign.'];
          pack.questions=[first,{...first,id:'studio_synthetic_rich_2',source:{order:2,qno:'2'},
            body:[{type:'table',header:true,rows:[['Input','Square'],['2','4']]},
              {type:'text',value:'Which input gives the displayed square?'}]}];
          pack.stimuli.shared={title:'Shared formula',body:[{type:'math',latex:'x^2=4'}]};
          for(const q of pack.questions)q.stimulusId='shared';
        }
        if(multiOnly){
          const first=pack.questions[0];
          first.type='multi_select';first.body=[{type:'text',value:'Select both even numbers.'}];
          first.options=[{label:'a',body:[{type:'text',value:'2'}]},
            {label:'b',body:[{type:'text',value:'3'}]},
            {label:'c',body:[{type:'text',value:'4'}]}];
          first.answer={mode:'multiple',value:['a','c']};
          first.explanation=[{type:'text',value:'2 and 4 are even.'}];
          pack.questions=[first,{id:'studio_synthetic_single_2',source:{order:2,qno:'2'},
            type:'mcq',unit:1,body:[{type:'text',value:'Which number is odd?'}],
            options:[{label:'a',body:[{type:'text',value:'2'}]},
              {label:'b',body:[{type:'text',value:'3'}]}],answer:{mode:'single',value:'b'}}];
        }
        if(numericOnly){
          const first=pack.questions[1];
          first.id='studio_synthetic_exact_Q001';first.source={order:1,qno:'1'};
          first.explanation=[{type:'text',value:'Both -2 and 2 are exact roots.'}];
          pack.questions=[first];
        }
        if(expandedOnly){
          const next=(n,type,body,answer)=>({id:'studio_expanded_Q'+String(n).padStart(3,'0'),
            source:{order:n,qno:String(n)},type,unit:1,body,answer,explanation:[]});
          const short=next(5,'short_answer',[{type:'text',value:'Type two.'}],{mode:'text',value:'two'});
          const output=next(6,'code_output',[{type:'code',language:'python',value:'print("Result")'}],
            {mode:'text',value:'Result'});
          const multi=next(7,'multi_select',[{type:'math',latex:'2+2=4'}],
            {mode:'multiple',value:['a','c']});
          multi.options=[{label:'a',body:[{type:'text',value:'2'}]},
            {label:'b',body:[{type:'table',rows:[['Value'],['3']]}]},
            {label:'c',body:[{type:'text',value:'4'}]}];
          const structured=next(8,'structured',[{type:'text',value:'Describe your steps.'}],
            {mode:'manual',value:null});
          pack.questions.push(short,output,multi,structured);
        }
        if(invalid)pack.questions[0].answer={};
        document.querySelector('textarea').value=JSON.stringify(pack);
        click('Validate & Add Chunk');
        if(!invalid){click('Merge & Save to Studio');click('5. Private Testing');}
      }
      </script><script>window.MoraCurriculum={
        adminSnapshot:async()=>{const response=await fetch('/__content-curriculum',{headers:{Authorization:'Bearer '+getUserId()}});if(!response.ok)throw Error('CATALOG_UNAVAILABLE');return response.json();},
        write:async(entity,action,id,patch,revision)=>{const response=await fetch('/__content-curriculum',{method:'POST',headers:{Authorization:'Bearer '+getUserId(),'Content-Type':'application/json'},body:JSON.stringify({entity,action,id,patch,revision})});const result=await response.json();if(!response.ok)throw Error(result.error);return result.revision;}
      };</script><script src="/js/curriculum_content_metadata.js"></script><script src="/js/content_schema.js"></script><script src="/js/question_runtime.js"></script><script src="/js/app_v2_responses.js"></script><script src="/js/app_v2_attempt.js"></script><script src="/js/app_content_upload.js"></script><script src="/js/app_studio_workspace.js"></script><script src="/js/app_content_studio.js"></script><script>MoraContentStudio.open({host:document.getElementById('host')});</script>`);
    }else if(pathname==='/__content-fixture'){
      res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({drafts:(await f.db.query('select count(*) from mora_private.content_drafts')).rows[0].count,objects:f.objects.size}));
    }else if(pathname==='/__content-curriculum'){
      const send=(status,value)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(value));
      if(req.headers.authorization!=='Bearer '+f.admin){send(403,{error:'ADMIN_REQUIRED'});return true;}
      if(req.method==='GET'){send(200,structuredClone(f.catalog));return true;}
      if(req.method!=='POST'){send(405,{error:'METHOD_NOT_ALLOWED'});return true;}
      let n=0;const parts=[];for await(const part of req){n+=part.length;if(n>4096)throw Error('TEST_SIZE_LIMIT');parts.push(part);}
      const {entity,action,id,patch,revision}=JSON.parse(Buffer.concat(parts).toString('utf8'));
      if(!['units','papers'].includes(entity)||!['create','update'].includes(action)||!/^\w[\w-]{0,63}$/.test(id)||!patch||typeof patch!=='object'){send(400,{error:'INVALID_CATALOG_WRITE'});return true;}
      if(revision!==f.catalog.revision){send(409,{error:'CATALOG_CONFLICT'});return true;}
      const key=entity==='units'?'unit_key':'paper_key',existing=f.catalog[entity].find(row=>row.id===id);
      if(action==='create'){
        const valid=typeof patch.label==='string'&&!!patch.label.trim()&&patch.label.length<=120&&patch.status==='draft'&&patch.sort_order===0&&f.catalog.placements.some(p=>p.id===patch.placement_id&&p.status!=='archived')&&
          (entity==='units'?Number.isInteger(patch.unit_key)&&patch.unit_key>0:typeof patch.paper_key==='string'&&!!patch.paper_key.trim()&&patch.paper_key===patch.paper_key.trim()&&patch.paper_key.length<=120);
        if(!valid||existing||f.catalog[entity].some(row=>row.placement_id===patch.placement_id&&row[key]===patch[key])){send(400,{error:'INVALID_CATALOG_WRITE'});return true;}
        await f.db.query(`insert into public.curriculum_${entity}(id,placement_id,${key},label,status) values($1,$2,$3,$4,'draft')`,[id,patch.placement_id,patch[key],patch.label]);
        f.catalog[entity].push({id,...patch});
      }else{
        if(!existing||existing.status==='archived'||Object.keys(patch).length!==1||typeof patch.label!=='string'||!patch.label.trim()||patch.label.length>120){send(400,{error:'INVALID_CATALOG_WRITE'});return true;}
        await f.db.query(`update public.curriculum_${entity} set label=$1 where id=$2`,[patch.label,id]);existing.label=patch.label;
      }
      f.catalog.revision++;send(200,{revision:f.catalog.revision});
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


