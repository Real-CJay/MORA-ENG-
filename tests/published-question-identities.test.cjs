// Synthetic database only. Exercises the publication boundary without opening
// the V2 public capability gate or touching real question content.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const {fixture}=require('./content-upload-fixture.cjs');
const migration=fs.readFileSync(path.join(__dirname,
  '../supabase/migrations/20260926132426_published_question_identity_registry.sql'),'utf8');
const A='a'.repeat(64), B='b'.repeat(64), C='c'.repeat(64);

async function draft(f, moduleKey, identities, eligible=false) {
  const id=randomUUID(),hash=C;
  await f.db.query(`insert into mora_private.content_drafts
    (id,owner_id,operation_id,module_key,state,manifest_hash,diagnostics)
    values($1,$2,$3,$4,'validated',$5,$6::jsonb)`,
    [id,f.admin,randomUUID(),moduleKey,hash,JSON.stringify({
      validationVersion:2,publicationEligible:eligible,identities
    })]);
  return id;
}
async function version(f,id,moduleKey='synthetic') {
  return f.db.query(`insert into mora_private.content_published_versions
    (draft_id,module_key,manifest_hash,first_published_by)
    values($1,$2,$3,$4)`,[id,moduleKey,C,f.admin]);
}
const identity=(id,scoredHash)=>({id,scoredHash});
async function count(f,table,id) {
  return Number((await f.db.query(`select count(*)::integer n from mora_private.${table} where id=$1`,[id])).rows[0].n);
}

test('migration preserves old private rows, classifies only safe ones, and backfills published IDs',async()=>{
  const f=await fixture({identityMigration:false});
  try {
    const privateId='private_one', usedId='used_one', publicId='already_public';
    await draft(f,'synthetic',[identity(privateId,A),identity(usedId,A)]);
    const published=await draft(f,'other',[identity(publicId,B)],true);
    for(const id of [privateId,usedId])await f.db.query(
      'insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',
      [id,'synthetic',A]);
    await f.db.query('insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',
      [publicId,'other',B]);
    await f.db.query('insert into public.answer_history(question_id) values($1)',[usedId]);
    await version(f,published,'other');
    await f.db.exec(migration);
    assert.equal(await count(f,'content_legacy_private_question_ids',privateId),1);
    assert.equal(await count(f,'content_legacy_private_question_ids',usedId),0);
    assert.equal(await count(f,'content_legacy_private_question_ids',publicId),0);
    assert.equal(await count(f,'content_published_question_ids',publicId),1);
    assert.equal((await f.db.query('select scored_hash from public.curriculum_question_ids where id=$1',[privateId])).rows[0].scored_hash,A);
  } finally {await f.db.close();}
});

test('publication claims corrected private ID once; retries and conflicting scored content fail atomically',async()=>{
  const f=await fixture({identityMigration:false});
  try {
    await draft(f,'synthetic',[identity('private_revision',A)]);
    await f.db.query('insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',
      ['private_revision','synthetic',A]);
    await f.db.exec(migration);
    const first=await draft(f,'synthetic',[identity('private_revision',B)],true);
    await version(f,first);
    assert.equal(await count(f,'content_published_question_ids','private_revision'),1);
    assert.equal((await f.db.query('select scored_hash from mora_private.content_published_question_ids where id=$1',
      ['private_revision'])).rows[0].scored_hash,B);
    assert.equal((await f.db.query('select scored_hash from public.curriculum_question_ids where id=$1',
      ['private_revision'])).rows[0].scored_hash,A);
    await assert.rejects(version(f,first),/duplicate key value/);
    const changed=await draft(f,'synthetic',[identity('private_revision',C)],true);
    await assert.rejects(version(f,changed),/UPLOAD_QUESTION_ID_CONFLICT/);
    const used=await draft(f,'synthetic',[identity('not_private',B)],true);
    await f.db.query('insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',
      ['not_private','synthetic',A]);
    await assert.rejects(version(f,used),/UPLOAD_QUESTION_ID_CONFLICT/);
  } finally {await f.db.close();}
});

test('published IDs reject later answer changes, cross-module reuse, and partial multi-ID claims',async()=>{
  const f=await fixture();
  try {
    const first=await draft(f,'synthetic',[identity('stable_id',A)],true);
    await version(f,first);
    const same=await draft(f,'synthetic',[identity('stable_id',A)],true);
    await version(f,same);
    const changed=await draft(f,'synthetic',[identity('stable_id',B)],true);
    await assert.rejects(version(f,changed),/UPLOAD_QUESTION_ID_CONFLICT/);
    const other=await draft(f,'other',[identity('stable_id',A)],true);
    await assert.rejects(version(f,other,'other'),/UPLOAD_QUESTION_ID_CONFLICT/);
    const partial=await draft(f,'synthetic',[identity('a_new_id',C),identity('stable_id',B)],true);
    await assert.rejects(version(f,partial),/UPLOAD_QUESTION_ID_CONFLICT/);
    assert.equal(await count(f,'content_published_question_ids','a_new_id'),0);
    assert.equal((await f.db.query('select count(*)::integer n from mora_private.content_published_versions')).rows[0].n,2);
  } finally {await f.db.close();}
});

test('registry tables and trigger function are not callable by clients',async()=>{
  const f=await fixture();
  try {
    for(const role of ['anon','authenticated']) {
      await f.db.exec(`set role ${role}`);
      try {
        await assert.rejects(f.db.query('select * from mora_private.content_published_question_ids'),/permission denied/);
        await assert.rejects(f.db.query('select * from mora_private.content_legacy_private_question_ids'),/permission denied/);
        await assert.rejects(f.db.query('select mora_private.claim_published_question_ids()'),/permission denied/);
      } finally {await f.db.exec('reset role');}
    }
  } finally {await f.db.close();}
});

test('backfill refuses published identity mismatches without leaving partial tables',async()=>{
  const f=await fixture({identityMigration:false});
  try {
    const published=await draft(f,'synthetic',[identity('old_public',B)],true);
    await f.db.query('insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',
      ['old_public','synthetic',A]);
    await version(f,published);
    await assert.rejects(f.db.exec(migration),/PUBLISHED_ID_BACKFILL_CONFLICT/);
    await f.db.exec('rollback');
    assert.equal((await f.db.query("select to_regclass('mora_private.content_published_question_ids') as relation")).rows[0].relation,null);
  } finally {await f.db.close();}
});

test('backfill refuses published versions with missing identity diagnostics',async()=>{
  const f=await fixture({identityMigration:false});
  try {
    const published=await draft(f,'synthetic',[],true);
    await version(f,published);
    await assert.rejects(f.db.exec(migration),/PUBLISHED_ID_BACKFILL_INVALID/);
  } finally {await f.db.close();}
});
