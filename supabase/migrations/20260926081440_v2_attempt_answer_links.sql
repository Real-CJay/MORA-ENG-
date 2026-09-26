-- Immutable answer receipts are linked to attempts, without copying response JSON.
-- Existing V2 histories and receipts remain readable. No public ranking writes.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

alter table public.v2_quiz_sessions add column source_versions jsonb;
alter table public.v2_quiz_sessions add constraint v2_session_sources_shape check (
  source_versions is null or
  (jsonb_typeof(source_versions) = 'array' and jsonb_array_length(source_versions) between 1 and 100)
);

create table mora_private.v2_answer_attempt_links (
  user_id uuid not null,
  operation_id uuid not null,
  session_operation_id uuid not null,
  position integer not null check (position between 1 and 5000),
  question_id text not null check (question_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  content_version_id text not null check (content_version_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  answered_at timestamptz not null,
  primary key (user_id, operation_id),
  foreign key (user_id, operation_id) references mora_private.progress_receipts(user_id, operation_id)
    on delete cascade
);
create index v2_answer_attempt_links_session on mora_private.v2_answer_attempt_links
  (user_id, session_operation_id, position, answered_at desc);
alter table mora_private.v2_answer_attempt_links enable row level security;
revoke all on mora_private.v2_answer_attempt_links from public, anon, authenticated;

create function mora_private.save_v2_progress_with_attempt(operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  p jsonb := operation->'payload';
  stripped jsonb;
  saved jsonb;
  owner_id uuid := auth.uid();
  existing mora_private.v2_answer_attempt_links%rowtype;
  source jsonb;
  seen text[] := array[]::text[];
  source_key text;
  prior_sources jsonb;
begin
  if owner_id is null or octet_length(operation::text) > 32768 then
    raise exception 'Invalid V2 attempt operation' using errcode = '22023';
  end if;
  if operation->>'type' = 'v2_answer' and (p ? 'sessionId' or p ? 'position') then
    if not (p ? 'sessionId' and p ? 'position')
       or coalesce(p->>'sessionId','') !~* '^[a-f0-9-]{36}$'
       or coalesce(p->>'position','') !~ '^[0-9]{1,4}$'
       or (p->>'position')::integer not between 1 and 5000 then
      raise exception 'Invalid V2 attempt answer link' using errcode = '22023';
    end if;
    stripped := jsonb_set(operation,'{payload}',p - 'sessionId' - 'position');
    saved := mora_private.save_v2_progress_operation(stripped);
    insert into mora_private.v2_answer_attempt_links
      (user_id,operation_id,session_operation_id,position,question_id,content_version_id,answered_at)
    values(owner_id,(operation->>'operationId')::uuid,(p->>'sessionId')::uuid,
      (p->>'position')::integer,p->>'questionId',p->>'contentVersionId',
      (operation->>'occurredAt')::timestamptz)
    on conflict do nothing;
    select * into existing from mora_private.v2_answer_attempt_links
      where user_id=owner_id and operation_id=(operation->>'operationId')::uuid;
    if existing.session_operation_id is distinct from (p->>'sessionId')::uuid
       or existing.position is distinct from (p->>'position')::integer
       or existing.question_id is distinct from p->>'questionId'
       or existing.content_version_id is distinct from p->>'contentVersionId' then
      raise exception 'Answer receipt reused for another attempt' using errcode = '22023';
    end if;
    return saved;
  end if;
  if operation->>'type' = 'v2_session' and p ? 'sources' then
    if jsonb_typeof(p->'sources') is distinct from 'array'
       or jsonb_array_length(p->'sources') not between 1 and 100 then
      raise exception 'Invalid V2 attempt sources' using errcode = '22023';
    end if;
    for source in select value from jsonb_array_elements(p->'sources') loop
      if jsonb_typeof(source) is distinct from 'object'
         or (select count(*) from jsonb_object_keys(source)) <> 4
         or coalesce(source->>'placementId','') !~ '^[A-Za-z0-9_-]{1,120}$'
         or coalesce(source->>'entryId','') !~ '^[A-Za-z0-9_-]{1,120}$'
         or coalesce(source->>'versionId','') !~ '^[A-Za-z0-9_-]{1,120}$'
         or source->>'bucket' not in ('pastUnit','pastPaper','targetNormal','targetHard') then
        raise exception 'Invalid V2 attempt source' using errcode = '22023';
      end if;
      source_key := concat_ws('|',source->>'placementId',source->>'bucket',source->>'entryId');
      if source_key = any(seen) then
        raise exception 'Duplicate V2 attempt source' using errcode = '22023';
      end if;
      seen := array_append(seen,source_key);
    end loop;
    if (p->'sources'->0->>'versionId') is distinct from p->>'contentVersionId' then
      raise exception 'Primary V2 source mismatch' using errcode = '22023';
    end if;
    stripped := jsonb_set(operation,'{payload}',p - 'sources');
    saved := mora_private.save_v2_progress_operation(stripped);
    select source_versions into prior_sources from public.v2_quiz_sessions
      where operation_id=(operation->>'operationId')::uuid and user_id=owner_id;
    if saved->>'duplicate' = 'true' and prior_sources is distinct from p->'sources' then
      raise exception 'Session receipt reused for different sources' using errcode = '22023';
    end if;
    if saved->>'duplicate' = 'false' then
      update public.v2_quiz_sessions set source_versions=p->'sources'
        where operation_id=(operation->>'operationId')::uuid and user_id=owner_id;
    end if;
    return saved;
  end if;
  return mora_private.save_v2_progress_operation(operation);
end $$;
revoke all on function mora_private.save_v2_progress_with_attempt(jsonb) from public, anon, authenticated;
grant execute on function mora_private.save_v2_progress_with_attempt(jsonb) to authenticated;

create or replace function public.save_v2_progress_operation(operation jsonb)
returns jsonb language sql security invoker set search_path = '' as $$
  select mora_private.save_v2_progress_with_attempt(operation);
$$;
revoke all on function public.save_v2_progress_operation(jsonb) from public, anon;
grant execute on function public.save_v2_progress_operation(jsonb) to authenticated;

create function mora_private.load_v2_attempt_review(p_session_id uuid, p_offset integer, p_limit integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  session_data jsonb;
  answers jsonb;
  answer_total integer;
begin
  if owner_id is null or p_offset not between 0 and 5000 or p_limit not between 1 and 100 then
    raise exception 'Invalid V2 review request' using errcode = '22023';
  end if;
  select to_jsonb(s) - 'user_id' into session_data from public.v2_quiz_sessions s
    where s.user_id=owner_id and s.operation_id=p_session_id;
  if session_data is null then
    raise exception 'V2 attempt not found' using errcode = '42501';
  end if;
  select count(distinct position) into answer_total from mora_private.v2_answer_attempt_links
    where user_id=owner_id and session_operation_id=p_session_id;
  select coalesce(jsonb_agg(jsonb_build_object(
    'position',item.position,'response',receipt.operation->'payload'->'response',
    'selfAssessment',receipt.operation->'payload'->'selfAssessment',
    'answeredAt',item.answered_at) order by item.position),'[]'::jsonb)
    into answers
  from (
    select distinct on (link.position) link.position,link.operation_id,link.answered_at
    from mora_private.v2_answer_attempt_links link
    where link.user_id=owner_id and link.session_operation_id=p_session_id
      and link.position > p_offset and link.position <= p_offset+p_limit
    order by link.position,link.answered_at desc,link.operation_id desc
  ) item
  join mora_private.progress_receipts receipt
    on receipt.user_id=owner_id and receipt.operation_id=item.operation_id;
  return jsonb_build_object('session',session_data,'answers',answers,'total',answer_total);
end $$;
revoke all on function mora_private.load_v2_attempt_review(uuid,integer,integer) from public, anon, authenticated;
grant execute on function mora_private.load_v2_attempt_review(uuid,integer,integer) to authenticated;

create function public.load_v2_attempt_review(p_session_id uuid, p_offset integer default 0, p_limit integer default 100)
returns jsonb language sql security invoker set search_path = '' as $$
  select mora_private.load_v2_attempt_review(p_session_id,p_offset,p_limit);
$$;
revoke all on function public.load_v2_attempt_review(uuid,integer,integer) from public, anon;
grant execute on function public.load_v2_attempt_review(uuid,integer,integer) to authenticated;
commit;
