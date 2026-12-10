begin;

-- Extend student_intakes to include Batch 25 and auto-infer batch from @uom.lk emails.
alter table public.student_intakes drop constraint if exists student_intakes_batch_check;
alter table public.student_intakes add constraint student_intakes_batch_check check (batch between 21 and 25);

create or replace function mora_private.seed_student_intake() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  chosen text := btrim(coalesce(new.raw_user_meta_data ->> 'intake_batch', ''));
  inferred text := substring(lower(coalesce(new.email, '')) from '\.([0-9]{2})@uom\.lk$');
  effective text := case
    when chosen in ('21', '22', '23', '24', '25') then chosen
    when inferred in ('21', '22', '23', '24', '25') then inferred
    else null
  end;
begin
  if effective is not null and not new.is_anonymous then
    insert into public.student_intakes (user_id, batch) values (new.id, effective::smallint)
      on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;
revoke all on function mora_private.seed_student_intake() from public, anon, authenticated;

create or replace function mora_private.set_student_intake(p_batch integer, p_student uuid) returns integer
language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid();
declare saved integer;
begin
  if actor is null or not exists (select 1 from auth.users u where u.id = actor and not u.is_anonymous) then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;
  if p_batch is null or p_batch not between 21 and 25 then
    raise exception 'INVALID_BATCH' using errcode = '22023';
  end if;
  if p_student is not null then
    perform mora_private.require_admin_session();
    insert into public.student_intakes (user_id, batch) values (p_student, p_batch)
      on conflict (user_id) do update set batch = excluded.batch;
    return p_batch;
  end if;
  insert into public.student_intakes (user_id, batch) values (actor, p_batch)
    on conflict (user_id) do nothing;
  select batch into saved from public.student_intakes where user_id = actor;
  return saved;
end;
$$;
revoke all on function mora_private.set_student_intake(integer, uuid) from public, anon, authenticated;
grant execute on function mora_private.set_student_intake(integer, uuid) to authenticated;

-- Private allowlist for admin/test exceptions (outside PostgREST).
create table if not exists mora_private.auth_email_allowlist (
  email text primary key check (email = lower(btrim(email)) and position('@' in email) > 1),
  reason text not null default '',
  created_at timestamptz not null default now()
);
alter table mora_private.auth_email_allowlist enable row level security;
revoke all on mora_private.auth_email_allowlist from public, anon, authenticated, service_role;

-- Supabase "Before User Created" Postgres Auth Hook.
-- Runs only when creating a brand-new user in auth.users (never blocks sign-in for
-- existing accounts or accounts with a linked Google identity).
create or replace function public.hook_before_user_created(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(event -> 'user' ->> 'email', '')));
  v_is_uom boolean := v_email ~ '^[a-z0-9._%+-]+@uom\.lk$';
  v_allowlisted boolean := false;
begin
  if v_is_uom then
    return '{}'::jsonb;
  end if;

  if v_email <> '' then
    select exists(
      select 1 from mora_private.auth_email_allowlist a where a.email = v_email
    ) into v_allowlisted;
  end if;

  if v_allowlisted then
    return '{}'::jsonb;
  end if;

  return jsonb_build_object(
    'error', jsonb_build_object(
      'http_code', 403,
      'message', 'Only University of Moratuwa (@uom.lk) emails can create a Mora Quiz account right now. Already have an account? Sign in with your @uom.lk email and link Google in Settings.'
    )
  );
end;
$$;

revoke all on function public.hook_before_user_created(jsonb) from public, anon, authenticated, service_role;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.hook_before_user_created(jsonb) to supabase_auth_admin;

commit;
