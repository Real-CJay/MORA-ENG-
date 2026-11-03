import '../../../js/question_runtime.js';
import '../../../js/app_v2_responses.js';
import '../../../js/grading_contract.js';
import { parseStrictJSON } from '../content-upload/strict-json.mjs';

const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const id=/^[A-Za-z0-9_-]{1,120}$/;
export class GradingError extends Error { constructor(code,status=400){super(code);this.status=status;} }
export function checkGradingRate(result){
  if(!result||typeof result.limited!=='boolean'||!Number.isFinite(result.resetAt))throw new GradingError('GRADING_UNAVAILABLE',503);
  if(result.limited)throw new GradingError('GRADING_RATE_LIMITED',429);
}
async function readBody(request){
  const reader=request.body?.getReader();if(!reader)throw new GradingError('GRADING_INVALID_INPUT');
  let bytes=0,timer;const parts=[];
  const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new GradingError('GRADING_READ_TIMEOUT',408)),8000);});
  try{while(true){const {done,value}=await Promise.race([reader.read(),deadline]);if(done)break;
    bytes+=value.byteLength;if(bytes>4194304)throw new GradingError('GRADING_TOO_LARGE',413);parts.push(value);
  }}catch(error){reader.cancel().catch(()=>{});throw error;}finally{clearTimeout(timer);reader.releaseLock();}
  const data=new Uint8Array(bytes);let offset=0;for(const p of parts){data.set(p,offset);offset+=p.length;}
  try{return parseStrictJSON(new TextDecoder('utf-8',{fatal:true}).decode(data));}catch{throw new GradingError('GRADING_INVALID_INPUT');}
}
export function createHandler({origins,authenticate,limit,resolve,save}){
  return async request=>{
    const origin=request.headers.get('Origin');
    const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin',
      ...(origins.includes(origin)?{'Access-Control-Allow-Origin':origin}:{}),
      'Access-Control-Allow-Headers':'authorization,apikey,content-type,x-client-info',
      'Access-Control-Allow-Methods':'POST,OPTIONS'};
    const reply=(value,status=200)=>new Response(JSON.stringify(value),{status,headers});
    try{
      if(origin&&!origins.includes(origin))throw new GradingError('GRADING_ORIGIN_DENIED',403);
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
      if(request.method!=='POST')throw new GradingError('GRADING_METHOD_NOT_ALLOWED',405);
      const token=request.headers.get('Authorization');
      if(!token?.startsWith('Bearer '))throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);
      const owner=await authenticate(token);
      if(!uuid.test(owner||''))throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);
      if(request.headers.get('Content-Type')?.split(';')[0].trim()!=='application/json')throw new GradingError('GRADING_JSON_REQUIRED',415);
      await limit(owner);
      const body=await readBody(request),op=body?.operation,p=op?.payload;
      if(!body||Object.keys(body).join(',')!=='operation'||!op||op.type!=='regrade_attempt'||
        !uuid.test(op.operationId||'')||op.userId!==owner||!Number.isFinite(Date.parse(op.occurredAt))||
        !p||Object.keys(p).sort().join(',')!=='answers,kind,mode,moduleKey,sessionId,timeTaken'||
        !['legacy','v2'].includes(p.kind)||!uuid.test(p.sessionId||'')||!id.test(p.moduleKey||'')||
        !['pastpaper','target','fullpaper','practice','exam'].includes(p.mode)||
        !Number.isSafeInteger(p.timeTaken)||p.timeTaken<0||p.timeTaken>86400||
        !Array.isArray(p.answers)||!p.answers.length||p.answers.length>5000||
        p.answers.some(a=>!id.test(a?.questionId||'')||!id.test(a?.versionId||'')))
        throw new GradingError('GRADING_INVALID_INPUT');
      // Only service-owned, immutable version records supply grading material.
      const keys=await resolve(p.moduleKey,p.answers.map(a=>({versionId:a.versionId,questionId:a.questionId})));
      let summary;try{summary=globalThis.MoraGradingContract.grade(p.moduleKey,p.answers,keys);}
      catch(error){throw new GradingError(error.message==='GRADING_VERSION_UNAVAILABLE'?error.message:'GRADING_INVALID_INPUT');}
      if(await authenticate(token)!==owner)throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);
      return reply(await save(owner,op,summary));
    }catch(error){return reply({error:error instanceof GradingError?error.message:'GRADING_UNAVAILABLE'},
      error instanceof GradingError?error.status:503);}
  };
}
