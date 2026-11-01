-- Local preparation only. Apply with offline-grade and backend-owned keys in
-- one separately authorized activation. Existing history is never upgraded.
begin;
set local lock_timeout='3s';
set local statement_timeout='30s';
set local search_path='';

create table mora_private.grading_questions (
 module_key text not null check(module_key ~ '^[A-Za-z0-9_-]{1,120}$'),
 version_id text not null check(version_id ~ '^[A-Za-z0-9_-]{1,120}$'),
 question_id text not null check(question_id ~ '^[A-Za-z0-9_-]{1,120}$'),
 question jsonb not null,
 primary key(module_key,version_id,question_id)
);
alter table mora_private.grading_questions enable row level security;
revoke all on mora_private.grading_questions from public,anon,authenticated,service_role;

create table public.regraded_attempts (
 user_id uuid not null references auth.users(id) on delete cascade,
 operation_id uuid not null,
 session_id uuid not null,
 kind text not null check(kind in ('legacy','v2')),
 module_key text not null,
 app_mode text not null,
 automatic_correct integer not null,
 automatic_total integer not null,
 manual_total integer not null,
 manual_completed integer not null,
 self_reported_seconds integer not null check(self_reported_seconds between 0 and 86400),
 self_reported_completed_at timestamptz not null,
 received_at timestamptz not null default now(),
 primary key(user_id,operation_id),
 unique(user_id,session_id),
 foreign key(user_id,operation_id) references mora_private.progress_receipts(user_id,operation_id) on delete cascade,
 foreign key(user_id,session_id) references mora_private.progress_receipts(user_id,operation_id) on delete cascade,
 check(automatic_correct between 0 and automatic_total),
 check(manual_completed between 0 and manual_total),
 check(automatic_total+manual_total between 1 and 5000)
);
alter table public.regraded_attempts enable row level security;
revoke all on public.regraded_attempts from public,anon,authenticated,service_role;
grant select on public.regraded_attempts to authenticated;
create policy regraded_owner_read on public.regraded_attempts for select to authenticated
 using(user_id=(select auth.uid()));
create index regraded_owner_recent on public.regraded_attempts(user_id,received_at desc);

-- One bounded JSON result avoids the Data API's per-query row cap silently
-- dropping grading provenance in longer histories. Identity is always auth.uid.
create function mora_private.get_regraded_attempts(p_refs jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or jsonb_typeof(p_refs) is distinct from 'array'
  or jsonb_array_length(p_refs)>5000 or octet_length(p_refs::text)>1048576
  then raise exception 'GRADING_INVALID_INPUT'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('session_id',g.session_id,'kind',g.kind,
  'module_key',g.module_key,'automatic_correct',g.automatic_correct,'automatic_total',g.automatic_total,
  'manual_total',g.manual_total,'manual_completed',g.manual_completed,'received_at',g.received_at))
  from public.regraded_attempts g where g.user_id=auth.uid() and exists(
   select 1 from jsonb_array_elements(p_refs) r where r->>'kind'=g.kind and r->>'sessionId'=g.session_id::text)), '[]'::jsonb);
end $$;
create function public.get_regraded_attempts(p_refs jsonb) returns jsonb
 language sql security invoker set search_path='' as $$select mora_private.get_regraded_attempts(p_refs)$$;
revoke all on function mora_private.get_regraded_attempts(jsonb),public.get_regraded_attempts(jsonb) from public,anon,authenticated;
grant execute on function mora_private.get_regraded_attempts(jsonb),public.get_regraded_attempts(jsonb) to authenticated;

create function mora_private.register_grading_questions(p_module_key text,p_keys jsonb)
returns void language plpgsql security definer set search_path='' as $$
declare item jsonb; previous jsonb; total integer;
begin
 if coalesce(p_module_key,'') !~ '^[A-Za-z0-9_-]{1,120}$'
  or jsonb_typeof(p_keys) is distinct from 'array' or jsonb_array_length(p_keys) not between 1 and 5000
  or octet_length(p_keys::text)>4194304 then raise exception 'GRADING_INVALID_KEYS'; end if;
 select count(distinct (x->>'versionId',x->'question'->>'id')) into total from jsonb_array_elements(p_keys) x;
 if total<>jsonb_array_length(p_keys) then raise exception 'GRADING_INVALID_KEYS'; end if;
 for item in select value from jsonb_array_elements(p_keys) loop
  if coalesce(item->>'versionId','') !~ '^[A-Za-z0-9_-]{1,120}$'
   or coalesce(item->'question'->>'id','') !~ '^[A-Za-z0-9_-]{1,120}$'
   or jsonb_typeof(item->'question') is distinct from 'object'
   or coalesce(item->'question'->'answer'->>'mode','') not in ('single','multiple','numeric','text','matching','manual','self_mark')
   or octet_length((item->'question')::text)>32768 then raise exception 'GRADING_INVALID_KEYS'; end if;
  insert into mora_private.grading_questions(module_key,version_id,question_id,question)
   values(p_module_key,item->>'versionId',item->'question'->>'id',item->'question') on conflict do nothing;
  select question into previous from mora_private.grading_questions
   where module_key=p_module_key and version_id=item->>'versionId' and question_id=item->'question'->>'id';
  if previous is distinct from item->'question' then raise exception 'GRADING_KEY_IMMUTABLE'; end if;
 end loop;
end $$;

create function mora_private.resolve_grading_questions(p_module_key text,p_refs jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if jsonb_typeof(p_refs) is distinct from 'array' or jsonb_array_length(p_refs) not between 1 and 5000
  or octet_length(p_refs::text)>1048576 then raise exception 'GRADING_INVALID_INPUT'; end if;
 select jsonb_agg(jsonb_build_object('versionId',k.version_id,'question',k.question) order by r.position) into result
 from jsonb_array_elements(p_refs) with ordinality r(value,position)
 join mora_private.grading_questions k on k.module_key=p_module_key
  and k.version_id=r.value->>'versionId' and k.question_id=r.value->>'questionId'
 where k.version_id ~ '^bundled_[a-f0-9]{64}$' or exists(
  select 1 from mora_private.content_published_versions v
  where v.draft_id::text=k.version_id and v.module_key=k.module_key);
 if jsonb_array_length(result) is distinct from jsonb_array_length(p_refs) then raise exception 'GRADING_VERSION_UNAVAILABLE'; end if;
 return result;
end $$;

create function mora_private.save_regraded_attempt(p_actor uuid,p_operation jsonb,p_summary jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p jsonb:=p_operation->'payload'; receipt uuid; old jsonb; original jsonb; inserted uuid; total integer;
begin
 receipt:=(p_operation->>'operationId')::uuid;
 if p_actor is null or p_actor is distinct from (p_operation->>'userId')::uuid or receipt is null
  or p_operation->>'type' is distinct from 'regrade_attempt'
  or octet_length(p_operation::text)>4194304
  or jsonb_typeof(p->'answers') is distinct from 'array'
  or jsonb_array_length(p->'answers') not between 1 and 5000
  or (p->>'kind') not in ('legacy','v2') or (p->>'sessionId')::uuid is null
  or coalesce(p->>'moduleKey','') !~ '^[A-Za-z0-9_-]{1,120}$'
  or coalesce(p->>'mode','') not in ('pastpaper','target','fullpaper','practice','exam')
  or (p_operation->>'occurredAt')::timestamptz is null
  or not isfinite((p_operation->>'occurredAt')::timestamptz)
  or jsonb_typeof(p_summary) is distinct from 'object'
  or (select count(*) from jsonb_object_keys(p_summary))<>4 then raise exception 'GRADING_INVALID_INPUT'; end if;
 if exists(select 1 from jsonb_each(p_summary) x where x.key not in ('automaticCorrect','automaticTotal','manualTotal','manualCompleted')
  or jsonb_typeof(x.value)<>'number' or x.value::text !~ '^[0-9]+$') then raise exception 'GRADING_INVALID_INPUT'; end if;
 total:=(p_summary->>'automaticTotal')::integer+(p_summary->>'manualTotal')::integer;
 if total<>jsonb_array_length(p->'answers') then raise exception 'GRADING_INVALID_INPUT'; end if;
 select operation into original from mora_private.progress_receipts
  where user_id=p_actor and operation_id=(p->>'sessionId')::uuid;
 if original is null then raise exception 'GRADING_SESSION_PENDING'; end if;
 if (p->>'kind'='legacy' and (original->>'type' is distinct from 'session'
   or original->'payload'->>'subject' is distinct from p->>'moduleKey'))
  or (p->>'kind'='v2' and (original->>'type' is distinct from 'v2_session'
   or original->'payload'->>'moduleKey' is distinct from p->>'moduleKey'))
  or original->'payload'->>'appMode' is distinct from p->>'mode'
  then raise exception 'GRADING_SESSION_MISMATCH'; end if;
 insert into mora_private.progress_receipts(user_id,operation_id,operation) values(p_actor,receipt,p_operation)
  on conflict do nothing returning operation_id into inserted;
 if inserted is null then
  select operation into old from mora_private.progress_receipts where user_id=p_actor and operation_id=receipt;
  if old is distinct from p_operation then raise exception 'GRADING_RECEIPT_CONFLICT'; end if;
  if not exists(select 1 from public.regraded_attempts where user_id=p_actor and operation_id=receipt)
   then raise exception 'GRADING_RECEIPT_CONFLICT'; end if;
  return jsonb_build_object('operationId',receipt,'duplicate',true,'status','server_regraded');
 end if;
 insert into public.regraded_attempts(user_id,operation_id,session_id,kind,module_key,app_mode,
  automatic_correct,automatic_total,manual_total,manual_completed,self_reported_seconds,self_reported_completed_at)
 values(p_actor,receipt,(p->>'sessionId')::uuid,p->>'kind',p->>'moduleKey',p->>'mode',
  (p_summary->>'automaticCorrect')::integer,(p_summary->>'automaticTotal')::integer,
  (p_summary->>'manualTotal')::integer,(p_summary->>'manualCompleted')::integer,
  (p->>'timeTaken')::integer,(p_operation->>'occurredAt')::timestamptz);
 return jsonb_build_object('operationId',receipt,'duplicate',false,'status','server_regraded');
exception when unique_violation then raise exception 'GRADING_RECEIPT_CONFLICT';
end $$;

create function public.register_grading_questions(p_module_key text,p_keys jsonb) returns void
 language sql security invoker set search_path='' as $$select mora_private.register_grading_questions(p_module_key,p_keys)$$;
create function public.resolve_grading_questions(p_module_key text,p_refs jsonb) returns jsonb
 language sql security invoker set search_path='' as $$select mora_private.resolve_grading_questions(p_module_key,p_refs)$$;
create function public.save_regraded_attempt(p_actor uuid,p_operation jsonb,p_summary jsonb) returns jsonb
 language sql security invoker set search_path='' as $$select mora_private.save_regraded_attempt(p_actor,p_operation,p_summary)$$;
revoke all on function mora_private.register_grading_questions(text,jsonb),mora_private.resolve_grading_questions(text,jsonb),
 mora_private.save_regraded_attempt(uuid,jsonb,jsonb),public.register_grading_questions(text,jsonb),
 public.resolve_grading_questions(text,jsonb),public.save_regraded_attempt(uuid,jsonb,jsonb) from public,anon,authenticated;
grant usage on schema mora_private to service_role;
grant execute on function mora_private.register_grading_questions(text,jsonb),mora_private.resolve_grading_questions(text,jsonb),
 mora_private.save_regraded_attempt(uuid,jsonb,jsonb),public.register_grading_questions(text,jsonb),
 public.resolve_grading_questions(text,jsonb),public.save_regraded_attempt(uuid,jsonb,jsonb) to service_role;

alter table public.quiz_sessions add column progress_operation_id uuid;
create unique index quiz_sessions_progress_receipt on public.quiz_sessions(user_id,progress_operation_id);

-- Client-reported legacy scores and regraded personal practice are not trusted
-- competitive attempts. Preserve all rows, opt-outs, view shapes and RPCs, but
-- stop those rows contributing to the six existing competitive aggregates.
do $$
declare name text; definition text;
begin
 foreach name in array array['learning_leaderboard_all_time','learning_leaderboard_weekly','learning_leaderboard_monthly',
  'learning_pastpaper_leaderboard_all_time','learning_pastpaper_leaderboard_weekly','learning_pastpaper_leaderboard_monthly'] loop
  if to_regclass('mora_private.'||name) is null then continue; end if;
  definition:=pg_get_viewdef(('mora_private.'||name)::regclass,true);
  if position('public.quiz_sessions qs' in definition)=0 then raise exception 'GRADING_RANKING_DEFINITION_REVIEW_REQUIRED'; end if;
  definition:=replace(definition,'public.quiz_sessions qs','(SELECT * FROM public.quiz_sessions WHERE false) qs');
  execute format('create or replace view mora_private.%I as %s',name,definition);
 end loop;
end $$;

-- The updated legacy function below only adds a receipt-to-session link. It
-- remains explicitly client-reported and cannot write regraded_attempts.

create or replace function mora_private.save_progress_operation(operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  receipt_id uuid := (operation->>'operationId')::uuid;
  happened_at timestamptz := (operation->>'occurredAt')::timestamptz;
  p jsonb := operation->'payload';
  inserted_id uuid;
  previous jsonb;
  changed integer;
begin
  if owner_id is null or owner_id is distinct from (operation->>'userId')::uuid then
    raise exception 'Progress owner mismatch' using errcode = '42501';
  end if;
  if receipt_id is null or happened_at is null or happened_at > now() + interval '5 minutes'
     or octet_length(operation::text) > 65536
     or jsonb_typeof(p) is distinct from 'object'
     or coalesce(length(p->>'subject'), 0) not between 1 and 100 then
    raise exception 'Invalid progress operation' using errcode = '22023';
  end if;
  insert into mora_private.progress_receipts(user_id, operation_id, operation)
    values(owner_id, receipt_id, operation)
    on conflict do nothing returning operation_id into inserted_id;
  if inserted_id is null then
    select r.operation into previous from mora_private.progress_receipts r
      where r.user_id = owner_id and r.operation_id = receipt_id;
    if previous is distinct from operation then
      raise exception 'Receipt reused for different data' using errcode = '22023';
    end if;
    return jsonb_build_object('operationId', receipt_id, 'duplicate', true);
  end if;

  if operation->>'type' = 'answer' then
    if coalesce(length(p->>'questionId'), 0) not between 1 and 200
       or coalesce(p->>'selected', '') !~ '^[0-9]{1,2}$'
       or jsonb_typeof(p->'correct') is distinct from 'boolean'
       or (p->>'answerFormat' is distinct from 'canonical-v1' and not coalesce((p->>'imported')::boolean, false)) then
      raise exception 'Invalid answer operation' using errcode = '22023';
    end if;
    insert into public.answer_history(user_id, subject, question_id, selected, correct, answered_at, answer_format)
      values(owner_id, p->>'subject', p->>'questionId', (p->>'selected')::integer, (p->>'correct')::boolean, happened_at, p->>'answerFormat')
      on conflict(user_id, subject, question_id) do update set
        selected = excluded.selected, correct = excluded.correct,
        answered_at = excluded.answered_at, answer_format = excluded.answer_format
      where public.answer_history.answered_at < excluded.answered_at;
    get diagnostics changed = row_count;
    if changed > 0 or not coalesce((p->>'imported')::boolean, false) then
      insert into public.question_performance(user_id, subject, question_id, correct_count, incorrect_count)
        values(owner_id, p->>'subject', p->>'questionId',
          case when (p->>'correct')::boolean then 1 else 0 end,
          case when (p->>'correct')::boolean then 0 else 1 end)
        on conflict(user_id, question_id) do update set
          correct_count = public.question_performance.correct_count + excluded.correct_count,
          incorrect_count = public.question_performance.incorrect_count + excluded.incorrect_count;
    end if;
  elsif operation->>'type' = 'session' then
    if coalesce(p->>'score', '') !~ '^[0-9]+$' or coalesce(p->>'total', '') !~ '^[0-9]+$'
       or coalesce(p->>'timeTaken', '') !~ '^[0-9]+$' or coalesce(p->>'countdownLimit', '') !~ '^[0-9]+$'
       or (p->>'total')::integer not between 1 and 10000
       or (p->>'score')::integer not between 0 and (p->>'total')::integer
       or (p->>'timeTaken')::integer not between 0 and 86400
       or (p->>'countdownLimit')::integer not between 0 and 86400
       or coalesce(length(p->>'appMode'), 0) not between 1 and 50 then
      raise exception 'Invalid session operation' using errcode = '22023';
    end if;
    insert into public.quiz_sessions(progress_operation_id, user_id, subject, app_mode, score, total, time_taken, countdown_limit, completed_at)
      values(receipt_id, owner_id, p->>'subject', p->>'appMode', (p->>'score')::integer, (p->>'total')::integer,
        (p->>'timeTaken')::integer, (p->>'countdownLimit')::integer, happened_at);
  else
    raise exception 'Unknown operation type' using errcode = '22023';
  end if;
  return jsonb_build_object('operationId', receipt_id, 'duplicate', false);
end $$;

notify pgrst,'reload schema';
commit;
