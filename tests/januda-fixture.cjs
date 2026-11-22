const {PGlite}=require('@electric-sql/pglite');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const {createContextResolver}=require('../lib/januda-context.cjs');
const {fixture}=require('./published-menu-fixture.cjs');
const {createHandler}=require('../api/januda.js');
const {modelKey}=require('../lib/januda-policy.cjs');

const admin='00000000-0000-4000-8000-000000000071';
const student='00000000-0000-4000-8000-000000000072';
const modelLimits={rpm:30,rpd:100,tpm:30000,tpd:200000,neurons:null};
function model(provider,model,props={}){
  return {provider,model,vision:false,advanced:false,enabled:true,verified:true,archived:false,
    limits:{...modelLimits},...props};
}
const light=model('groq','openai/gpt-oss-20b');
const advanced=model('groq','openai/gpt-oss-120b',{advanced:true});
const vision=model('cloudflare','@cf/google/gemma-4-26b-a4b-it',{vision:true});
const alternate=model('cloudflare','@cf/zai-org/glm-4.7-flash');
function settings(){
  return {models:[light,advanced,vision,alternate],
    routes:{standard:[light,alternate].map(m=>modelKey(m.provider,m.model)),reasoning:[modelKey(advanced.provider,advanced.model)],diagram:[modelKey(vision.provider,vision.model)]},
    turnsPerDay:10,advancedPerDay:1};
}
const policies={
  groq:{limits:{...modelLimits},reset:'rolling'},
  cloudflare:{limits:{...modelLimits,neurons:10000},reset:'utc'}
};
const migration=readFileSync(path.join(__dirname,'../supabase/migrations/20261120165724_januda_tutor.sql'),'utf8');
async function database(){
  const pg=new PGlite();
  await pg.exec('create role anon; create role authenticated; create role service_role; create schema mora_private; grant usage on schema mora_private to service_role;');
  await pg.exec(migration);
  const store=async(op,p={})=>(await pg.query('select public.januda_store($1,$2) result',[op,JSON.stringify(p)])).rows[0].result;
  await store('save',{revision:1,settings:settings()});
  return {pg,store};
}
const questions=fixture({tutorCategory:'reasoning'});
const first=questions.rows[0];
const published={kind:'published',...first.scope,versionId:first.versionId,questionId:'synthetic_Q001'};
const diagram={kind:'bundled',moduleKey:'synthetic',questionId:'synthetic_diagram'};
const questionResolver=createContextResolver({env:{SUPABASE_URL:'https://synthetic.invalid'},fetchFn:async url=>{
  const q=new URL(url).searchParams;
  const action=q.get('action');
  const payload=await questions.transport(action,{
    placementId:q.get('placementId'),bucket:q.get('bucket'),entryId:q.get('entryId'),versionId:q.get('versionId')
  });
  return new Response(action==='head'||action==='version'?JSON.stringify(payload):payload);
}});
async function resolve(ref){
  if(ref.kind==='published')return questionResolver(ref);
  if(ref.moduleKey===diagram.moduleKey&&ref.questionId===diagram.questionId)
    return {key:'bundled:synthetic:synthetic_diagram',fingerprint:'synthetic-diagram-v1',category:'diagram',imageRequired:true,
      text:'Interpret the axes in this synthetic stress–strain diagram.',
      async images(){return [{mime:'image/png',bytes:Buffer.from('synthetic image fixture')}];}};
  return null;
}
function syntheticReply(model,prompt){
  return {status:'success',text:prompt.images.length?
    'The vertical axis shows stress and the horizontal axis shows strain.':
    'Start with the governing relation. For a linear spring, $F = kx$.',complete:true,usage:{input:180,output:22,total:202}};
}
function turn(overrides={}){
  return {requestId:randomUUID(),intent:'chat',message:'Explain a linear spring.',...overrides};
}
function handler(db,infer=syntheticReply,options={}){
  return createHandler({
    env:{JANUDA_SHARED_EXPLANATIONS:'1'},
    db:{
      ...db,
      identify:async req=>req.headers.authorization==='Bearer synthetic-admin'?
        {id:admin,token:'admin'}:req.headers.authorization==='Bearer synthetic-student'?{id:student,token:'student'}:null,
      admin:async actor=>actor.token==='admin'
    },
    resolve,infer,policies,...options
  });
}
async function dispatch(handle,body,token='synthetic-student'){
  const headers={};
  const req={method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+token},body};
  const res={setHeader(key,value){headers[key]=value;},end(text){this.payload=JSON.parse(text);}};
  await handle(req,res);
  return {status:res.statusCode,headers,body:res.payload};
}
module.exports={database,settings,policies,handler,dispatch,turn,published,diagram,resolve,student,admin,light,advanced,vision,alternate};
