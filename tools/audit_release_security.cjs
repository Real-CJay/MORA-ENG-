// Read-only checks. Never print matched credential values or read env/bank files.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawnSync}=require('node:child_process');
const runtimePath=p=>/^(?:js\/[^/\r\n]+\.js|api\/[^/\r\n]+\.js|(?:index\.html|auth\.js|quiz_app\.js|pwa\.js|service-worker\.js|vercel\.json))$/.test(p)&&p!=='js/math_catalogue.js';
function secretCodes(text){
 const codes=new Set();
 if(/-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/.test(text))codes.add('PRIVATE_KEY');
 if(/\b(?:sb_secret_|sbp_)[A-Za-z0-9_-]{20,}/.test(text))codes.add('SECRET_TOKEN');
 if(/\bAKIA[0-9A-Z]{16}\b/.test(text))codes.add('AWS_ACCESS_KEY');
 if(/\b(?:SUPABASE_SERVICE_ROLE_KEY|R2_SECRET_ACCESS_KEY|AWS_SECRET_ACCESS_KEY|VERCEL_TOKEN)\s*[:=]\s*['"][^'"\r\n]{12,}['"]/.test(text))codes.add('LITERAL_SERVER_SECRET');
 for(const match of text.matchAll(/\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g)){
  try{const claims=JSON.parse(Buffer.from(match[0].split('.')[1],'base64url').toString('utf8'));
   if(['service_role','supabase_admin','supabase_auth_admin'].includes(claims.role))codes.add('PRIVILEGED_JWT');
  }catch{ /* Invalid token-shaped source is not a credential assertion. */ }
 }
 return [...codes].sort();
}
function exclusionCheck(root){
 const blocked=['.env','.env.production','nested/.env.local','.local-reports/keys.sql','.local-reports/review.html',
  '.vercel/.env.production.local','scratch/helper.js','tests/fixture.js','supabase/functions/content-upload/index.js',
  'docs/admin.md','tools/helper.py','private.pem','signing.key','signing.p12','history.sqlite','auth-state-test.json',
  'test-results/session.json','cropTab.js','test_rpc.js','fix_inject.js','apply_fixes.js'];
 const allowed=['index.html','auth.js','quiz_app.js','js/math_worker.js','js/math_protocol.js','vendor/katex/katex.min.js',
  'api/guest-analytics.js','subject_data/math.js','IMAGES/synthetic.png','short_notes/math.html'];
 const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'mora-release-security-'));
 try{
  fs.writeFileSync(path.join(temporary,'.gitignore'),fs.readFileSync(path.join(root,'.vercelignore')));
  const init=spawnSync('git',['init','--quiet',temporary],{encoding:'utf8'});if(init.status!==0)throw Error('IGNORE_CHECK_UNAVAILABLE');
  const result=spawnSync('git',['-c','core.excludesFile=','-C',temporary,'check-ignore','--no-index','--stdin'],{input:[...blocked,...allowed].join('\n')+'\n',encoding:'utf8'});
  if(![0,1].includes(result.status))throw Error('IGNORE_CHECK_UNAVAILABLE');
  const ignored=new Set(result.stdout.trim().split(/\r?\n/));
  return {blocked:blocked.length,allowed:allowed.length,failures:blocked.filter(x=>!ignored.has(x)).length+allowed.filter(x=>ignored.has(x)).length};
 }finally{
  const base=path.resolve(os.tmpdir())+path.sep,target=path.resolve(temporary);
  if(!target.startsWith(base)||!path.basename(target).startsWith('mora-release-security-'))throw Error('TEMP_PATH_INVALID');
  fs.rmSync(target,{recursive:true,force:true});
 }
}
function historyCheck(root){
 const history=spawnSync('git',['-C',root,'rev-list','--objects','--all','--','index.html','auth.js','quiz_app.js','pwa.js','service-worker.js','vercel.json','js/','api/'],{encoding:'utf8',maxBuffer:16777216});
 if(history.status!==0)throw Error('HISTORY_LIST_UNAVAILABLE');
 const blobs=new Map();for(const row of history.stdout.split('\n')){const at=row.indexOf(' ');if(at>0&&runtimePath(row.slice(at+1)))blobs.set(row.slice(0,at),row.slice(at+1));}
 const findings=[],entries=[...blobs];
 for(let start=0;start<entries.length;start+=20){
  const batch=entries.slice(start,start+20),result=spawnSync('git',['-C',root,'cat-file','--batch'],{input:batch.map(([id])=>id).join('\n')+'\n',maxBuffer:67108864});
  if(result.status!==0)throw Error('HISTORY_READ_UNAVAILABLE');let offset=0;
  for(const [id,file] of batch){
   const end=result.stdout.indexOf(10,offset);if(end<0)throw Error('HISTORY_READ_UNAVAILABLE');
   const header=result.stdout.subarray(offset,end).toString('ascii').split(' '),size=Number(header[2]);
   if(header[0]!==id||header[1]!=='blob'||!Number.isSafeInteger(size)||size>8388608)throw Error('HISTORY_BLOB_INVALID');
   offset=end+1;const source=result.stdout.subarray(offset,offset+size).toString('utf8');offset+=size+1;
   for(const code of secretCodes(source))findings.push({blob:id,file,code});
  }
 }
 return {scannedBlobs:entries.length,findings};
}
function audit(root,{history=false}={}){
 const listed=spawnSync('git',['-C',root,'ls-files','-z'],{encoding:'utf8'});if(listed.status!==0)throw Error('SOURCE_LIST_UNAVAILABLE');
 // Academic banks, short notes, exports and ignored/local files are excluded.
 const paths=listed.stdout.split('\0').filter(runtimePath);
 const findings=[];for(const file of paths){
  const target=path.join(root,file);if(fs.lstatSync(target).isSymbolicLink()){findings.push({file,code:'RUNTIME_SYMLINK'});continue;}
  for(const code of secretCodes(fs.readFileSync(target,'utf8')))findings.push({file,code});
 }
 const exclusions=exclusionCheck(root);
 const past=history?historyCheck(root):null;
 return {status:findings.length||exclusions.failures||past?.findings.length?'FAIL':'PASS',scannedFiles:paths.length,findings,exclusions,history:past,
  scope:'selected tracked runtime code and optional runtime history; fixed synthetic gitignore probes; no env files, academic banks, other historical files or hosted resources'};
}
module.exports={secretCodes,exclusionCheck,historyCheck,audit};
if(require.main===module){try{const report=audit(path.resolve(__dirname,'..'),{history:process.argv.includes('--runtime-history')});console.log(JSON.stringify(report));process.exitCode=report.status==='PASS'?0:1;}
 catch{console.log(JSON.stringify({status:'FAIL',error:'SECURITY_AUDIT_UNAVAILABLE'}));process.exitCode=1;}}
