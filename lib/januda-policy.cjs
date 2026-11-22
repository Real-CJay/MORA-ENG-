const { createHash } = require('node:crypto');
const schema = require('../js/content_schema.js');

const buckets = ['pastUnit', 'pastPaper', 'targetNormal', 'targetHard'];
const providers = {
  groq: { key:'GROQ_API_KEY', url:'https://api.groq.com/openai/v1/chat/completions' },
  gemini: { key:'GEMINI_API_KEY', url:'https://generativelanguage.googleapis.com/v1beta/models/' },
  cloudflare: { key:'CLOUDFLARE_AI_TOKEN' },
  openrouter: { key:'OPENROUTER_API_KEY', url:'https://openrouter.ai/api/v1/chat/completions' }
};
const categories = schema.tutorCategories;
const intents = ['chat','hint','explain','steps','alternative','verify','diagram'];
const dimensions = ['rpm','rpd','tpm','tpd','neurons'];
const unmetered = 2147483647;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const id = /^[A-Za-z0-9_-]{1,120}$/;
const digest = data => createHash('sha256').update(data).digest('hex');
const plain = value => !!value && typeof value==='object' && !Array.isArray(value);
function fields(value, required, optional = []) {
  return plain(value) && required.every(key=>Object.hasOwn(value,key)) &&
    Object.keys(value).every(key=>required.includes(key)||optional.includes(key));
}
function modelIdAllowed(provider, model) {
  if(typeof model!=='string'||model.length>150||!Object.hasOwn(providers,provider))return false;
  if(/(?:^|\/)gemini[-_. ]?4(?:[-_. :]|$)/i.test(model))return false;
  if(provider!=='gemini'&&/(?:^|\/)gemini-/i.test(model))return false;
  if(provider==='gemini')return /^gemini-(?:2\.5|3(?:\.[0-9]+)?)-flash(?:-lite)?(?:-preview(?:-[0-9-]+)?)?$/.test(model)
    && model!=='gemini-2.5-flash';
  if(provider==='openrouter')return /^[a-z0-9._-]+\/[a-z0-9._-]+:free$/.test(model);
  if(provider==='cloudflare')return /^@cf\/[a-z0-9._-]+\/[a-z0-9._-]+$/.test(model);
  return /^[a-z0-9._-]+\/[a-z0-9._-]+$/.test(model);
}
function limits(value) {
  if(!fields(value,dimensions)||!dimensions.every(key=>value[key]===null||
    Number.isSafeInteger(value[key])&&value[key]>0&&value[key]<unmetered))return null;
  return Object.fromEntries(dimensions.map(key=>[key,value[key]??unmetered]));
}
function modelKey(provider,model) { return provider+':'+model; }
function metered(model) {
  const required = model.provider==='groq'?['rpm','rpd','tpm','tpd']:
    model.provider==='gemini'?['rpm','rpd','tpm']:[];
  return required.every(key=>Number.isSafeInteger(model.limits[key]));
}
function normalizeConfig(value) {
  if(!fields(value,['models','routes','turnsPerDay','advancedPerDay'])||!Array.isArray(value.models)||value.models.length>60||
    !Number.isSafeInteger(value.turnsPerDay)||value.turnsPerDay<1||value.turnsPerDay>100||
    !Number.isSafeInteger(value.advancedPerDay)||value.advancedPerDay<0||value.advancedPerDay>value.turnsPerDay||
    !fields(value.routes,categories))return null;
  const byKey = new Map();
  for(const model of value.models){
    if(!fields(model,['provider','model','vision','advanced','enabled','verified','archived','limits'],['neuronRates'])||
      !modelIdAllowed(model.provider,model.model)||!limits(model.limits)||
      !['vision','advanced','enabled','verified','archived'].every(key=>typeof model[key]==='boolean')||
      (model.enabled&&(!model.verified||model.archived||!metered(model)))||
      (Object.hasOwn(model,'neuronRates')&&(model.provider!=='cloudflare'||!validNeuronRates(model.neuronRates)))||
      (model.enabled&&model.provider==='cloudflare'&&!neuronRates(model)))return null;
    const key=modelKey(model.provider,model.model);
    if(byKey.has(key))return null;
    byKey.set(key,model);
  }
  for(const category of categories){
    const route=value.routes[category];
    if(!Array.isArray(route)||route.length>8||new Set(route).size!==route.length||
      route.some(key=>!byKey.has(key)||byKey.get(key).archived||category==='diagram'&&!byKey.get(key).vision||
        category==='reasoning'&&!byKey.get(key).advanced))return null;
  }
  return value;
}
function readPolicies(env) {
  let input;
  try{input=JSON.parse(env.JANUDA_FREE_ACCOUNTS||'{}');}catch{return {};}
  if(!plain(input))return {};
  return Object.fromEntries(Object.entries(input).filter(([name,p])=>
    Object.hasOwn(providers,name)&&env[providers[name].key]&&
    fields(p,['verifiedFree','limits','reset'],['geminiEligible'])&&p.verifiedFree===true&&limits(p.limits)&&
    ['utc','pacific','rolling'].includes(p.reset)&&
    (name!=='gemini'||p.reset==='pacific'&&p.geminiEligible===true)&&
    (name!=='cloudflare'||p.reset==='utc'&&/^[0-9a-f]{32}$/i.test(env.CLOUDFLARE_ACCOUNT_ID||'')&&
      Number.isSafeInteger(p.limits.neurons)&&p.limits.neurons<=10000)&&
    (name!=='openrouter'||Number.isSafeInteger(p.limits.rpm)&&p.limits.rpm<=20&&
      Number.isSafeInteger(p.limits.rpd)&&p.limits.rpd<=50)
  ));
}
function dayStart(reset, now = Date.now()) {
  if(reset==='rolling')return new Date(now-86400000).toISOString();
  const zone=reset==='pacific'?'America/Los_Angeles':'UTC';
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'numeric',day:'numeric'})
    .formatToParts(now).map(part=>[part.type,part.value]));
  const utc = Date.UTC(+parts.year,+parts.month-1,+parts.day);
  if(zone==='UTC')return new Date(utc).toISOString();
  const midnight = new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',hourCycle:'h23'});
  return new Date(utc+(midnight.format(utc+7*3600000)==='00'?7:8)*3600000).toISOString();
}
function validRef(ref) {
  if(!plain(ref)||typeof ref.moduleKey!=='string'||!id.test(ref.moduleKey)||
    typeof ref.questionId!=='string'||!id.test(ref.questionId))return false;
  if(ref.kind==='bundled')return fields(ref,['kind','moduleKey','questionId']);
  return ref.kind==='published'&&fields(ref,['kind','moduleKey','questionId','placementId','bucket','entryId','versionId'])&&
    ['placementId','entryId','versionId','bucket'].every(key=>typeof ref[key]==='string')&&
    id.test(ref.placementId)&&id.test(ref.entryId)&&uuid.test(ref.versionId)&&buckets.includes(ref.bucket);
}
function validTurn(body) {
  return fields(body,['requestId','intent','message'],['question','history','exam'])&&
    typeof body.requestId==='string'&&uuid.test(body.requestId)&&intents.includes(body.intent)&&
    typeof body.message==='string'&&body.message.trim().length>0&&body.message.length<=2000&&
    (!Object.hasOwn(body,'exam')||typeof body.exam==='boolean')&&
    (!Object.hasOwn(body,'question')||validRef(body.question))&&
    (!Object.hasOwn(body,'history')||Array.isArray(body.history)&&body.history.length<=4&&body.history.every(turn=>
      fields(turn,['role','text'])&&['user','assistant'].includes(turn.role)&&typeof turn.text==='string'&&turn.text.length<=800));
}
function chooseCategory(context,override,intent,message) {
  if(intent==='diagram'||(override||context?.category)==='diagram')return 'diagram';
  if(intent==='hint')return 'standard';
  if(categories.includes(override))return override;
  if(context?.category&&context.category!=='standard')return context.category;
  if(['steps','verify'].includes(intent)||/\b(prove|derive|integrat(?:e|ion)|differential equation)\b/i.test(message))return 'reasoning';
  return 'standard';
}
function routes(settings,category,policies) {
  const order=settings.routes[category];
  return order.map(key=>settings.models.find(model=>modelKey(model.provider,model.model)===key)).filter(model=>
    model?.enabled&&model.verified&&!model.archived&&modelIdAllowed(model.provider,model.model)&&Object.hasOwn(policies,model.provider)&&
    (model.provider!=='cloudflare'||neuronRates(model))&&(category!=='diagram'||model.vision));
}
const cloudflareRates = {
  '@cf/zai-org/glm-4.7-flash':[5500,36400],
  '@cf/google/gemma-4-26b-a4b-it':[9091,27273]
};
function validNeuronRates(value) {
  return Array.isArray(value)&&value.length===2&&value.every(rate=>Number.isSafeInteger(rate)&&rate>0&&rate<=10000000);
}
function neuronRates(model) {
  return cloudflareRates[model.model]||model.neuronRates;
}
function neurons(model,input,output) {
  if(model.provider!=='cloudflare')return 0;
  const [a,b]=neuronRates(model);
  return Math.ceil((a*input+b*output)/1000000);
}
module.exports={schema,providers,categories,intents,buckets,dimensions,id,uuid,digest,plain,fields,limits,
  validRef,validTurn,modelKey,modelIdAllowed,normalizeConfig,readPolicies,dayStart,chooseCategory,routes,neurons};
