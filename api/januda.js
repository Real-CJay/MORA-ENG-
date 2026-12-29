const { randomUUID } = require('node:crypto');
const policy = require('../lib/januda-policy.cjs');
const providers = require('../lib/januda-providers.cjs');
const { createContextResolver } = require('../lib/januda-context.cjs');

const errors = {
  SIGN_IN_REQUIRED:'Sign in to ask Januda Ayya.',
  ADMIN_REQUIRED:'Admin access and any required security verification are needed.',
  JANUDA_ADMIN_POLICY_MISSING:'Januda Ayya’s Admin security endpoint is missing from this backend.',
  INVALID_REQUEST:'Check the request and try again.',
  CLIENT_UPDATE_REQUIRED:'Refresh Mora Quiz to use Januda Ayya.',
  CONFIG_INVALID:'Check the model IDs, capabilities, category assignments and limits.',
  FREE_ACCOUNT_REQUIRED:'Verify the free-only account in the server configuration before enabling this model.',
  STALE_CONFIG:'The settings changed in another session. Reload before saving.',
  STUDENT_LIMIT:'You’ve reached today’s Januda Ayya allowance.',
  DUPLICATE_REQUEST:'This request has already been received.',
  TURN_IN_PROGRESS:'Januda Ayya is still answering a request.',
  ADVANCED_LIMIT:'You’ve used today’s advanced tutoring allowance.',
  QUESTION_UNAVAILABLE:'Januda Ayya could not load the current question. You can still ask a general question.',
  DIAGRAM_UNAVAILABLE:'Januda Ayya could not use this diagram.',
  REFUSED:'Januda Ayya couldn’t answer this request. Try asking about the underlying concept.',
  NO_CAPACITY:'Januda Ayya is unavailable right now. Try again later.',
  PROVIDER_UNAVAILABLE:'Januda Ayya couldn’t answer this time. Try again shortly.'
};
const responseCode = {DUPLICATE_REQUEST:409,TURN_IN_PROGRESS:429,STUDENT_LIMIT:429,ADVANCED_LIMIT:429};
function send(res,status,body,retryAfter) {
  res.statusCode=status;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  if(retryAfter)res.setHeader('Retry-After',String(retryAfter));
  res.end(JSON.stringify(body));
}
function fail(res,status,code,retryAfter) {
  send(res,status,{code,error:errors[code]||errors.NO_CAPACITY,...(retryAfter?{retryAfter}:{})},retryAfter);
}
function parseBody(req) {
  const raw=Buffer.isBuffer(req.body)?req.body.toString('utf8'):
    typeof req.body==='string'?req.body:JSON.stringify(req.body);
  if(!raw||Buffer.byteLength(raw)>32768)throw Error('INVALID_REQUEST');
  return JSON.parse(raw);
}
function createSupabase({env,fetchFn}) {
  async function call(path,{body,bearer,timeout=3500}={}) {
    const serviceKey=env.SUPABASE_SERVICE_ROLE_KEY;
    if(!env.SUPABASE_URL||!serviceKey)throw Error('DATABASE_UNAVAILABLE');
    const authToken=bearer||(serviceKey.startsWith('sb_secret_')?'':serviceKey);
    const headers={apikey:serviceKey,'Content-Type':'application/json'};
    if(authToken)headers.Authorization='Bearer '+authToken;
    return fetchFn(env.SUPABASE_URL+path,{
      method:body?'POST':'GET',signal:AbortSignal.timeout(timeout),redirect:'error',
      headers,
      ...(body?{body:JSON.stringify(body)}:{})
    });
  }
  return {
    async identify(req){
      const match=typeof req.headers?.authorization==='string'&&/^Bearer ([^\s]+)$/i.exec(req.headers.authorization);
      if(!match)return null;
      const response=await call('/auth/v1/user',{bearer:match[1]});
      if([401,403].includes(response.status))return null;
      if(!response.ok)throw Error('AUTH_UNAVAILABLE');
      const user=await response.json();
      if(typeof user.id!=='string'||!policy.uuid.test(user.id)||user.is_anonymous)return null;
      const eligibility=await call('/rest/v1/rpc/uom_verification_status',{body:{},bearer:match[1]});
      if(!eligibility.ok)throw Error('AUTH_UNAVAILABLE');
      return (await eligibility.json())?.verified===true?{id:user.id,token:match[1]}:null;
    },
    async admin(actor){
      const response=await call('/rest/v1/rpc/admin_security_status',{body:{},bearer:actor.token});
      if([401,403].includes(response.status))return false;
      if(!response.ok){
        const data=response.status===404?await response.json().catch(()=>null):null;
        if(data?.code==='PGRST202'&&typeof data.message==='string'&&data.message.includes('admin_security_status'))
          throw new Error('JANUDA_ADMIN_POLICY_MISSING');
        throw new Error('AUTH_UNAVAILABLE');
      }
      const data=await response.json();
      return data?.isAdmin===true&&data.allowed===true;
    },
    async store(op,p={}){
      const response=await call('/rest/v1/rpc/januda_store',{body:{p_op:op,p}});
      if(!response.ok)throw Error('DATABASE_UNAVAILABLE');
      return response.json();
    }
  };
}
function dayStarts(policies) {
  return Object.fromEntries(Object.keys(policy.providers).map(name=>
    [name,policy.dayStart(policies[name]?.reset||'rolling')]));
}
function validSnapshot(data) {
  return Number.isSafeInteger(data?.revision)&&policy.normalizeConfig(data.settings);
}
async function administer({body,res,actor,db,resolve,policies}) {
  if(!await db.admin(actor))return fail(res,403,'ADMIN_REQUIRED');
  if(body.op==='admin_read'&&policy.fields(body,['op'])){
    const snapshot=await db.store('config');
    if(!validSnapshot(snapshot))throw Error('CONFIG_INVALID');
    const usage=await db.store('usage',{dayStarts:dayStarts(policies)});
    const accounts=Object.fromEntries(Object.entries(policies).map(([name,config])=>[name,config.limits]));
    return send(res,200,{...snapshot,usage,accounts});
  }
  if(body.op==='admin_save'&&policy.fields(body,['op','revision','settings'])){
    const settings=policy.normalizeConfig(body.settings);
    if(!settings||!Number.isSafeInteger(body.revision))return fail(res,400,'CONFIG_INVALID');
    if(settings.models.some(model=>model.enabled&&!Object.hasOwn(policies,model.provider)))
      return fail(res,400,'FREE_ACCOUNT_REQUIRED');
    const result=await db.store('save',{revision:body.revision,settings});
    if(result?.code==='STALE_CONFIG')return fail(res,409,'STALE_CONFIG');
    if(!validSnapshot(result))throw Error('CONFIG_INVALID');
    return send(res,200,result);
  }
  if((body.op==='admin_question'&&policy.fields(body,['op','question'])||
    body.op==='admin_override'&&policy.fields(body,['op','question','category'])&&
    (body.category===null||policy.categories.includes(body.category)))&&policy.validRef(body.question)){
    const context=await resolve(body.question).catch(()=>null);
    if(!context)return fail(res,404,'QUESTION_UNAVAILABLE');
    const key=context.key;
    if(body.op==='admin_override')await db.store('override',{actor:actor.id,key,category:body.category});
    const {category}=await db.store('category',{key});
    return send(res,200,{category:category||context.category,automatic:context.category,override:category||null});
  }
  return fail(res,400,'INVALID_REQUEST');
}

function createHandler({env=process.env,fetchFn=fetch,db=createSupabase({env,fetchFn}),
  resolve=createContextResolver({env,fetchFn}),infer=providers.createInference({env,fetchFn}),policies=policy.readPolicies(env)}={}){
  return async function handler(req,res){
    if(req.method!=='POST'){res.setHeader('Allow','POST');return fail(res,405,'INVALID_REQUEST');}
    if(String(req.headers?.['content-type']||'').split(';')[0].trim()!=='application/json')
      return fail(res,415,'INVALID_REQUEST');
    const origin=req.headers?.origin;
    if(origin){
      try{if(new URL(origin).host!==req.headers.host)return fail(res,403,'INVALID_REQUEST');}
      catch{return fail(res,403,'INVALID_REQUEST');}
    }
    let body;
    try{body=parseBody(req);}catch{return fail(res,400,'INVALID_REQUEST');}
    if(policy.plain(body)&&('systemPrompt' in body||'provider' in body||'userPrompt' in body))
      return fail(res,409,'CLIENT_UPDATE_REQUIRED');
    const admin=typeof body?.op==='string'&&body.op.startsWith('admin_');
    if(!admin&&!policy.validTurn(body))return fail(res,400,'INVALID_REQUEST');
    let receipt;
    try{
      const actor=await db.identify(req);
      if(!actor)return fail(res,401,'SIGN_IN_REQUIRED');
      if(admin)return await administer({body,res,actor,db,resolve,policies});
      const snapshot=await db.store('config');
      if(!validSnapshot(snapshot))throw Error('CONFIG_INVALID');
      const {settings,revision}=snapshot;
      const ref={actor:actor.id,turn:body.requestId};
      const admission=await db.store('begin',{...ref,limit:settings.turnsPerDay});
      if(!admission?.ok)return fail(res,responseCode[admission?.code]||503,admission?.code||'NO_CAPACITY',admission?.retryAfter);
      receipt=ref;

      const context=body.question&&body.exam!==true?await resolve(body.question).catch(()=>null):null;
      if(body.question&&body.exam!==true&&!context)return fail(res,409,'QUESTION_UNAVAILABLE');
      const override=context?(await db.store('category',{key:context.key})).category:null;
      const category=policy.chooseCategory(context,override,body.exam===true?'chat':body.intent,body.message);
      const canonical = context && body.intent==='explain'&&body.message.trim()===providers.canonicalExplanation&&
        !body.history?.length&&!context.imageRequired&&category!=='diagram';
      const cacheable=canonical&&env.JANUDA_SHARED_EXPLANATIONS==='1';
      const cacheKey=cacheable?policy.digest([
        providers.promptVersion,'en',context.key,context.fingerprint,category,revision
      ].join('|')):null;
      if(cacheKey){
        const {text}=await db.store('get_cache',{key:cacheKey});
        if(typeof text==='string'&&text)return send(res,200,{text});
      }
      const models=policy.routes(settings,category,policies).filter(model=>
        model.provider!=='gemini'||cacheable);
      if(!models.length)return fail(res,503,'NO_CAPACITY');

      const images=category==='diagram'&&context?await context.images().catch(()=>[]):[];
      if(category==='diagram'&&!images.length)return fail(res,422,'DIAGRAM_UNAVAILABLE');
      const prompt=providers.buildPrompt(body,context,images,body.exam!==true);
      let used=0,advancedLimit=false,retryAfter=0;
      for(const model of models){
        if(used>=2)break;
        const attempt=randomUUID();
        const reserve=await db.store('reserve',{...ref,attempt,revision,provider:model.provider,model:model.model,
          modelLimits:policy.limits(model.limits),providerLimits:policy.limits(policies[model.provider].limits),
          dayStart:policy.dayStart(policies[model.provider].reset),
          tokens:prompt.inputEstimate+prompt.maxOutput,neurons:policy.neurons(model,prompt.inputEstimate,prompt.maxOutput),
          advanced:model.advanced,advancedLimit:settings.advancedPerDay});
        if(!reserve?.ok){
          if(reserve?.code==='ADVANCED_LIMIT')advancedLimit=true;
          if(!['ADVANCED_LIMIT','ROUTE_LIMIT','COOLDOWN'].includes(reserve?.code))break;
          continue;
        }
        used++;
        const result=await infer(model,prompt);
        retryAfter=Math.max(retryAfter,result.retryAfter||0);
        await db.store('settle',{attempt,status:result.status,
          blockedUntil:result.retryAfter?new Date(Date.now()+result.retryAfter*1000).toISOString():null,
          tokens:result.usage?.total??null,
          neurons:result.usage?policy.neurons(model,result.usage.input,result.usage.output):null
        });
        if(result.status==='refused')return fail(res,422,'REFUSED');
        if(result.status==='success'){
          if(cacheKey&&result.complete)await db.store('put_cache',{key:cacheKey,text:result.text}).catch(()=>{});
          return send(res,200,{text:result.text});
        }
        if(!result.retry)break;
      }
      if(!used&&advancedLimit)return fail(res,429,'ADVANCED_LIMIT');
      return fail(res,503,used?'PROVIDER_UNAVAILABLE':'NO_CAPACITY',retryAfter);
    }catch(error){
      return fail(res,503,error?.message==='JANUDA_ADMIN_POLICY_MISSING'?'JANUDA_ADMIN_POLICY_MISSING':'NO_CAPACITY');
    }
    finally{
      if(receipt)await db.store('finish_turn',receipt).catch(()=>{});
    }
  };
}
module.exports=createHandler();
module.exports.createHandler=createHandler;
module.exports.createSupabase=createSupabase;
