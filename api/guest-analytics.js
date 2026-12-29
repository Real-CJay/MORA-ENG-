// Bounded anonymous telemetry only. These records are never trusted grades.
const crypto=require('node:crypto');
const {isIP}=require('node:net');
const MAX_BYTES=4096;
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
function header(req,name){const value=req.headers?.[name];return typeof value==='string'?value:'';}
function positive(value,fallback,max){const n=Number(value);return Number.isSafeInteger(n)&&n>0&&n<=max?n:fallback;}
function valid(p,now=Date.now()){
  const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
  return p&&typeof p==='object'&&!Array.isArray(p)&&
    Object.keys(p).sort().join(',')==='appMode,completedAt,countdownLimit,guestId,operationId,score,subject,timeTaken,total'&&
    uuid.test(p.operationId||'')&&typeof p.guestId==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(p.guestId)&&
    typeof p.subject==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(p.subject)&&
    ['pastpaper','target','fullpaper'].includes(p.appMode)&&
    ['score','total','timeTaken','countdownLimit'].every(k=>Number.isSafeInteger(p[k]))&&
    p.total>=1&&p.total<=10000&&p.score>=0&&p.score<=p.total&&
    p.timeTaken>=0&&p.timeTaken<=86400&&p.countdownLimit>=0&&p.countdownLimit<=86400&&
    typeof p.completedAt==='string'&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{3}Z$/.test(p.completedAt)&&
    Number.isFinite(Date.parse(p.completedAt))&&new Date(p.completedAt).toISOString()===p.completedAt&&
    Date.parse(p.completedAt)>=0&&
    Date.parse(p.completedAt)<=now+300000;
}
function createHandler({env=process.env,fetchFn=fetch}={}){
 return async(req,res)=>{
  const reply=(status,body)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');
    res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(body));};
  if(req.method!=='POST'){res.setHeader('Allow','POST');return reply(405,{error:'METHOD_NOT_ALLOWED'});}
  if(header(req,'content-type').split(';')[0].trim()!=='application/json')return reply(415,{error:'JSON_REQUIRED'});
  // Browsers use this same-origin endpoint. CORS is not the abuse boundary.
  const origin=header(req,'origin');
  if(origin){try{if(new URL(origin).host!==header(req,'host')||
    !['http:','https:'].includes(new URL(origin).protocol))return reply(403,{error:'ORIGIN_DENIED'});
  }catch{return reply(403,{error:'ORIGIN_DENIED'});}}
  let p;
  try{
   const raw=Buffer.isBuffer(req.body)?req.body.toString('utf8'):typeof req.body==='string'?req.body:JSON.stringify(req.body);
   if(!raw||Buffer.byteLength(raw)>MAX_BYTES)return reply(413,{error:'BODY_TOO_LARGE'});
   p=JSON.parse(raw);if(!valid(p))return reply(400,{error:'INVALID_TELEMETRY'});
  }catch{return reply(400,{error:'INVALID_TELEMETRY'});}
  if(!env.SUPABASE_URL||!env.SUPABASE_SERVICE_ROLE_KEY)return reply(503,{error:'TELEMETRY_UNAVAILABLE'});
  // Vercel overwrites X-Forwarded-For. Local/non-Vercel servers trust only socket IP.
  const ip=env.VERCEL==='1'?header(req,'x-forwarded-for').split(',')[0].trim():req.socket?.remoteAddress;
  if(!isIP(ip||''))return reply(503,{error:'TELEMETRY_UNAVAILABLE'});
  const rpc=async(name,body)=>{
   const key=env.SUPABASE_SERVICE_ROLE_KEY;
   const headers={'Content-Type':'application/json',apikey:key};
   if(!key.startsWith('sb_secret_'))headers.Authorization='Bearer '+key;
   const response=await fetchFn(env.SUPABASE_URL+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',
    signal:AbortSignal.timeout(5000),headers,body:JSON.stringify(body)});
   const data=await response.json();if(!response.ok)throw Error(data?.message==='GUEST_RECEIPT_CONFLICT'?'CONFLICT':'UNAVAILABLE');
   return data;
  };
  try{
   for(const [key,window_ms,max_requests] of [
    ['guest-intake:ip:'+ip,60000,positive(env.GUEST_ANALYTICS_IP_LIMIT,20,600)],
    ['guest-intake:global',3600000,positive(env.GUEST_ANALYTICS_GLOBAL_HOURLY_LIMIT,10000,100000)]
   ]){
    const rate=await rpc('consume_rate_limit',{bucket_key:'ip:'+hash(key),window_ms,max_requests});
    if(typeof rate?.limited!=='boolean'||!Number.isFinite(rate.resetAt))throw Error('UNAVAILABLE');
    if(rate.limited){res.setHeader('Retry-After',String(Math.max(1,Math.ceil((rate.resetAt-Date.now())/1000))));
      return reply(429,{error:'RATE_LIMITED'});}
   }
   const saved=await rpc('save_guest_analytics',{p_operation:p});
   if(saved?.operationId!==p.operationId)throw Error('UNAVAILABLE');
   return reply(200,saved);
  }catch(error){return reply(error.message==='CONFLICT'?409:503,
    {error:error.message==='CONFLICT'?'RECEIPT_CONFLICT':'TELEMETRY_UNAVAILABLE'});}
 };
}
module.exports=createHandler();module.exports.createHandler=createHandler;module.exports.valid=valid;
