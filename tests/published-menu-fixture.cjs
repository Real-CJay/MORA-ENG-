// Synthetic, in-memory published copies only. No real bank or hosted connection.
const {createHash}=require('node:crypto');
const schema=require('../js/content_schema.js');
const encode=value=>new TextEncoder().encode(JSON.stringify(value));
const hash=value=>createHash('sha256').update(value).digest('hex');
function fixture({multiUnits=false,splitMemberships=false,sourceCount=0,questionsPerSource=1,tutorCategory,hints}={}){
  const question=(n,unit,year)=>({id:`synthetic_Q${String(n).padStart(3,'0')}`,unit,year,
    source:{order:n,qno:String(n)},type:'mcq',body:[{type:'text',value:`Synthetic question ${n}`}],
    options:[{label:'a',body:[{type:'text',value:'First'}]},{label:'b',body:[{type:'text',value:'Second'}]}],
    answer:{mode:'single',value:'b'}});
  const q1=question(1,1,'2024'),q2=question(2,2,'2024'),q3=question(3,1,'2025');
  if(multiUnits)q1.unitKeys=[1,2];
  if(tutorCategory)q1.tutorCategory=tutorCategory;
  if(hints)q1.hints=hints;
  const unitQuestions=splitMemberships?[q1,{...q3,unitKeys:[1,2]}]:[q1];
  const paperQuestions=splitMemberships?[{...q1,unitKeys:[1,2]},q2]:[q1,q2];
  const authored={units:[{id:'unit_one',unit_key:1,label:'First unit',status:'published',sort_order:1},
    {id:'unit_two',unit_key:2,label:'Second unit',status:'published',sort_order:2},
    {id:'unit_empty',unit_key:3,label:'Empty unit',status:'published',sort_order:3}],
    papers:[{id:'paper_2024',paper_key:'2024',label:'2024'},{id:'paper_2025',paper_key:'2025',label:'2025'}]};
  const specs=[['pastUnit','unit_one',unitQuestions],['pastPaper','paper_2024',paperQuestions],
    ['pastPaper','paper_2025',[q3]],['targetNormal','unit_one',[question(4,1,'2024')]],
    ['targetHard','unit_two',[question(5,2,'2024')]]];
  if(sourceCount){
    specs.splice(0,specs.length,...Array.from({length:sourceCount},(_,i)=>[
      'pastPaper','paper_'+(2000+i),Array.from({length:questionsPerSource},(_,j)=>question(i*questionsPerSource+j+1,1,String(2000+i))) ]));
    authored.papers=specs.map(([,id,questions],i)=>({id,paper_key:questions[0].year,label:questions[0].year,sort_order:i}));
  }
  const rows=specs.map(([bucket,entryId,questions],index)=>{
    const scope={moduleKey:'synthetic',placementId:'place_one',bucket,entryId};
    const versionId=`00000000-0000-4000-8000-${String(index+1).padStart(12,'0')}`;
    const delivered=schema.deliveryPack({schemaVersion:2,subject:'synthetic',bucket,questions,stimuli:{},images:{}});
    const pack=delivered.pack;
    const packRaw=encode(pack),manifest={contentVersion:1,...scope,versionId,
      units:[{id:1,label:'First unit'},{id:2,label:'Second unit'}],papers:[{id:'2024',label:'2024'},{id:'2025',label:'2025'}],
      packs:[{packId:'pack_one',bucket,questionCount:questions.length,bytes:packRaw.length,sha256:hash(packRaw)}],assets:[],questionImages:{}};
    if(Object.keys(delivered.questionUnits).length)manifest.questionUnits=delivered.questionUnits;
    if(Object.keys(delivered.questionTutorCategories).length)manifest.questionTutorCategories=delivered.questionTutorCategories;
    if(Object.keys(delivered.questionHints).length)manifest.questionHints=delivered.questionHints;
    const manifestRaw=encode(manifest),head={visibility:'published',access:'free',versionId,revision:1,manifestHash:hash(manifestRaw)};
    return {scope,versionId,packRaw,manifestRaw,head};
  });
  const calls=[];
  async function transport(action,request){
    calls.push({action,request});
    if(request.placementId!=='place_one')throw Error('DELIVERY_NOT_FOUND');
    if(action==='list')return {placementId:'place_one',moduleKey:'synthetic',entries:rows.filter(r=>r.scope.bucket===request.bucket)
      .map(r=>({bucket:r.scope.bucket,entryId:r.scope.entryId,versionId:r.versionId,revision:1}))};
    const row=rows.find(r=>r.scope.entryId===request.entryId&&r.scope.bucket===request.bucket);
    if(!row||request.versionId&&request.versionId!==row.versionId)throw Error('DELIVERY_UNAUTHORIZED_VERSION');
    if(action==='head'||action==='version')return row.head;
    if(action==='manifest')return row.manifestRaw;
    if(action==='pack')return row.packRaw;
    throw Error('UNEXPECTED_ASSET_FETCH');
  }
  return {authored,rows,calls,transport};
}
module.exports={fixture};
