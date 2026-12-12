import {createHandler,GradingError,checkGradingRate} from './core.mjs';
import {configuredDeliveryOrigins} from '../content-delivery/core.mjs';
const env=name=>Deno.env.get(name),base=env('SUPABASE_URL'),key=env('SUPABASE_SERVICE_ROLE_KEY');
async function rpc(name,body){
  const response=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',
    signal:AbortSignal.timeout(8000),headers:{Authorization:`Bearer ${key}`,apikey:key,'Content-Type':'application/json'},
    body:JSON.stringify(body)});
  const data=await response.json();
  if(!response.ok){const code=['GRADING_VERSION_UNAVAILABLE','GRADING_RECEIPT_CONFLICT','GRADING_SESSION_PENDING','GRADING_SESSION_MISMATCH'].includes(data?.message)
    ?data.message:'GRADING_UNAVAILABLE';throw new GradingError(code,code==='GRADING_UNAVAILABLE'?503:409);}
  return data;
}
Deno.serve(createHandler({
  origins:configuredDeliveryOrigins(env('UPLOAD_ALLOWED_ORIGINS'),env('DELIVERY_ALLOWED_ORIGINS'),env('UPLOAD_PREVIEW_ORIGIN'),env('UPLOAD_LOCAL_ORIGIN')),
  async authenticate(token){
    const r=await fetch(base+'/auth/v1/user',{redirect:'error',signal:AbortSignal.timeout(8000),
      headers:{Authorization:token,apikey:env('SUPABASE_ANON_KEY')}});
    if(!r.ok)throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);
    const user=await r.json();if(!user.id||user.is_anonymous)throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);
    const status=await fetch(base+'/rest/v1/rpc/uom_verification_status',{method:'POST',body:'{}',
      redirect:'error',signal:AbortSignal.timeout(8000),
      headers:{Authorization:token,apikey:env('SUPABASE_ANON_KEY'),'Content-Type':'application/json'}});
    if(!status.ok)throw new GradingError('GRADING_UNAVAILABLE',503);
    if((await status.json())?.verified!==true)throw new GradingError('GRADING_SIGN_IN_REQUIRED',403);
    return user.id;
  },
  async limit(owner){
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('offline-grade:'+owner));
    const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
    const result=await rpc('consume_rate_limit',{bucket_key:'user:'+hex,window_ms:60000,max_requests:60});
    checkGradingRate(result);
  },
  resolve:(moduleKey,refs)=>rpc('resolve_grading_questions',{p_module_key:moduleKey,p_refs:refs}),
  save:(owner,operation,summary)=>rpc('save_regraded_attempt',{p_actor:owner,p_operation:operation,p_summary:summary})
}));
