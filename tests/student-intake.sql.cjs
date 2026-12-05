// Run against disposable Postgres through PGlite, never a linked Supabase project.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PGlite } = require(process.env.MORA_PGLITE_MODULE || '@electric-sql/pglite');

const student = '10000000-0000-4000-8000-000000000001';
const existing = '10000000-0000-4000-8000-000000000002';
const admin = '10000000-0000-4000-8000-000000000003';
const anonymous = '10000000-0000-4000-8000-000000000004';
const migration = '20261204172539_student_intakes.sql';

(async () => {
  const db = new PGlite();
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create schema auth;
      create schema mora_private;
      grant usage on schema auth, mora_private to authenticated;
      create table auth.users (id uuid primary key, raw_user_meta_data jsonb, is_anonymous boolean not null default false);
      create function auth.uid() returns uuid language sql stable as
        $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
      create function mora_private.require_admin_session() returns void language plpgsql as $$
      begin
        if auth.uid() is distinct from '${admin}'::uuid then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
      end $$;
      insert into auth.users values ('${existing}', '{}', false), ('${admin}', '{}', false);
    `);
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations',migration),'utf8'));
    await db.exec(`insert into auth.users values ('${student}', '{"intake_batch":24}', false),
      ('${anonymous}', '{"intake_batch":24}', true);`);
    assert.deepEqual((await db.query('select batch, department from public.student_intakes')).rows,[{batch:24,department:null}]);
    const actAs = async id => {
      await db.exec('reset role');
      await db.query("select set_config('request.jwt.claim.sub', $1, false)",[id]);
      await db.exec('set role authenticated');
    };
    const choose = async (...args) => (await db.query(
      args.length===1 ? 'select public.set_student_intake($1) as batch' : 'select public.set_student_intake($1,$2) as batch',args
    )).rows[0].batch;
    await actAs(student);
    assert.equal(await choose(21),24);
    await assert.rejects(choose(22,existing),/ADMIN_REQUIRED/);
    await assert.rejects(db.exec('update public.student_intakes set batch=21'),/permission denied/);
    await actAs(existing);
    assert.deepEqual((await db.query('select batch from public.student_intakes')).rows,[]);
    await assert.rejects(choose(20),/INVALID_BATCH/);
    assert.equal(await choose(23),23);
    await actAs(anonymous);
    await assert.rejects(choose(23),/SIGN_IN_REQUIRED/);
    await actAs(admin);
    assert.equal(await choose(22,student),22);
    await actAs(student);
    assert.equal(await choose(24),22);
    assert.deepEqual((await db.query('select batch from public.student_intakes')).rows,[{batch:22}]);
    await db.exec('reset role; set role anon');
    await assert.rejects(choose(22),/permission denied/);
    console.log('Passed intake seed, private reads, write-once selection, invalid values and admin correction in disposable Postgres.');
  } finally { await db.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
