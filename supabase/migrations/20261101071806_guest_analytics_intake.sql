-- Prepare locally. Activate only with the matching frontend and API function.
-- Historical rows stay unchanged; guest telemetry is always client-reported.
begin;
set local lock_timeout='3s';
set local statement_timeout='30s';

create table mora_private.guest_analytics_receipts (
 operation_id uuid primary key,
 operation jsonb not null,
 created_at timestamptz not null default now()
);
alter table mora_private.guest_analytics_receipts enable row level security;
revoke all on mora_private.guest_analytics_receipts from public,anon,authenticated,service_role;

create function mora_private.save_guest_analytics(p_operation jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p jsonb:=p_operation; receipt uuid; inserted uuid; previous jsonb; completed timestamptz;
begin
 if jsonb_typeof(p) is distinct from 'object' or octet_length(p::text)>4096
  or (select count(*) from jsonb_object_keys(p))<>9
  or not(p ?& array['operationId','guestId','subject','appMode','score','total','timeTaken','countdownLimit','completedAt'])
  or coalesce(p->>'operationId','') !~* '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$'
  or jsonb_typeof(p->'guestId')<>'string' or coalesce(p->>'guestId','') !~ '^[A-Za-z0-9_-]{1,100}$'
  or jsonb_typeof(p->'subject')<>'string' or coalesce(p->>'subject','') !~ '^[A-Za-z0-9_-]{1,100}$'
  or coalesce(p->>'appMode','') not in ('pastpaper','target','fullpaper')
  or exists(select 1 from jsonb_each(p) x where x.key in ('score','total','timeTaken','countdownLimit')
    and (jsonb_typeof(x.value)<>'number' or x.value::text !~ '^[0-9]+$'))
  or jsonb_typeof(p->'completedAt')<>'string'
  or (p->>'completedAt') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{3}Z$'
 then raise exception 'GUEST_INVALID_INPUT' using errcode='22023'; end if;
 receipt:=(p->>'operationId')::uuid;completed:=(p->>'completedAt')::timestamptz;
 if not isfinite(completed) or completed<'1970-01-01T00:00:00Z'::timestamptz or completed>now()+interval '5 minutes'
  or (p->>'total')::numeric not between 1 and 10000
  or (p->>'score')::numeric not between 0 and (p->>'total')::numeric
  or (p->>'timeTaken')::numeric not between 0 and 86400
  or (p->>'countdownLimit')::numeric not between 0 and 86400
 then raise exception 'GUEST_INVALID_INPUT' using errcode='22023'; end if;
 insert into mora_private.guest_analytics_receipts(operation_id,operation) values(receipt,p)
 on conflict do nothing returning operation_id into inserted;
 if inserted is null then
  select operation into previous from mora_private.guest_analytics_receipts where operation_id=receipt;
  if previous is distinct from p then raise exception 'GUEST_RECEIPT_CONFLICT'; end if;
  return jsonb_build_object('operationId',receipt,'duplicate',true);
 end if;
 insert into public.guest_quiz_sessions(id,guest_id,user_id,is_linked,subject,app_mode,score,total,time_taken,countdown_limit,completed_at)
 values(receipt,p->>'guestId',null,false,p->>'subject',p->>'appMode',(p->>'score')::integer,
  (p->>'total')::integer,(p->>'timeTaken')::integer,(p->>'countdownLimit')::integer,completed);
 return jsonb_build_object('operationId',receipt,'duplicate',false);
exception when unique_violation then raise exception 'GUEST_RECEIPT_CONFLICT';
end $$;
create function public.save_guest_analytics(p_operation jsonb) returns jsonb
 language sql security invoker set search_path='' as $$select mora_private.save_guest_analytics(p_operation)$$;
revoke all on function mora_private.save_guest_analytics(jsonb),public.save_guest_analytics(jsonb) from public,anon,authenticated;
grant usage on schema mora_private to service_role;
grant execute on function mora_private.save_guest_analytics(jsonb),public.save_guest_analytics(jsonb) to service_role;

-- Old linked-owner reads and aggregate admin access remain in place.
revoke insert,update on public.guest_quiz_sessions from public,anon,authenticated;
drop policy if exists "guest sessions anonymous insert" on public.guest_quiz_sessions;
drop policy if exists "guest sessions link own account" on public.guest_quiz_sessions;
notify pgrst,'reload schema';
commit;
