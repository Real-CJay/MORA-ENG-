-- Permanent admin deletion for curriculum_papers and curriculum_units.
-- Service-role only (invoked by the Admin+MFA-verified content-upload Edge Function
-- after deleting R2 objects). Protects saved student V2 history unless force=true.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

create or replace function mora_private.content_entry_delete(
  p_actor uuid,
  p_phase text,
  p_entity text,
  p_id text,
  p_revision bigint,
  p_force boolean default false
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  current_revision bigint;
  next_revision bigint;
  target_placement_id text;
  draft_ids uuid[];
  draft_id_texts text[];
  candidate_qids text[];
  uploads_json jsonb := '[]'::jsonb;
  upload_count integer := 0;
  total_bytes bigint := 0;
  answer_count bigint := 0;
  session_count bigint := 0;
  has_source_versions boolean := false;
  force_delete boolean := coalesce(p_force, false);
begin
  if p_actor is null or not exists(
    select 1 from public.user_profiles where id = p_actor and is_admin = true
  ) then
    raise exception 'UPLOAD_ADMIN_REQUIRED';
  end if;

  if p_phase is null or p_phase not in ('prepare', 'finish')
     or p_entity is null or p_entity not in ('papers', 'units')
     or p_id is null or p_id !~ '^[a-z][a-z0-9_-]{0,63}$'
     or p_revision is null or p_revision < 1 then
    raise exception 'DELETE_INVALID_INPUT';
  end if;

  -- Lock curriculum revision first, then upload budget, then target row.
  select revision into current_revision
    from public.curriculum_revision where singleton for update;
  if p_revision is distinct from current_revision then
    raise exception 'CATALOG_CONFLICT' using errcode = '40001';
  end if;

  perform 1 from mora_private.content_upload_budget where id = true for update;

  if p_entity = 'papers' then
    select placement_id into target_placement_id
      from public.curriculum_papers where id = p_id for update;
  else
    select placement_id into target_placement_id
      from public.curriculum_units where id = p_id for update;
  end if;
  if target_placement_id is null then
    raise exception 'CATALOG_NOT_FOUND';
  end if;

  select coalesce(array_agg(s.draft_id order by s.draft_id), array[]::uuid[])
    into draft_ids
    from mora_private.content_draft_scopes s
   where (p_entity = 'papers' and s.paper_id = p_id)
      or (p_entity = 'units' and s.unit_id = p_id);

  select coalesce(array_agg(x::text), array[]::text[])
    into draft_id_texts
    from unnest(draft_ids) x;

  select count(*)::integer,
         coalesce(sum(bytes), 0)::bigint,
         coalesce(jsonb_agg(jsonb_build_object('draftId', draft_id, 'uploadId', id) order by draft_id, id), '[]'::jsonb)
    into upload_count, total_bytes, uploads_json
    from mora_private.content_uploads
   where draft_id = any(draft_ids);

  if array_length(draft_id_texts, 1) > 0 then
    if to_regclass('public.v2_answer_history') is not null then
      execute 'select count(*) from public.v2_answer_history where content_version_id = any($1)'
        into answer_count using draft_id_texts;
    end if;
    if to_regclass('public.v2_quiz_sessions') is not null then
      select exists(
        select 1 from information_schema.columns
         where table_schema = 'public' and table_name = 'v2_quiz_sessions' and column_name = 'source_versions'
      ) into has_source_versions;
      if has_source_versions then
        execute $q$
          select count(*) from public.v2_quiz_sessions s
           where s.content_version_id = any($1)
              or (s.source_versions is not null and exists(
                    select 1 from jsonb_array_elements(s.source_versions) item
                     where item->>'versionId' = any($1)
                        or (item->>'placementId' = $2 and item->>'entryId' = $3)
                 ))
        $q$ into session_count using draft_id_texts, target_placement_id, p_id;
      else
        execute 'select count(*) from public.v2_quiz_sessions where content_version_id = any($1)'
          into session_count using draft_id_texts;
      end if;
    end if;
  end if;

  if p_phase = 'prepare' then
    if (answer_count > 0 or session_count > 0) and not force_delete then
      return jsonb_build_object(
        'blocked', true,
        'reason', 'ENTRY_HAS_HISTORY',
        'entity', p_entity,
        'id', p_id,
        'revision', current_revision,
        'draftCount', coalesce(array_length(draft_ids, 1), 0),
        'uploadCount', upload_count,
        'answerCount', answer_count,
        'sessionCount', session_count
      );
    end if;
    return jsonb_build_object(
      'blocked', false,
      'entity', p_entity,
      'id', p_id,
      'revision', current_revision,
      'draftCount', coalesce(array_length(draft_ids, 1), 0),
      'uploadCount', upload_count,
      'answerCount', answer_count,
      'sessionCount', session_count,
      'uploads', uploads_json
    );
  end if;

  -- Phase 2: finish (atomic Postgres cleanup after R2 objects are deleted).
  if (answer_count > 0 or session_count > 0) and not force_delete then
    raise exception 'ENTRY_HAS_HISTORY';
  end if;

  if array_length(draft_ids, 1) > 0 then
    select coalesce(array_agg(distinct qid), array[]::text[])
      into candidate_qids
      from (
        select p.id as qid
          from mora_private.content_published_question_ids p
         where p.first_published_draft = any(draft_ids)
        union
        select item.value->>'id' as qid
          from mora_private.content_drafts d
          cross join lateral jsonb_array_elements(coalesce(d.diagnostics->'identities', '[]'::jsonb)) item
         where d.id = any(draft_ids)
           and item.value->>'id' is not null
      ) q;
  else
    candidate_qids := array[]::text[];
  end if;

  -- 1. Remove publication pointers and receipts
  delete from mora_private.content_entry_publication
   where (placement_id = target_placement_id and entry_id = p_id)
      or active_draft_id = any(draft_ids);

  delete from mora_private.content_module_publication
   where active_draft_id = any(draft_ids);

  delete from mora_private.content_publication_receipts
   where draft_id = any(draft_ids) or previous_draft_id = any(draft_ids);

  -- 2. Remove published question IDs & immutable versions tied to these drafts
  if to_regclass('mora_private.content_published_question_ids') is not null then
    delete from mora_private.content_published_question_ids
     where first_published_draft = any(draft_ids);
  end if;

  delete from mora_private.content_published_versions
   where draft_id = any(draft_ids);

  -- 3. Remove uploads, scopes, tombstones, and drafts
  delete from mora_private.content_uploads
   where draft_id = any(draft_ids);

  delete from mora_private.content_draft_scopes
   where draft_id = any(draft_ids);

  if to_regclass('mora_private.content_draft_removals') is not null then
    delete from mora_private.content_draft_removals
     where draft_id = any(draft_ids);
  end if;

  delete from mora_private.content_drafts
   where id = any(draft_ids);

  -- 4. Release question IDs from legacy/validation tables only if unused elsewhere
  if array_length(candidate_qids, 1) > 0 then
    if to_regclass('mora_private.content_legacy_private_question_ids') is not null then
      delete from mora_private.content_legacy_private_question_ids l
       where l.id = any(candidate_qids)
         and not exists(select 1 from public.answer_history h where h.question_id = l.id)
         and not exists(select 1 from public.question_performance qp where qp.question_id = l.id);
    end if;
    if to_regclass('public.curriculum_question_ids') is not null then
      delete from public.curriculum_question_ids q
       where q.id = any(candidate_qids)
         and not exists(select 1 from mora_private.content_published_question_ids p where p.id = q.id)
         and not exists(select 1 from public.answer_history h where h.question_id = q.id)
         and not exists(select 1 from public.question_performance qp where qp.question_id = q.id);
    end if;
  end if;

  -- 5. Remove grading keys and (only when force=true) saved V2 student attempts
  if array_length(draft_id_texts, 1) > 0 then
    if to_regclass('mora_private.grading_questions') is not null then
      execute 'delete from mora_private.grading_questions where version_id = any($1)'
        using draft_id_texts;
    end if;
    if force_delete then
      if to_regclass('mora_private.v2_answer_attempt_links') is not null then
        execute 'delete from mora_private.v2_answer_attempt_links where content_version_id = any($1)'
          using draft_id_texts;
      end if;
      if to_regclass('public.v2_answer_history') is not null then
        execute 'delete from public.v2_answer_history where content_version_id = any($1)'
          using draft_id_texts;
      end if;
      if to_regclass('public.v2_quiz_sessions') is not null then
        if has_source_versions then
          execute $q$
            delete from public.v2_quiz_sessions s
             where s.content_version_id = any($1)
                or (s.source_versions is not null and exists(
                      select 1 from jsonb_array_elements(s.source_versions) item
                       where item->>'versionId' = any($1)
                          or (item->>'placementId' = $2 and item->>'entryId' = $3)
                   ))
          $q$ using draft_id_texts, target_placement_id, p_id;
        else
          execute 'delete from public.v2_quiz_sessions where content_version_id = any($1)'
            using draft_id_texts;
        end if;
      end if;
    end if;
  end if;

  -- 6. Reclaim upload budget bytes, delete the curriculum slot, bump revision
  update mora_private.content_upload_budget
     set retained_bytes = greatest(0, retained_bytes - total_bytes)
   where id = true;

  if p_entity = 'papers' then
    delete from public.curriculum_papers where id = p_id;
  else
    delete from public.curriculum_units where id = p_id;
  end if;

  update public.curriculum_revision
     set revision = revision + 1
   where singleton
   returning revision into next_revision;

  return jsonb_build_object(
    'deleted', true,
    'entity', p_entity,
    'id', p_id,
    'revision', next_revision,
    'removedDrafts', coalesce(array_length(draft_ids, 1), 0),
    'removedUploads', upload_count,
    'removedAnswers', case when force_delete then answer_count else 0 end,
    'removedSessions', case when force_delete then session_count else 0 end
  );
end;
$$;

create or replace function public.content_entry_delete(
  p_actor uuid,
  p_phase text,
  p_entity text,
  p_id text,
  p_revision bigint,
  p_force boolean default false
)
returns jsonb language sql security invoker set search_path = '' as $$
  select mora_private.content_entry_delete(p_actor, p_phase, p_entity, p_id, p_revision, p_force);
$$;

revoke all on function mora_private.content_entry_delete(uuid, text, text, text, bigint, boolean),
  public.content_entry_delete(uuid, text, text, text, bigint, boolean)
  from public, anon, authenticated;
grant execute on function mora_private.content_entry_delete(uuid, text, text, text, bigint, boolean),
  public.content_entry_delete(uuid, text, text, text, bigint, boolean)
  to service_role;

notify pgrst, 'reload schema';
commit;
