const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{randomUUID}=require('node:crypto'),{PGlite}=require('@electric-sql/pglite');
test('Smart history is owner-only, idempotent, validates receipts and leaves scoring untouched',async()=>{
 const db=new PGlite(),a=randomUUID(),b=randomUUID();try{
 await db.exec(`create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth to authenticated;`);
 const migration=fs.readdirSync(path.join(__dirname,'../supabase/migrations')).find(name=>name.endsWith('_smart_personal_progress.sql'));
 await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations',migration),'utf8'));
 await db.query('insert into auth.users values($1),($2)',[a,b]);await db.exec('set role authenticated');
 await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
 const op={userId:a,operationId:randomUUID(),occurredAt:new Date().toISOString(),type:'smart_attempt',payload:{moduleKey:'synthetic',answers:[{questionId:'q',versionId:'v1',correct:false}]}};
 const save=op=>db.query('select public.save_smart_progress_operation($1::jsonb) as result',[JSON.stringify(op)]);
 await save(op);await save(op);assert.equal((await db.query('select * from public.smart_attempt_history')).rows.length,1);
 await assert.rejects(save({...op,payload:{...op.payload,answers:[{...op.payload.answers[0],correct:true}]}}),/reused/);
 await assert.rejects(save({...op,operationId:randomUUID(),payload:{...op.payload,answers:[...op.payload.answers,...op.payload.answers]}}),/Duplicate/);
 await assert.rejects(save({...op,operationId:randomUUID(),payload:{...op.payload,answers:[{questionId:'q',versionId:'v1',correct:'false'}]}}),/Invalid/);
 await db.query("select set_config('request.jwt.claim.sub',$1,false)",[b]);assert.equal((await db.query('select * from public.smart_attempt_history')).rows.length,0);
 await assert.rejects(save(op),/owner mismatch/);await assert.rejects(db.query('delete from public.smart_attempt_history'),/permission denied/);
 await db.exec('set role anon');await assert.rejects(save(op),/permission denied/);
 await db.exec('set role authenticated');await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
 const vm=require('node:vm'),{IDBFactory}=require('fake-indexeddb'),{webcrypto}=require('node:crypto');
 const indexedDB=new IDBFactory(),c={indexedDB,navigator:{onLine:false},crypto:webcrypto,TextEncoder,structuredClone,setTimeout,clearTimeout,Event,localStorage:{getItem:()=>null}};
 c.window=c;vm.createContext(c);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/app_progress_outbox.js'),'utf8'),c);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/app_smart.js'),'utf8'),c);
 const box=c.MoraProgressOutbox,api=c.MoraSmart;
 box.configure(async operation=>(await save(operation)).rows[0].result,()=>a);
 const client={from:()=>{let moduleKey;return {select(){return this;},eq(k,v){if(k==='module_key')moduleKey=v;return this;},async limit(){return {data:(await db.query('select * from public.smart_attempt_history where user_id=$1 and module_key=$2',[a,moduleKey])).rows};}};}};
 api.configure({client,outbox:()=>box,userId:()=>a,generation:()=>1,guestId:()=> 'isolated'});await api.load('integration');
 for(let i=0;i<6;i++)await api.record('integration',[{questionId:'q',versionId:'v1',correct:i===5}],{operationId:randomUUID(),userId:a,occurredAt:new Date(Date.now()-10000+i*1000).toISOString()});
 assert.equal((await box.pending(a)).length,6);await api.load('integration');
 const choose=()=>api.select('integration',[{id:'unseen'},{id:'q'}],{},1,()=> 'v1',()=>.5)[0].id;
 assert.equal(choose(),'q');c.navigator.onLine=true;await box.flush();assert.equal((await box.pending(a)).length,0);
 await api.load('integration');assert.equal(choose(),'q');
 const saved=(await db.query('select * from public.smart_attempt_history where module_key=$1',['integration'])).rows;
 const events=saved.map(row=>({operationId:row.operation_id,type:'smart_attempt',occurredAt:row.occurred_at,payload:{moduleKey:row.module_key,answers:row.answers}}));
 const summary=api.aggregate(events,'integration').get(JSON.stringify(['v1','q']));assert.equal(summary.difficulty,7);assert.equal(summary.wrong,5);assert.equal(summary.correct,1);

 }finally{await db.close();}
});
