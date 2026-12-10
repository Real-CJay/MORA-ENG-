begin;

-- Allow Google OAuth (and any provider) to create an account smoothly;
-- UoM undergraduate verification is enforced immediately post-sign-in via public.uom_verifications.
create or replace function public.hook_before_user_created(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  return '{}'::jsonb;
end;
$$;
revoke all on function public.hook_before_user_created(jsonb) from public, anon, authenticated, service_role;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.hook_before_user_created(jsonb) to supabase_auth_admin;

-- Server-owned record of verified @uom.lk emails for non-@uom.lk (e.g. Google) accounts.
create table if not exists public.uom_verifications (
  user_id uuid primary key references auth.users(id) on delete cascade,
  uom_email text not null unique check (
    uom_email = lower(btrim(uom_email))
    and uom_email ~ '^[a-z0-9._%+-]+@uom\.lk$'
  ),
  verified_at timestamptz not null default now()
);
alter table public.uom_verifications enable row level security;
revoke all on public.uom_verifications from public, anon, authenticated, service_role;
grant select (user_id, uom_email, verified_at) on public.uom_verifications to authenticated;
drop policy if exists uom_verifications_owner_read on public.uom_verifications;
create policy uom_verifications_owner_read on public.uom_verifications
  for select to authenticated using ((select auth.uid()) = user_id);

-- Private pending OTP hashes (never exposed via PostgREST).
create table if not exists mora_private.uom_verification_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  uom_email text not null check (
    uom_email = lower(btrim(uom_email))
    and uom_email ~ '^[a-z0-9._%+-]+@uom\.lk$'
  ),
  code_hash text not null,
  expires_at timestamptz not null,
  attempts smallint not null default 0,
  sent_count smallint not null default 1,
  window_started_at timestamptz not null default now(),
  last_sent_at timestamptz not null default now()
);
alter table mora_private.uom_verification_codes enable row level security;
revoke all on mora_private.uom_verification_codes from public, anon, authenticated, service_role;

-- Authenticated student check: returns whether the current user has a verified @uom.lk identity.
create or replace function mora_private.uom_verification_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
  v_is_admin boolean := false;
  v_allowlisted boolean := false;
  v_verified_email text;
begin
  if v_uid is null then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;

  select lower(btrim(coalesce(u.email, '')))
    into v_email
    from auth.users u
   where u.id = v_uid and not u.is_anonymous;

  if v_email is null then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;

  if v_email ~ '^[a-z0-9._%+-]+@uom\.lk$' then
    return jsonb_build_object('verified', true, 'method', 'primary_email', 'uomEmail', v_email);
  end if;

  select exists(
    select 1 from public.user_profiles p where p.id = v_uid and p.is_admin = true
  ) into v_is_admin;
  if v_is_admin then
    return jsonb_build_object('verified', true, 'method', 'admin', 'uomEmail', null);
  end if;

  select exists(
    select 1 from mora_private.auth_email_allowlist a where a.email = v_email
  ) into v_allowlisted;
  if v_allowlisted then
    return jsonb_build_object('verified', true, 'method', 'allowlist', 'uomEmail', null);
  end if;

  select uv.uom_email
    into v_verified_email
    from public.uom_verifications uv
   where uv.user_id = v_uid;

  if v_verified_email is not null then
    return jsonb_build_object('verified', true, 'method', 'uom_code', 'uomEmail', v_verified_email);
  end if;

  return jsonb_build_object('verified', false, 'method', null, 'uomEmail', null);
end;
$$;
revoke all on function mora_private.uom_verification_status() from public, anon, authenticated, service_role;
grant execute on function mora_private.uom_verification_status() to authenticated;

create or replace function public.uom_verification_status()
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.uom_verification_status();
$$;
revoke all on function public.uom_verification_status() from public, anon, authenticated, service_role;
grant execute on function public.uom_verification_status() to authenticated;

-- Service-only RPC: store a new hashed 6-digit UoM verification code with rate limits.
create or replace function mora_private.uom_verification_create_code(
  p_user_id uuid,
  p_uom_email text,
  p_code_hash text,
  p_expires_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_uom_email, '')));
  v_now timestamptz := now();
  v_existing mora_private.uom_verification_codes%rowtype;
  v_window_start timestamptz := v_now;
  v_sent_count smallint := 1;
begin
  if p_user_id is null or not exists (select 1 from auth.users u where u.id = p_user_id and not u.is_anonymous) then
    return jsonb_build_object('ok', false, 'code', 'SIGN_IN_REQUIRED');
  end if;

  if v_email !~ '^[a-z0-9._%+-]+@uom\.lk$' then
    return jsonb_build_object('ok', false, 'code', 'INVALID_UOM_EMAIL');
  end if;

  if coalesce(length(p_code_hash), 0) < 32 or p_expires_at is null or p_expires_at <= v_now then
    return jsonb_build_object('ok', false, 'code', 'INVALID_CODE_PAYLOAD');
  end if;

  if exists (
    select 1 from public.uom_verifications uv
     where uv.uom_email = v_email and uv.user_id <> p_user_id
  ) or exists (
    select 1 from auth.users u
     where lower(btrim(coalesce(u.email, ''))) = v_email and u.id <> p_user_id
  ) then
    return jsonb_build_object('ok', false, 'code', 'UOM_EMAIL_ALREADY_USED');
  end if;

  select * into v_existing from mora_private.uom_verification_codes where user_id = p_user_id;
  if found then
    if v_now - v_existing.last_sent_at < interval '45 seconds' then
      return jsonb_build_object(
        'ok', false,
        'code', 'COOLDOWN_ACTIVE',
        'retryAfter', greatest(1, ceil(extract(epoch from (v_existing.last_sent_at + interval '45 seconds' - v_now)))::integer)
      );
    end if;
    if v_now - v_existing.window_started_at < interval '1 hour' then
      if v_existing.sent_count >= 5 then
        return jsonb_build_object('ok', false, 'code', 'RATE_LIMITED');
      end if;
      v_window_start := v_existing.window_started_at;
      v_sent_count := v_existing.sent_count + 1;
    end if;
  end if;

  insert into mora_private.uom_verification_codes (
    user_id, uom_email, code_hash, expires_at, attempts, sent_count, window_started_at, last_sent_at
  ) values (
    p_user_id, v_email, p_code_hash, p_expires_at, 0, v_sent_count, v_window_start, v_now
  )
  on conflict (user_id) do update set
    uom_email = excluded.uom_email,
    code_hash = excluded.code_hash,
    expires_at = excluded.expires_at,
    attempts = 0,
    sent_count = excluded.sent_count,
    window_started_at = excluded.window_started_at,
    last_sent_at = excluded.last_sent_at;

  return jsonb_build_object('ok', true, 'uomEmail', v_email);
end;
$$;
revoke all on function mora_private.uom_verification_create_code(uuid, text, text, timestamptz) from public, anon, authenticated, service_role;
grant execute on function mora_private.uom_verification_create_code(uuid, text, text, timestamptz) to service_role;

create or replace function public.uom_verification_create_code(
  p_user_id uuid,
  p_uom_email text,
  p_code_hash text,
  p_expires_at timestamptz
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.uom_verification_create_code(p_user_id, p_uom_email, p_code_hash, p_expires_at);
$$;
revoke all on function public.uom_verification_create_code(uuid, text, text, timestamptz) from public, anon, authenticated, service_role;
grant execute on function public.uom_verification_create_code(uuid, text, text, timestamptz) to service_role;

-- Service-only RPC: verify submitted 6-digit hash, record verification, and seed intake batch.
create or replace function mora_private.uom_verification_verify_code(
  p_user_id uuid,
  p_uom_email text,
  p_code_hash text,
  p_batch integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_uom_email, '')));
  v_now timestamptz := now();
  v_row mora_private.uom_verification_codes%rowtype;
  v_inferred text;
  v_batch smallint := null;
begin
  if p_user_id is null then
    return jsonb_build_object('ok', false, 'code', 'SIGN_IN_REQUIRED');
  end if;

  select * into v_row from mora_private.uom_verification_codes where user_id = p_user_id;
  if not found or v_row.uom_email <> v_email then
    return jsonb_build_object('ok', false, 'code', 'CODE_NOT_FOUND');
  end if;

  if v_now > v_row.expires_at then
    delete from mora_private.uom_verification_codes where user_id = p_user_id;
    return jsonb_build_object('ok', false, 'code', 'CODE_EXPIRED');
  end if;

  if v_row.attempts >= 5 then
    delete from mora_private.uom_verification_codes where user_id = p_user_id;
    return jsonb_build_object('ok', false, 'code', 'TOO_MANY_ATTEMPTS');
  end if;

  if v_row.code_hash <> coalesce(p_code_hash, '') then
    update mora_private.uom_verification_codes
       set attempts = attempts + 1
     where user_id = p_user_id;
    return jsonb_build_object('ok', false, 'code', 'INVALID_CODE');
  end if;

  if exists (
    select 1 from public.uom_verifications uv
     where uv.uom_email = v_email and uv.user_id <> p_user_id
  ) or exists (
    select 1 from auth.users u
     where lower(btrim(coalesce(u.email, ''))) = v_email and u.id <> p_user_id
  ) then
    delete from mora_private.uom_verification_codes where user_id = p_user_id;
    return jsonb_build_object('ok', false, 'code', 'UOM_EMAIL_ALREADY_USED');
  end if;

  insert into public.uom_verifications (user_id, uom_email, verified_at)
  values (p_user_id, v_email, v_now)
  on conflict (user_id) do update set
    uom_email = excluded.uom_email,
    verified_at = excluded.verified_at;

  delete from mora_private.uom_verification_codes where user_id = p_user_id;

  v_inferred := substring(v_email from '\.([0-9]{2})@uom\.lk$');
  if p_batch is not null and p_batch between 21 and 25 then
    v_batch := p_batch::smallint;
  elsif v_inferred in ('21', '22', '23', '24', '25') then
    v_batch := v_inferred::smallint;
  end if;

  if v_batch is not null then
    insert into public.student_intakes (user_id, batch)
    values (p_user_id, v_batch)
    on conflict (user_id) do nothing;
  end if;

  return jsonb_build_object('ok', true, 'verified', true, 'uomEmail', v_email, 'batch', v_batch);
end;
$$;
revoke all on function mora_private.uom_verification_verify_code(uuid, text, text, integer) from public, anon, authenticated, service_role;
grant execute on function mora_private.uom_verification_verify_code(uuid, text, text, integer) to service_role;

create or replace function public.uom_verification_verify_code(
  p_user_id uuid,
  p_uom_email text,
  p_code_hash text,
  p_batch integer default null
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.uom_verification_verify_code(p_user_id, p_uom_email, p_code_hash, p_batch);
$$;
revoke all on function public.uom_verification_verify_code(uuid, text, text, integer) from public, anon, authenticated, service_role;
grant execute on function public.uom_verification_verify_code(uuid, text, text, integer) to service_role;

commit;
