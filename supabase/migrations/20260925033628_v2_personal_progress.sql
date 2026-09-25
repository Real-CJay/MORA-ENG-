-- Stage 12.4.b: account-owned V2 responses and unverified personal summaries.
-- Depends on progress_receipts_and_rate_limits. Does not change legacy scores,
-- performance counters, leaderboard queries, or publication permissions.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

create table public.v2_answer_history (
  user_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null check (module_key ~ '^[A-Za-z0-9_-]{1,120}$'),
  content_version_id text not null check (content_version_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  question_id text not null check (question_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  answer_mode text not null check (answer_mode in ('single','multiple','numeric','text','matching','manual','self_mark')),
  response jsonb not null,
  self_assessment text check (self_assessment in ('correct','partial','incorrect')),
  answered_at timestamptz not null,
  primary key (user_id, module_key, content_version_id, question_id)
);
create index v2_answer_history_recent on public.v2_answer_history (user_id, answered_at desc);
alter table public.v2_answer_history enable row level security;
revoke all on public.v2_answer_history from public, anon, authenticated;
grant select on public.v2_answer_history to authenticated;
create policy v2_answers_owner_read on public.v2_answer_history for select to authenticated
  using (user_id = (select auth.uid()));

create table public.v2_quiz_sessions (
  operation_id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null check (module_key ~ '^[A-Za-z0-9_-]{1,120}$'),
  content_version_id text not null check (content_version_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  app_mode text not null,
  client_automatic_correct integer not null,
  client_automatic_total integer not null,
  manual_total integer not null,
  manual_completed integer not null,
  time_taken integer not null,
  completed_at timestamptz not null,
  check (client_automatic_correct between 0 and client_automatic_total),
  check (manual_completed between 0 and manual_total),
  check (client_automatic_total + manual_total between 1 and 10000),
  check (time_taken between 0 and 86400)
);
create index v2_quiz_sessions_owner_recent on public.v2_quiz_sessions (user_id, completed_at desc);
alter table public.v2_quiz_sessions enable row level security;
revoke all on public.v2_quiz_sessions from public, anon, authenticated;
grant select on public.v2_quiz_sessions to authenticated;
create policy v2_sessions_owner_read on public.v2_quiz_sessions for select to authenticated
  using (user_id = (select auth.uid()));

create function mora_private.save_v2_progress_operation(operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  receipt_id uuid;
  happened_at timestamptz;
  p jsonb := operation->'payload';
  r jsonb;
  value_type text;
  answer_mode text;
  inserted_id uuid;
  previous jsonb;
  field_count integer;
begin
  if owner_id is null or owner_id is distinct from (operation->>'userId')::uuid then
    raise exception 'Progress owner mismatch' using errcode = '42501';
  end if;
  receipt_id := (operation->>'operationId')::uuid;
  happened_at := (operation->>'occurredAt')::timestamptz;
  if receipt_id is null or happened_at is null or happened_at > now() + interval '5 minutes'
     or octet_length(operation::text) > 32768
     or jsonb_typeof(p) is distinct from 'object'
     or coalesce(p->>'moduleKey','') !~ '^[A-Za-z0-9_-]{1,120}$'
     or coalesce(p->>'contentVersionId','') !~ '^[A-Za-z0-9_-]{1,120}$' then
    raise exception 'Invalid V2 progress operation' using errcode = '22023';
  end if;
  insert into mora_private.progress_receipts(user_id, operation_id, operation)
    values(owner_id, receipt_id, operation)
    on conflict do nothing returning operation_id into inserted_id;
  if inserted_id is null then
    select item.operation into previous from mora_private.progress_receipts item
      where item.user_id = owner_id and item.operation_id = receipt_id;
    if previous is distinct from operation then
      raise exception 'Receipt reused for different data' using errcode = '22023';
    end if;
    return jsonb_build_object('operationId',receipt_id,'duplicate',true);
  end if;

  select count(*) into field_count from jsonb_object_keys(p);
  if operation->>'type' = 'v2_answer' then
    r := p->'response';
    answer_mode := r->>'mode';
    value_type := jsonb_typeof(r->'value');
    if field_count <> 5 or not (p ? 'moduleKey' and p ? 'contentVersionId' and p ? 'questionId'
       and p ? 'response' and p ? 'selfAssessment')
       or coalesce(p->>'questionId','') !~ '^[A-Za-z0-9_-]{1,120}$'
       or jsonb_typeof(r) is distinct from 'object'
       or not (r ? 'value')
       or r->'formatVersion' is distinct from '2'::jsonb
       or r->>'questionId' is distinct from p->>'questionId'
       or r->>'contentVersionId' is distinct from p->>'contentVersionId'
       or answer_mode is null or answer_mode not in ('single','multiple','numeric','text','matching','manual','self_mark')
       or r is distinct from jsonb_build_object('formatVersion',2,'contentVersionId',p->>'contentVersionId',
          'questionId',p->>'questionId','mode',answer_mode,'value',r->'value')
       or octet_length(r::text) > 20000
       or (p->>'selfAssessment' is not null and p->>'selfAssessment' not in ('correct','partial','incorrect'))
       or (p->>'selfAssessment' is not null and (answer_mode not in ('manual','self_mark')
          or coalesce(length(btrim(r->>'value')),0) = 0)) then
      raise exception 'Invalid V2 answer operation' using errcode = '22023';
    end if;
    if answer_mode in ('single','manual','self_mark') and value_type not in ('string','null') then
      raise exception 'Invalid V2 answer value' using errcode = '22023';
    end if;
    if answer_mode in ('multiple','numeric','text','matching') and value_type not in ('array','null') then
      raise exception 'Invalid V2 answer value' using errcode = '22023';
    end if;
    if value_type = 'array' and jsonb_array_length(r->'value') > 100 then
      raise exception 'V2 answer too large' using errcode = '22023';
    end if;
    if answer_mode in ('multiple','numeric','text') and value_type = 'array' and exists (
      select 1 from jsonb_array_elements(r->'value') as elem(value)
      where jsonb_typeof(elem.value) <> 'string' or length(elem.value #>> '{}') > 10000
    ) then
      raise exception 'Invalid V2 answer value' using errcode = '22023';
    end if;
    if answer_mode = 'matching' and value_type = 'array' and exists (
      select 1 from jsonb_array_elements(r->'value') as elem(value)
      where jsonb_typeof(elem.value) <> 'object'
        or coalesce(elem.value->>'leftId','') !~ '^[A-Za-z0-9_-]{1,120}$'
        or coalesce(elem.value->>'rightId','') !~ '^[A-Za-z0-9_-]{1,120}$'
        or (select count(*) from jsonb_object_keys(elem.value)) <> 2
    ) then
      raise exception 'Invalid V2 matching value' using errcode = '22023';
    end if;
    insert into public.v2_answer_history(user_id,module_key,content_version_id,question_id,answer_mode,response,self_assessment,answered_at)
      values(owner_id,p->>'moduleKey',p->>'contentVersionId',p->>'questionId',answer_mode,r,p->>'selfAssessment',happened_at)
      on conflict(user_id,module_key,content_version_id,question_id) do update set
        answer_mode=excluded.answer_mode,response=excluded.response,
        self_assessment=excluded.self_assessment,answered_at=excluded.answered_at
      where public.v2_answer_history.answered_at < excluded.answered_at;
  elsif operation->>'type' = 'v2_session' then
    if field_count <> 8 or not (p ? 'moduleKey' and p ? 'contentVersionId' and p ? 'appMode'
       and p ? 'automaticCorrect' and p ? 'automaticTotal' and p ? 'manualTotal'
       and p ? 'manualCompleted' and p ? 'timeTaken')
       or coalesce(length(p->>'appMode'),0) not between 1 and 50
       or jsonb_typeof(p->'automaticCorrect') is distinct from 'number'
       or jsonb_typeof(p->'automaticTotal') is distinct from 'number'
       or jsonb_typeof(p->'manualTotal') is distinct from 'number'
       or jsonb_typeof(p->'manualCompleted') is distinct from 'number'
       or jsonb_typeof(p->'timeTaken') is distinct from 'number'
       or coalesce(p->>'automaticCorrect','') !~ '^[0-9]{1,5}$'
       or coalesce(p->>'automaticTotal','') !~ '^[0-9]{1,5}$'
       or coalesce(p->>'manualTotal','') !~ '^[0-9]{1,5}$'
       or coalesce(p->>'manualCompleted','') !~ '^[0-9]{1,5}$'
       or coalesce(p->>'timeTaken','') !~ '^[0-9]{1,5}$' then
      raise exception 'Invalid V2 session operation' using errcode = '22023';
    end if;
    if (p->>'automaticCorrect')::integer > (p->>'automaticTotal')::integer
       or (p->>'manualCompleted')::integer > (p->>'manualTotal')::integer
       or (p->>'automaticTotal')::integer + (p->>'manualTotal')::integer not between 1 and 10000
       or (p->>'timeTaken')::integer > 86400 then
      raise exception 'Invalid V2 session operation' using errcode = '22023';
    end if;
    insert into public.v2_quiz_sessions(operation_id,user_id,module_key,content_version_id,app_mode,
      client_automatic_correct,client_automatic_total,manual_total,manual_completed,time_taken,completed_at)
      values(receipt_id,owner_id,p->>'moduleKey',p->>'contentVersionId',p->>'appMode',
        (p->>'automaticCorrect')::integer,(p->>'automaticTotal')::integer,
        (p->>'manualTotal')::integer,(p->>'manualCompleted')::integer,(p->>'timeTaken')::integer,happened_at);
  else
    raise exception 'Unknown V2 operation type' using errcode = '22023';
  end if;
  return jsonb_build_object('operationId',receipt_id,'duplicate',false);
end $$;
revoke all on function mora_private.save_v2_progress_operation(jsonb) from public, anon, authenticated;
grant execute on function mora_private.save_v2_progress_operation(jsonb) to authenticated;

create function public.save_v2_progress_operation(operation jsonb)
returns jsonb language sql security invoker set search_path = '' as $$
  select mora_private.save_v2_progress_operation(operation);
$$;
revoke all on function public.save_v2_progress_operation(jsonb) from public, anon;
grant execute on function public.save_v2_progress_operation(jsonb) to authenticated;
commit;
