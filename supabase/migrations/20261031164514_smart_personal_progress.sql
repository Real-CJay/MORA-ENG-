-- Additive personal Smart history. No grades or leaderboard writes.
begin;
create table public.smart_attempt_history (
 user_id uuid not null references auth.users(id) on delete cascade,
 operation_id uuid not null, module_key text not null,
 answers jsonb not null, occurred_at timestamptz not null,
 primary key(user_id,operation_id)
);
create index smart_attempt_module on public.smart_attempt_history(user_id,module_key,occurred_at);
alter table public.smart_attempt_history enable row level security;
revoke all on public.smart_attempt_history from public,anon,authenticated;
grant select on public.smart_attempt_history to authenticated;
create policy smart_owner_read on public.smart_attempt_history for select to authenticated using(user_id=(select auth.uid()));
create function public.save_smart_progress_operation(operation jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 owner_id uuid:=auth.uid(); p jsonb:=operation->'payload'; item jsonb; prior public.smart_attempt_history%rowtype;
 receipt uuid; happened timestamptz;
begin
 if owner_id is null or owner_id is distinct from (operation->>'userId')::uuid then
  raise exception 'Smart owner mismatch' using errcode='42501';
 end if;
 if octet_length(operation::text)>2000000 or operation->>'type' is distinct from 'smart_attempt'
 or jsonb_typeof(p) is distinct from 'object' or coalesce(p->>'moduleKey','') !~ '^[A-Za-z0-9_-]{1,120}$'
 or jsonb_typeof(p->'answers') is distinct from 'array' then raise exception 'Invalid Smart attempt'; end if;
 if jsonb_array_length(p->'answers') not between 1 and 5000 then raise exception 'Invalid Smart answers';end if;
 receipt:=(operation->>'operationId')::uuid; happened:=(operation->>'occurredAt')::timestamptz;
 if receipt is null or happened is null or not isfinite(happened) or happened>now()+interval '5 minutes' then raise exception 'Invalid Smart receipt';end if;
 for item in select value from jsonb_array_elements(p->'answers') loop
  if jsonb_typeof(item) is distinct from 'object' or coalesce(item->>'questionId','') !~ '^[A-Za-z0-9_-]{1,200}$'
  or coalesce(item->>'versionId','') !~ '^[A-Za-z0-9_-]{1,120}$' or jsonb_typeof(item->'correct') is distinct from 'boolean'
  or (select count(*) from jsonb_object_keys(item))<>3 then raise exception 'Invalid Smart answer';end if;
 end loop;
 if (select count(*) from (select distinct value->>'versionId',value->>'questionId' from jsonb_array_elements(p->'answers')) s)
 <>jsonb_array_length(p->'answers') then raise exception 'Duplicate Smart question';end if;
 insert into public.smart_attempt_history values(owner_id,receipt,p->>'moduleKey',p->'answers',happened) on conflict do nothing;
 select * into prior from public.smart_attempt_history where user_id=owner_id and operation_id=receipt;
 if prior.module_key is distinct from p->>'moduleKey' or prior.answers is distinct from p->'answers' or prior.occurred_at is distinct from happened then
 raise exception 'Smart receipt reused';end if;
 return jsonb_build_object('operationId',receipt);
end $$;
revoke all on function public.save_smart_progress_operation(jsonb) from public,anon;
grant execute on function public.save_smart_progress_operation(jsonb) to authenticated;
commit;
