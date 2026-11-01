-- Prepared locally only. Default OFF: enrollment and recovery must precede activation.
begin;
-- Unknown privileged RPCs require review rather than silently escaping the gate.
do $$begin
 if exists(select 1 from pg_proc p join pg_namespace n on n.oid=p.pronamespace
   where n.nspname in ('public','mora_private') and p.proname like 'admin\_%' escape '\'
   and p.proname not in ('admin_overview','admin_user_stats','admin_daily_activity','admin_most_missed','admin_guest_stats','admin_reset_user_history')) then
   raise exception 'UNREVIEWED_ADMIN_RPC';
 end if;
end;$$;
create table mora_private.admin_security_policy (
  singleton boolean primary key default true check(singleton),
  require_mfa boolean not null default false
);
insert into mora_private.admin_security_policy values(true,false);
alter table mora_private.admin_security_policy enable row level security;
revoke all on mora_private.admin_security_policy from public,anon,authenticated,service_role;

-- Only verified gateway claims or the service-only Edge bridge may enter here.
create function mora_private.admin_claims_allowed(p_actor uuid,p_claims jsonb)
returns boolean language sql stable security definer set search_path='' as $$
 select p_actor is not null and exists(select 1 from public.user_profiles where id=p_actor and is_admin)
 and (not (select require_mfa from mora_private.admin_security_policy where singleton) or (
   p_claims->>'sub'=p_actor::text and p_claims->>'aal'='aal2'
   and exists(select 1 from auth.sessions s join auth.mfa_factors f on f.id=s.factor_id
     where s.id::text=p_claims->>'session_id' and s.user_id=p_actor and s.aal::text='aal2'
       and (s.not_after is null or s.not_after>now())
       and f.user_id=p_actor and f.status::text='verified')
 ));
$$;
revoke all on function mora_private.admin_claims_allowed(uuid,jsonb) from public,anon,authenticated,service_role;

create function mora_private.admin_session_allowed() returns boolean
language sql stable security definer set search_path='' as $$
 select coalesce(mora_private.admin_claims_allowed(auth.uid(),auth.jwt()),false);
$$;
revoke all on function mora_private.admin_session_allowed() from public,anon,authenticated,service_role;
grant execute on function mora_private.admin_session_allowed() to anon,authenticated;

create function mora_private.require_admin_session() returns void
language plpgsql stable security definer set search_path='' as $$
begin
 if not exists(select 1 from public.user_profiles where id=auth.uid() and is_admin) then
   raise exception 'ADMIN_REQUIRED' using errcode='42501';
 end if;
 if not mora_private.admin_session_allowed() then
   raise exception 'ADMIN_MFA_REQUIRED' using errcode='42501';
 end if;
end;
$$;
revoke all on function mora_private.require_admin_session() from public,anon,authenticated,service_role;

create function mora_private.admin_security_status() returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_build_object('required',(select require_mfa from mora_private.admin_security_policy where singleton),
  'isAdmin',exists(select 1 from public.user_profiles where id=auth.uid() and is_admin),
  'allowed',mora_private.admin_session_allowed());
$$;
revoke all on function mora_private.admin_security_status() from public,anon,authenticated,service_role;
grant execute on function mora_private.admin_security_status() to authenticated;
create function public.admin_security_status() returns jsonb language sql stable security invoker
set search_path='' as $$select mora_private.admin_security_status()$$;
revoke all on function public.admin_security_status() from public,anon,authenticated,service_role;
grant execute on function public.admin_security_status() to authenticated;

-- Edge verifies the original bearer with Auth before sending its claims here.
create function mora_private.check_admin_edge_session(p_actor uuid,p_claims jsonb) returns boolean
language sql stable security definer set search_path='' as $$
 select coalesce(mora_private.admin_claims_allowed(p_actor,p_claims),false);
$$;
revoke all on function mora_private.check_admin_edge_session(uuid,jsonb) from public,anon,authenticated,service_role;
grant execute on function mora_private.check_admin_edge_session(uuid,jsonb) to service_role;
create function public.check_admin_edge_session(p_actor uuid,p_claims jsonb) returns boolean
language sql stable security invoker set search_path='' as $$select mora_private.check_admin_edge_session(p_actor,p_claims)$$;
revoke all on function public.check_admin_edge_session(uuid,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.check_admin_edge_session(uuid,jsonb) to service_role;

-- Maintenance only; never exposed in the app. Recovery confirmation is an operator
-- attestation, not a generated recovery code. The SQL owner can always disable it.
create function mora_private.set_admin_mfa_enforcement(p_enabled boolean,p_recovery_confirmed boolean)
returns void language plpgsql security definer set search_path='' as $$
begin
 if p_enabled is null then raise exception 'INVALID_MFA_POLICY'; end if;
 if p_enabled and (p_recovery_confirmed is distinct from true or not exists(
   select 1 from public.user_profiles p join auth.mfa_factors f on f.user_id=p.id
   where p.is_admin and f.factor_type::text='totp' and f.status::text='verified')) then
   raise exception 'ADMIN_ENROLLMENT_AND_RECOVERY_REQUIRED';
 end if;
 update mora_private.admin_security_policy set require_mfa=p_enabled where singleton;
end;
$$;
revoke all on function mora_private.set_admin_mfa_enforcement(boolean,boolean) from public,anon,authenticated,service_role;
grant execute on function mora_private.set_admin_mfa_enforcement(boolean,boolean) to service_role;
-- No public activation RPC. Use the secured SQL maintenance connection.

-- RLS catalogue gates retain their signatures and published student visibility.
create or replace function mora_private.curriculum_is_admin() returns boolean
language sql stable security definer set search_path='' as $$select mora_private.admin_session_allowed()$$;

-- Preserve signatures/default arguments and existing role grants. Originals move
-- to private, revoked names; public wrappers remain SECURITY INVOKER. Guard both
-- schemas so direct calls and old public wrappers cannot bypass step-up.
do $migration$
declare r record; original_name text; guard_name text; call_args text; body text; role_name text;
begin
 for r in select p.*,n.nspname schema_name,
    pg_get_function_arguments(p.oid) args,pg_get_function_identity_arguments(p.oid) identity_args,
    pg_get_function_result(p.oid) result,
    has_function_privilege('anon',p.oid,'execute') allow_anon,
    has_function_privilege('authenticated',p.oid,'execute') allow_authenticated,
    has_function_privilege('service_role',p.oid,'execute') allow_service
   from pg_proc p join pg_namespace n on n.oid=p.pronamespace
   where n.nspname in ('public','mora_private') and p.proname in
    ('admin_overview','admin_user_stats','admin_daily_activity','admin_most_missed',
     'admin_guest_stats','admin_reset_user_history','curriculum_write') order by n.nspname,p.proname
 loop
  original_name:='mfa_original_'||case when r.schema_name='public' then 'pub_' else 'priv_' end||r.proname;
  guard_name:='mfa_guard_'||case when r.schema_name='public' then 'pub_' else 'priv_' end||r.proname;
  select string_agg('$'||i,',') into call_args from generate_series(1,r.pronargs) i;
  call_args:=coalesce(call_args,'');
  execute format('alter function %I.%I(%s) rename to %I',r.schema_name,r.proname,r.identity_args,original_name);
  if r.schema_name='public' then
   execute format('alter function public.%I(%s) set schema mora_private',original_name,r.identity_args);
  end if;
  execute format('revoke all on function mora_private.%I(%s) from public,anon,authenticated,service_role',original_name,r.identity_args);
  body:='begin perform mora_private.require_admin_session(); '||
   case when r.proretset then 'return query select * from '
     when r.prorettype='void'::regtype then 'perform ' else 'return ' end||
   format('mora_private.%I(%s);',original_name,call_args)||
   case when r.prorettype='void'::regtype then 'return; ' else '' end||' end;';
  execute format('create function mora_private.%I(%s) returns %s language plpgsql security definer set search_path='''' as %L',
    guard_name,r.args,r.result,body);
  execute format('revoke all on function mora_private.%I(%s) from public,anon,authenticated,service_role',guard_name,r.identity_args);
  execute format('create function %I.%I(%s) returns %s language sql security invoker set search_path='''' as %L',
    r.schema_name,r.proname,r.args,r.result,format('select * from mora_private.%I(%s)',guard_name,call_args));
  execute format('revoke all on function %I.%I(%s) from public,anon,authenticated,service_role',r.schema_name,r.proname,r.identity_args);
  foreach role_name in array array['anon','authenticated','service_role'] loop
   if (role_name='anon' and r.allow_anon) or (role_name='authenticated' and r.allow_authenticated) or (role_name='service_role' and r.allow_service) then
    execute format('grant execute on function %I.%I(%s) to %I',r.schema_name,r.proname,r.identity_args,role_name);
    execute format('grant execute on function mora_private.%I(%s) to %I',guard_name,r.identity_args,role_name);
   end if;
  end loop;
 end loop;
end;
$migration$;

-- Restrictive gates supplement existing grants/policies; never open new writes.
do $migration$
declare t text; predicate text;
begin
 foreach t in array array['public.app_settings','public.short_notes','storage.objects'] loop
  if to_regclass(t) is null then continue; end if;
  predicate:=case when t='storage.objects' then '(bucket_id <> ''short-notes'' or (select mora_private.admin_session_allowed()))'
    else '(select mora_private.admin_session_allowed())' end;
  execute format('create policy admin_mfa_insert on %s as restrictive for insert to anon,authenticated with check (%s)',t,predicate);
  execute format('create policy admin_mfa_update on %s as restrictive for update to anon,authenticated using (%s) with check (%s)',t,predicate,predicate);
  execute format('create policy admin_mfa_delete on %s as restrictive for delete to anon,authenticated using (%s)',t,predicate);
 end loop;
 if to_regclass('public.question_reports') is not null then
  execute 'create policy admin_mfa_read on public.question_reports as restrictive for select to authenticated using (user_id=(select auth.uid()) or (select mora_private.admin_session_allowed()))';
  execute 'create policy admin_mfa_update on public.question_reports as restrictive for update to authenticated using ((select mora_private.admin_session_allowed())) with check ((select mora_private.admin_session_allowed()))';
 end if;
end;
$migration$;
commit;
