-- An authored hint makes a V2 attempt Assisted. This is personal history only:
-- V2 sessions and regraded attempts do not feed competitive leaderboard views.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

alter table public.v2_quiz_sessions
  add column assisted boolean not null default false;

create function mora_private.save_v2_progress_assisted(operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  p jsonb := operation->'payload';
  stripped jsonb;
  saved jsonb;
  previous_assisted boolean;
begin
  if operation->>'type' <> 'v2_session' or not (p ? 'assisted') then
    return mora_private.save_v2_progress_with_attempt(operation);
  end if;
  if jsonb_typeof(p->'assisted') is distinct from 'boolean' then
    raise exception 'Invalid V2 assisted status' using errcode = '22023';
  end if;
  stripped := jsonb_set(operation,'{payload}',p - 'assisted');
  saved := mora_private.save_v2_progress_with_attempt(stripped);
  select assisted into previous_assisted from public.v2_quiz_sessions
    where operation_id=(operation->>'operationId')::uuid and user_id=auth.uid()
    for update;
  if not found then
    raise exception 'V2 session was not saved' using errcode = '22023';
  end if;
  if saved->>'duplicate' = 'true' and previous_assisted is distinct from (p->>'assisted')::boolean then
    raise exception 'Session receipt reused for different assisted status' using errcode = '22023';
  end if;
  if saved->>'duplicate' = 'false' then
    update public.v2_quiz_sessions set assisted=(p->>'assisted')::boolean
      where operation_id=(operation->>'operationId')::uuid and user_id=auth.uid();
  end if;
  return saved;
end $$;
revoke all on function mora_private.save_v2_progress_assisted(jsonb) from public, anon, authenticated;
grant execute on function mora_private.save_v2_progress_assisted(jsonb) to authenticated;

create or replace function public.save_v2_progress_operation(operation jsonb)
returns jsonb language sql security invoker set search_path = '' as $$
  select mora_private.save_v2_progress_assisted(operation);
$$;
revoke all on function public.save_v2_progress_operation(jsonb) from public, anon;
grant execute on function public.save_v2_progress_operation(jsonb) to authenticated;
commit;
