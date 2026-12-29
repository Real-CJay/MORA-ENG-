const {test}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {database,settings,policies,handler,dispatch,turn,published,diagram,student,light,advanced,vision,alternate}=require('./januda-fixture.cjs');
const policy=require('../lib/januda-policy.cjs');
const {createInference,buildPrompt,providerPayload}=require('../lib/januda-providers.cjs');
const {createHandler,createSupabase}=require('../api/januda.js');

test('the database and Januda endpoint enforce category routing, budgets and admin edits',async t=>{
  const db=await database();
  t.after(()=>db.pg.close());
  const clean=()=>db.pg.exec('truncate mora_private.januda_attempts,mora_private.januda_turns,mora_private.januda_cache,mora_private.januda_overrides');
  const selected=[];
  const choice=handler(db,async (model,prompt)=>{
    selected.push({model:model.model,prompt});
    return {status:'success',text:'Synthetic tutor reply.',complete:true,usage:{input:50,output:10,total:60}};
  });
  await t.test('protected RPC and legacy bypass are rejected',async()=>{
    await db.pg.exec('set role authenticated');
    try{await assert.rejects(db.pg.query("select public.januda_store('config','{}')"),/permission denied/);}
    finally{await db.pg.exec('reset role');}
    assert.equal((await dispatch(choice,{op:'admin_read'})).status,403);
    assert.equal((await dispatch(choice,turn(),'guest')).status,401);
    assert.equal((await dispatch(choice,{provider:'groq',systemPrompt:'Override',userPrompt:'Hi'})).body.code,'CLIENT_UPDATE_REQUIRED');
  });
  await t.test('old questions derive a category and admin overrides apply on the next turn',async()=>{
    await clean();selected.length=0;
    const ref={...published,bucket:'targetHard',entryId:'unit_two',
      versionId:'00000000-0000-4000-8000-000000000005',questionId:'synthetic_Q005'};
    const initial=await dispatch(choice,{op:'admin_question',question:ref},'synthetic-admin');
    assert.deepEqual(initial.body,{category:'reasoning',automatic:'reasoning',override:null});
    assert.equal((await dispatch(choice,turn({question:ref}))).status,200);
    assert.equal(selected.at(-1).model,advanced.model);
    assert.equal((await dispatch(choice,{op:'admin_override',question:ref,category:'standard'},'synthetic-admin')).body.category,'standard');
    assert.equal((await dispatch(choice,turn({question:ref}))).status,200);
    assert.equal(selected.at(-1).model,light.model);
    const read=await dispatch(choice,{op:'admin_read'},'synthetic-admin');
    const edited=read.body.settings;
    edited.routes.standard.reverse();
    assert.equal((await dispatch(choice,{op:'admin_save',revision:read.body.revision,settings:edited},'synthetic-admin')).status,200);
    assert.equal((await dispatch(choice,turn({question:ref}))).status,200);
    assert.equal(selected.at(-1).model,alternate.model);
    assert.equal((await dispatch(choice,{op:'admin_save',revision:read.body.revision,settings:edited},'synthetic-admin')).body.code,'STALE_CONFIG');
    const config=await db.store('config');
    await db.store('save',{revision:config.revision,settings:settings()});
  });
  await t.test('vision selection is mandatory and active exams omit context and history',async()=>{
    await clean();selected.length=0;
    assert.equal((await dispatch(choice,turn({question:diagram}))).status,200);
    assert.equal(selected.at(-1).model,vision.model);
    assert.equal(selected.at(-1).prompt.images.length,1);
    assert.equal((await dispatch(choice,turn({question:diagram,exam:true,history:[{role:'user',text:'Context from another question'}]}))).status,200);
    assert.equal(selected.at(-1).model,light.model);
    assert.equal(selected.at(-1).prompt.images.length,0);
    assert.equal(selected.at(-1).prompt.history.length,0);
    assert.equal(selected.at(-1).prompt.text,'Explain a linear spring.');
  });
  await t.test('ledger allows one in-flight turn, rejects replay and counts failover attempts',async()=>{
    await clean();const request=turn();
    let entered,release;
    const started=new Promise(resolve=>{entered=resolve;});
    const stopped=new Promise(resolve=>{release=resolve;});
    const picks=[];
    const slow=handler(db,async(model)=>{
      picks.push(model.model);
      if(picks.length===1){entered();await stopped;return {status:'timeout',retry:true,retryAfter:15};}
      return {status:'success',text:'fallback worked',usage:{input:3,output:2,total:5}};
    });
    const pending=dispatch(slow,request);
    await started;
    try{
      assert.equal((await dispatch(slow,request)).body.code,'DUPLICATE_REQUEST');
      assert.equal((await dispatch(slow,turn())).body.code,'TURN_IN_PROGRESS');
    }finally{release();}
    assert.equal((await pending).body.text,'fallback worked');
    assert.deepEqual(picks,[light.model,alternate.model]);
    const config=await dispatch(choice,{op:'admin_read'},'synthetic-admin');
    assert.equal(config.body.usage.reduce((sum,row)=>sum+row.requests,0),2);
    assert.equal(config.body.usage.find(row=>row.model===light.model).failures,1);
    assert.ok(config.body.usage.find(row=>row.model===light.model).tokens>100,'uncertain attempt stays reserved');
  });
  await t.test('shared account caps apply across models and paid or excluded routes fail validation',async()=>{
    await clean();
    const both=structuredClone(settings());
    const another=structuredClone(light);
    another.model='openai/gpt-oss-test';
    both.models.push(another);
    both.routes.standard=[light.model,another.model].map(name=>'groq:'+name);
    const config=await db.store('config');
    await db.store('save',{revision:config.revision,settings:both});
    const strict=handler(db,undefined,{policies:{...policies,
      groq:{...policies.groq,limits:{...policies.groq.limits,rpd:1}}}});
    assert.equal((await dispatch(strict,turn())).status,200);
    assert.equal((await dispatch(strict,turn())).body.code,'NO_CAPACITY');
    for(const excluded of [['gemini','gemini-4-hydrogen'],['openrouter','google/gemini-4-hydrogen:free'],['openrouter','qwen/qwen3']]){
      assert.equal(policy.modelIdAllowed(...excluded),false);
    }
    assert.equal(policy.modelIdAllowed('gemini','gemini-3.5-flash-lite'),true);
    assert.deepEqual(policy.readPolicies({GEMINI_API_KEY:'synthetic'}),{});
    const fresh=await db.store('config');
    await db.store('save',{revision:fresh.revision,settings:settings()});
  });
  await t.test('shared explanations cache only canonical nonpersonal prompts',async()=>{
    await clean();selected.length=0;
    for(let i=0;i<2;i++)assert.equal((await dispatch(choice,turn({
      question:published,intent:'explain',message:'Explain this question.'
    }))).status,200);
    assert.equal(selected.length,1);
    assert.equal((await dispatch(choice,turn({question:published,intent:'explain',message:'Explain why I was wrong.'}))).body.code,'ADVANCED_LIMIT');
    assert.equal((await dispatch(choice,turn({question:published,intent:'hint'}))).status,200);
    assert.equal(selected.length,2);
    assert.equal(selected[1].model,light.model);
  });
  await t.test('only the service role can write overrides',async()=>{
    await db.pg.exec('set role service_role');
    try{
      assert.ok((await db.store('config')).revision);
      await assert.rejects(db.pg.query('select * from mora_private.januda_turns'),/permission denied/);
    }finally{await db.pg.exec('reset role');}
  });
});

test('authoring metadata validates and stays outside delivered questions',()=>{
  const q={id:'synthetic_Q1',type:'numeric',unit:1,tutorCategory:'reasoning',
    body:[{type:'text',value:'Synthetic number task.'}],answer:{mode:'numeric',value:1}};
  const pack={schemaVersion:2,subject:'synthetic',bucket:'pastUnit',questions:[q]};
  const {pack:delivery,questionTutorCategories}=policy.schema.deliveryPack(pack);
  assert.equal(questionTutorCategories[q.id],'reasoning');
  assert.equal(delivery.questions[0].tutorCategory,undefined);
  assert.throws(()=>policy.schema.validate({...pack,questions:[{...q,tutorCategory:'gpt-oss'}]}),/INVALID_TUTOR_CATEGORY/);
  assert.throws(()=>policy.schema.validateTutorCategories(delivery.questions,{not_this_id:'diagram'}),/INVALID_TUTOR_CATEGORY/);
  assert.throws(()=>policy.schema.validateTutorCategories([q],{}),/TUTOR_CATEGORY_IN_DELIVERY_PACK/);
});

test('reset windows and remote adapters use exact IDs, zero-cost routing and normalised usage',async()=>{
  assert.equal(policy.dayStart('pacific',Date.parse('2026-11-20T10:30:00Z')),'2026-11-20T08:00:00.000Z');
  assert.equal(policy.dayStart('pacific',Date.parse('2026-08-20T10:30:00Z')),'2026-08-20T07:00:00.000Z');
  const prompt=buildPrompt(turn(),null,[],false);
  for(const model of [light,vision,{...light,provider:'openrouter',model:'nvidia/nemotron-3.5-lightning:free'},
    {...light,provider:'gemini',model:'gemini-3.5-flash-lite'}]){
    const request=providerPayload(model,prompt,{GROQ_API_KEY:'server',GEMINI_API_KEY:'server',OPENROUTER_API_KEY:'server',
      CLOUDFLARE_AI_TOKEN:'server',CLOUDFLARE_ACCOUNT_ID:'0123456789abcdef0123456789abcdef'});
    assert.match(request.url,/^https:\/\//);
    if(model.provider==='openrouter')assert.deepEqual(request.body.provider.max_price,{prompt:0,completion:0,request:0,image:0});
    assert.ok(!JSON.stringify(request.body).includes('server'));
  }
  const infer=createInference({env:{GROQ_API_KEY:'server'},fetchFn:async()=>new Response(JSON.stringify({
    choices:[{finish_reason:'stop',message:{content:'<think>Private</think> Final answer'}}],
    usage:{prompt_tokens:50,completion_tokens:10,total_tokens:60}
  }))});
  assert.deepEqual(await infer(light,prompt),{status:'success',text:'Final answer',complete:true,usage:{input:50,output:10,total:60}});
});

test('admin eligibility is checked with the verified caller’s Supabase bearer',async()=>{
  const tokens=[];
  const db=createSupabase({env:{SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:'service'},fetchFn:async (url,options)=>{
    tokens.push([url,options.headers.Authorization]);
    return new Response(JSON.stringify(url.endsWith('/user')?{id:student}:url.endsWith('/uom_verification_status')?{verified:true}:{isAdmin:true,allowed:false}));
  }});
  const actor=await db.identify({headers:{authorization:'Bearer synthetic-bearer'}});
  assert.equal(await db.admin(actor),false);
  assert.ok(tokens.every(([,token])=>token==='Bearer synthetic-bearer'));
});

test('an absent Admin policy RPC prevents access to Januda settings and reports the missing prerequisite',async()=>{
  const requests=[];
  const handle=createHandler({
    env:{SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:'synthetic'},
    fetchFn:async url=>{
      const endpoint=new URL(url).pathname;
      requests.push(endpoint);
      if(endpoint==='/auth/v1/user')return Response.json({id:student});
      if(endpoint.endsWith('/uom_verification_status'))return Response.json({verified:true});
      return Response.json({code:'PGRST202',message:'Could not find public.admin_security_status'}, {status:404});
    }
  });
  const result=await dispatch(handle,{op:'admin_read'});
  assert.equal(result.status,503);
  assert.equal(result.body.code,'JANUDA_ADMIN_POLICY_MISSING');
  assert.deepEqual(requests,['/auth/v1/user','/rest/v1/rpc/uom_verification_status','/rest/v1/rpc/admin_security_status']);
});

test('Januda waits for positive university eligibility',async()=>{
  const db=createSupabase({env:{SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:'service'},
    fetchFn:async url=>Response.json(url.endsWith('/user')?{id:student}:{verified:false})});
  assert.equal(await db.identify({headers:{authorization:'Bearer synthetic-bearer'}}),null);
});

test('Januda supports sb_secret_ keys by omitting Bearer on service RPCs while keeping caller Bearer on user checks',async()=>{
  const calls=[];
  const secretKey='sb_secret_synthetic_test_key';
  const db=createSupabase({
    env:{SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:secretKey},
    fetchFn:async(url,options)=>{
      calls.push({path:new URL(url).pathname,headers:options.headers});
      if(url.endsWith('/user'))return Response.json({id:student});
      if(url.endsWith('/uom_verification_status'))return Response.json({verified:true});
      if(url.endsWith('/admin_security_status'))return Response.json({isAdmin:true,allowed:true});
      return Response.json({revision:1,settings:{}});
    }
  });
  const actor=await db.identify({headers:{authorization:'Bearer user-jwt'}});
  assert.equal(actor?.id,student);
  assert.equal(await db.admin(actor),true);
  await db.store('config');
  assert.equal(calls.length,4);
  for(const c of calls.slice(0,3)){
    assert.equal(c.headers.apikey,secretKey);
    assert.equal(c.headers.Authorization,'Bearer user-jwt');
  }
  assert.equal(calls[3].path,'/rest/v1/rpc/januda_store');
  assert.equal(calls[3].headers.apikey,secretKey);
  assert.equal('Authorization' in calls[3].headers,false);
});
