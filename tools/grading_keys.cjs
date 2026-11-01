// Called by build_grading_registry.py; stdout is private machine-readable data.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
async function build(groups){
 const c={structuredClone,TextEncoder,crypto:require('node:crypto').webcrypto};vm.createContext(c);
 for(const file of ['js/question_runtime.js','js/app_smart.js','js/grading_contract.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);
 const output=[];
 for(const group of groups){
  if(!/^[A-Za-z0-9_-]{1,120}$/.test(group.moduleKey)||group.moduleKey.startsWith('__sample_'))throw Error('GRADING_INVALID_MODULE');
  await c.MoraSmart.prepare(group.questions);
  const keys=group.questions.map(q=>{
   if(!/^[A-Za-z0-9_-]{1,120}$/.test(q.id)||q.id.startsWith('__dev_synthetic_'))throw Error('GRADING_SAMPLE_OR_INVALID_ID');
   return {versionId:group.versionId||c.MoraSmart.version(q),question:c.MoraGradingContract.project(q)};
  });
  output.push({moduleKey:group.moduleKey,keys});
 }
 return output;
}
module.exports={build};
if(require.main===module){let input='';process.stdin.setEncoding('utf8');process.stdin.on('data',s=>input+=s);
 process.stdin.on('end',async()=>{try{process.stdout.write(JSON.stringify(await build(JSON.parse(input))));}
 catch{process.stderr.write('GRADING_REGISTRY_BUILD_FAILED\n');process.exitCode=1;}});}
