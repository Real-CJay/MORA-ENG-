const { readFile } = require('node:fs/promises');
const { runInNewContext } = require('node:vm');
const path = require('node:path');
const { schema, digest, buckets, validRef } = require('./januda-policy.cjs');
require('../js/app_published_content.js');
const published = globalThis.MoraPublishedContent;
const bundledFiles = {
  fluid:path.join(__dirname,'../subject_data/fluid.js'),
  materials:path.join(__dirname,'../subject_data/materials.js'),
  math:path.join(__dirname,'../subject_data/math.js'),
  mechanics:path.join(__dirname,'../subject_data/mechanics.js')
};
const bundled = new Map();
const blockedSynthetic = /^__dev_synthetic_|^__sample_/;
const imageTypes = ['image/png','image/jpeg','image/webp'];
const tidy = value => String(value??'').replace(/<[^>\n]{1,200}>/g,' ').replace(/\s+/g,' ').trim();
async function readBytes(response,maxBytes) {
  if(!response.ok||!response.body||Number(response.headers.get('content-length'))>maxBytes)throw Error('CONTENT_UNAVAILABLE');
  const reader=response.body.getReader(), chunks=[];
  let size=0;
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      size+=value.length;
      if(size>maxBytes)throw Error('CONTENT_TOO_LARGE');
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks,size);
  }finally{
    await reader.cancel().catch(()=>{});
  }
}
function formatBlocks(blocks) {
  return (blocks||[]).map(block=>{
    if(block.type==='math')return '$'+block.latex+'$';
    if(block.type==='table')return [block.header||[],...(block.rows||[])].map(row=>row.join(' | ')).join('\n');
    return block.type==='image'?'[diagram]':tidy(block.value);
  }).join('\n');
}
function questionText(q,stimulus) {
  if(!q.body)return [tidy(q.context),tidy(q.text),...(q.opts||[]).map((v,i)=>String.fromCharCode(65+i)+'. '+tidy(v))].filter(Boolean).join('\n');
  const options=(q.options||[]).map(row=>row.label+'. '+formatBlocks(row.body));
  const matching=['left','right'].flatMap(side=>(q.matching?.[side]||[]).map(row=>side+': '+formatBlocks(row.body)));
  return [formatBlocks(stimulus?.body),formatBlocks(q.body),...options,...matching].filter(Boolean).join('\n');
}
async function loadBundled(moduleKey) {
  if(!Object.hasOwn(bundledFiles,moduleKey))return null;
  if(!bundled.has(moduleKey))bundled.set(moduleKey,(async()=>{
    const code=await readFile(bundledFiles[moduleKey],'utf8');
    const sandbox={window:{}};
    // Only fixed, checked-in assets are evaluated; no request-supplied code.
    runInNewContext(code,sandbox,{timeout:200,contextCodeGeneration:{strings:false,wasm:false}});
    return sandbox.window.MORA_SUBJECT_CHUNKS?.[moduleKey];
  })().catch(error=>{bundled.delete(moduleKey);throw error;}));
  return bundled.get(moduleKey);
}
function createContextResolver({env,fetchFn}) {
  // A single bound applies across all reads for each request.
  return async function resolve(ref) {
    if(!validRef(ref)||blockedSynthetic.test(ref.moduleKey)||blockedSynthetic.test(ref.questionId))return null;
    const signal=AbortSignal.timeout(6500);
    if(ref.kind==='bundled'){
      const chunk=await loadBundled(ref.moduleKey);
      if(!chunk)return null;
      for(const bucket of buckets){
        const q=(chunk[bucket]||[]).find(row=>row.id===ref.questionId);
        if(!q)continue;
        const name=typeof q.img==='string'&&/^\/?IMAGES\/(?:[A-Za-z0-9_. -]+\/)*[A-Za-z0-9_. -]+\.(?:png|jpe?g|webp)$/i.test(q.img)?
          q.img.replace(/^\//,''):null;
        const origin=env.JANUDA_BUNDLED_ORIGIN;
        const imageRequired=!!name;
        const category=schema.deriveTutorCategory(q,bucket,imageRequired);
        return {
          key:['bundled',ref.moduleKey,q.id].join(':'),
          fingerprint:digest(JSON.stringify(q)),
          category,bucket,imageRequired,text:questionText(q),
          async images(){
            if(!name)return [];
            if(!origin)throw Error('DIAGRAM_UNAVAILABLE');
            const base=new URL(origin);
            if(base.protocol!=='https:'||base.origin!==origin||name.split('/').some(part=>part==='.'||part==='..'))
              throw Error('DIAGRAM_UNAVAILABLE');
            const response=await fetchFn(new URL('/'+name.split('/').map(encodeURIComponent).join('/'),base),
              {signal,redirect:'error'});
            const mime=response.headers.get('content-type')?.split(';')[0];
            if(!imageTypes.includes(mime))throw Error('DIAGRAM_UNAVAILABLE');
            return [{mime,bytes:await readBytes(response,2097152)}];
          }
        };
      }
      return null;
    }

    if(!env.SUPABASE_URL)return null;
    const scope={moduleKey:ref.moduleKey,placementId:ref.placementId,bucket:ref.bucket,entryId:ref.entryId};
    const transport=async (action,params)=>{
      const url=new URL(env.SUPABASE_URL+'/functions/v1/content-delivery');
      url.searchParams.set('action',action);
      for(const [key,val] of Object.entries(params))
        if(key!=='moduleKey')url.searchParams.set(['packId','assetId'].includes(key)?'itemId':key,val);
      const response=await fetchFn(url,{signal,redirect:'error'});
      const max=action==='manifest'?262144:action==='version'||action==='head'?8192:2097152;
      const bytes=await readBytes(response,max);
      return action==='head'||action==='version'?schema.parse(bytes.toString('utf8')):bytes;
    };
    const entry=await published.loadVersion(scope,ref.versionId,transport);
    const q=entry.questions.find(question=>question.id===ref.questionId);
    if(!q)return null;
    const stimulus=entry.stimuli[q.stimulusId];
    const ids=schema.tutorDiagramIds(q,stimulus,entry.manifest.questionImages?.[q.id]?.assetId);
    const imageRequired=ids.length>0;
    const category=entry.manifest.questionTutorCategories?.[q.id]||schema.deriveTutorCategory(q,scope.bucket,imageRequired);
    return {
      key:['published',scope.moduleKey,scope.placementId,scope.bucket,scope.entryId,q.id].join(':'),
      fingerprint:digest(ref.versionId+':'+q.id),
      category,bucket:scope.bucket,imageRequired,text:questionText(q,stimulus),
      async images(){
        if(ids.length>3)throw Error('DIAGRAM_UNAVAILABLE');
        return Promise.all(ids.map(async assetId=>{
          const asset=entry.manifest.assets.find(row=>row.assetId===assetId);
          if(!asset||!imageTypes.includes(asset.mime))throw Error('DIAGRAM_UNAVAILABLE');
          const bytes=await transport('asset',{...scope,versionId:ref.versionId,assetId});
          if(bytes.length!==asset.bytes||digest(bytes)!==asset.sha256)throw Error('DIAGRAM_UNAVAILABLE');
          return {mime:asset.mime,bytes};
        }));
      }
    };
  };
}
module.exports={createContextResolver,questionText,readBytes};
