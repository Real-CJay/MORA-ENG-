begin;

-- Helper: check whether an email is on the private allowlist (exact match OR Gmail +alias of an allowlisted Gmail).
create or replace function mora_private.is_email_allowlisted(p_email text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_local text;
  v_domain text;
  v_base text;
begin
  if v_email = '' or position('@' in v_email) <= 1 then
    return false;
  end if;

  if exists (
    select 1 from mora_private.auth_email_allowlist a where a.email = v_email
  ) then
    return true;
  end if;

  v_local := split_part(v_email, '@', 1);
  v_domain := split_part(v_email, '@', 2);

  if v_domain in ('gmail.com', 'googlemail.com') and position('+' in v_local) > 1 then
    v_base := regexp_replace(v_local, '\+.*$', '');
    if v_base <> '' and exists (
      select 1
        from mora_private.auth_email_allowlist a
       where a.email in (v_base || '@gmail.com', v_base || '@googlemail.com')
    ) then
      return true;
    end if;
  end if;

  return false;
end;
$$;
revoke all on function mora_private.is_email_allowlisted(text) from public, anon, authenticated, service_role;

-- Public boolean check for Create Account: true only for @uom.lk or allowlisted owner/test emails (never exposes allowlist rows).
create or replace function public.can_signup_with_email(p_email text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
begin
  if v_email = '' then
    return false;
  end if;
  if v_email ~ '^[a-z0-9._%+-]+@uom\.lk$' then
    return true;
  end if;
  return mora_private.is_email_allowlisted(v_email);
end;
$$;
revoke all on function public.can_signup_with_email(text) from public, anon, authenticated, service_role;
grant execute on function public.can_signup_with_email(text) to anon, authenticated;

-- Update verification status check to honor Gmail +alias allowlist matches as well as exact matches.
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

  if mora_private.is_email_allowlisted(v_email) then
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

-- Before User Created hook:
-- - Google OAuth signups remain open (UoM verification is enforced post-sign-in via uom_verification_status).
-- - Email/password signups require @uom.lk OR an allowlisted email / Gmail +alias.
create or replace function public.hook_before_user_created(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(event -> 'user' ->> 'email', '')));
  v_provider text := lower(btrim(coalesce(event -> 'user' -> 'app_metadata' ->> 'provider', '')));
  v_providers jsonb := coalesce(event -> 'user' -> 'app_metadata' -> 'providers', '[]'::jsonb);
begin
  if v_provider = 'google' or (jsonb_typeof(v_providers) = 'array' and v_providers ? 'google') then
    return '{}'::jsonb;
  end if;

  if v_email ~ '^[a-z0-9._%+-]+@uom\.lk$' then
    return '{}'::jsonb;
  end if;

  if mora_private.is_email_allowlisted(v_email) then
    return '{}'::jsonb;
  end if;

  return jsonb_build_object(
    'error', jsonb_build_object(
      'http_code', 403,
      'message', 'Only University of Moratuwa (@uom.lk) emails can create a Mora Quiz account right now.'
    )
  );
end;
$$;
revoke all on function public.hook_before_user_created(jsonb) from public, anon, authenticated, service_role;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.hook_before_user_created(jsonb) to supabase_auth_admin;

commit;
