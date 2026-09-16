const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');
test('guest statistics: aggregate contract, empty data, admin-only access and no raw access',async()=>{
 const db=new PGlite();try{
 await db.exec(`create role anon;create role authenticated;create schema auth;create schema mora_private;
 grant usage on schema auth,mora_private to anon,authenticated;
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 create table public.user_profiles(id uuid primary key,is_admin boolean);
 insert into public.user_profiles values('00000000-0000-0000-0000-000000000001',true);
 create table public.guest_quiz_sessions(guest_id text,user_id uuid,is_linked boolean,total int,score int,completed_at timestamptz);
 alter table public.guest_quiz_sessions enable row level security;`);
 const dir=path.join(__dirname,'../supabase/migrations'),file=fs.readdirSync(dir).find(f=>f.endsWith('_admin_guest_statistics.sql'));
 await db.exec(fs.readFileSync(path.join(dir,file),'utf8'));
 const stats=async()=>(await db.query('select public.admin_guest_stats() as s')).rows[0].s;
 for(const role of ['anon','authenticated']){
  await db.exec('set role '+role);await assert.rejects(stats(),/permission denied|ADMIN_REQUIRED/);
  await assert.rejects(db.query('select mora_private.admin_guest_stats()'),/permission denied|ADMIN_REQUIRED/);
  await db.exec('reset role');
 }
 await db.exec("set role authenticated;select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false)");
 assert.ok(Object.values(await stats()).every(n=>n===0));
 await assert.rejects(db.query('select * from public.guest_quiz_sessions'),/permission denied/);
 await db.exec(`reset role;insert into public.guest_quiz_sessions values
 ('g1',null,false,10,8,now()),('g1','00000000-0000-0000-0000-000000000001',true,5,4,now()-interval '10 days'),
 ('g2',null,false,7,3,now()-interval '40 days');set role authenticated;`);
 assert.deepEqual(await stats(),{total_guests:2,active_7d:1,active_30d:1,total_quizzes:3,total_questions:22,total_correct:15,converted:1});
 await db.exec("reset role;update public.user_profiles set is_admin=false;set role authenticated;");
 await assert.rejects(stats(),/ADMIN_REQUIRED/);
 }finally{await db.close();}
});
