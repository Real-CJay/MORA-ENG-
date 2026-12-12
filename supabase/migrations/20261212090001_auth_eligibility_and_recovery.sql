begin;

-- Primary and secondary university emails share a single owner. Do not
-- choose a winner or merge histories when upgrading an existing database.
lock table auth.users, public.uom_verifications in share row exclusive mode;
do $$
begin
  if exists (select 1 from auth.users u join public.uom_verifications v
             on lower(btrim(u.email)) = v.uom_email where u.id <> v.user_id)
  then raise exception 'UOM_OWNERSHIP_REVIEW_REQUIRED'; end if;
end $$;

create function mora_private.check_university_owner() returns trigger
language plpgsql security definer set search_path = '' as $$
declare address text; owner_id uuid;
begin
  if tg_table_schema = 'auth' then
    address := lower(btrim(new.email));
    owner_id := new.id;
  else
    address := new.uom_email;
    owner_id := new.user_id;
  end if;
  if address is null or address !~ '@uom[.]lk$' then return new; end if;
  perform pg_advisory_xact_lock(hashtextextended(address, 0));
  if exists(select 1 from public.uom_verifications where uom_email=address and user_id<>owner_id)
     or exists(select 1 from auth.users where lower(btrim(email))=address and id<>owner_id)
  then raise exception 'UOM_EMAIL_ALREADY_USED' using errcode='23505'; end if;
  return new;
end $$;
revoke all on function mora_private.check_university_owner() from public, anon, authenticated;
create trigger university_primary_owner before insert or update of email on auth.users
for each row execute function mora_private.check_university_owner();
create trigger university_secondary_owner before insert or update on public.uom_verifications
for each row execute function mora_private.check_university_owner();

-- Return a clean 409 before insert when a direct signup tries to use an @uom.lk address
-- already verified on another account (the trigger above still enforces atomic uniqueness).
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
    if exists (select 1 from public.uom_verifications uv where uv.uom_email = v_email) then
      return jsonb_build_object(
        'error', jsonb_build_object(
          'http_code', 409,
          'message', 'This @uom.lk email is already linked to a Mora Quiz account. Sign in with your existing account instead.'
        )
      );
    end if;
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

-- Keep existing row ownership and admin policies. Also check writes made
-- through SECURITY DEFINER progress RPCs, where RLS alone does not apply.
create function mora_private.require_verified_student() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if current_setting('role', true)='authenticated'
     and (mora_private.uom_verification_status()->>'verified') is distinct from 'true'
  then raise exception 'UNIVERSITY_VERIFICATION_REQUIRED' using errcode='42501'; end if;
  return null;
end $$;
revoke all on function mora_private.require_verified_student() from public, anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['user_profiles','student_intakes','quiz_sessions','answer_history',
      'user_module_enrollments','user_semester_enrollments','user_flags','user_achievements',
      'v2_answer_history','v2_quiz_sessions','smart_attempt_history','regraded_attempts']
  loop
    if to_regclass('public.' || t) is null then continue; end if;
    execute format($policy$create policy mora_verified_student on public.%I as restrictive
      for all to authenticated
      using ((select mora_private.uom_verification_status()->>'verified') = 'true')
      with check ((select mora_private.uom_verification_status()->>'verified') = 'true')$policy$, t);
    execute format('create trigger require_verified_student before insert or update or delete on public.%I
      for each statement execute function mora_private.require_verified_student()', t);
  end loop;
end $$;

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

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 1));
  select * into v_existing from mora_private.uom_verification_codes where user_id = p_user_id for update;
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
        return jsonb_build_object('ok', false, 'code', 'RATE_LIMITED', 'retryAfter', greatest(1, ceil(extract(epoch from (v_existing.window_started_at + interval '1 hour' - v_now)))::integer));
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

  select * into v_row from mora_private.uom_verification_codes where user_id = p_user_id for update;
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

  perform pg_advisory_xact_lock(hashtextextended(v_email, 0));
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

  select batch into v_batch from public.student_intakes where user_id=p_user_id;
  return jsonb_build_object('ok', true, 'verified', true, 'uomEmail', v_email, 'batch', v_batch);
end;
$$;
revoke all on function mora_private.uom_verification_verify_code(uuid, text, text, integer) from public, anon, authenticated, service_role;
grant execute on function mora_private.uom_verification_verify_code(uuid, text, text, integer) to service_role;

-- Invalidate only the failed send. Keep a short retry delay to bound outages.
create function mora_private.release_failed_uom_code(p_user_id uuid, p_code_hash text)
returns void language sql security definer set search_path='' as $$
  update mora_private.uom_verification_codes
     set expires_at=now(), last_sent_at=now()-interval '35 seconds',
         sent_count=greatest(0,sent_count-1)
   where user_id=p_user_id and code_hash=p_code_hash and expires_at>now()
$$;
create function public.release_failed_uom_code(p_user_id uuid, p_code_hash text)
returns void language sql security invoker set search_path='' as $$
  select mora_private.release_failed_uom_code(p_user_id,p_code_hash)
$$;
revoke all on function mora_private.release_failed_uom_code(uuid,text), public.release_failed_uom_code(uuid,text) from public,anon,authenticated;
grant execute on function mora_private.release_failed_uom_code(uuid,text), public.release_failed_uom_code(uuid,text) to service_role;
-- Personal review RPCs run as the function owner and need an explicit read check.
create or replace function mora_private.load_v2_attempt_review(p_session_id uuid, p_offset integer, p_limit integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  session_data jsonb;
  answers jsonb;
  answer_total integer;
begin
  if (mora_private.uom_verification_status()->>'verified') is distinct from 'true'
  then raise exception 'UNIVERSITY_VERIFICATION_REQUIRED' using errcode='42501'; end if;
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


create or replace function mora_private.get_regraded_attempts(p_refs jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if (mora_private.uom_verification_status()->>'verified') is distinct from 'true'
  then raise exception 'UNIVERSITY_VERIFICATION_REQUIRED' using errcode='42501'; end if;
 if auth.uid() is null or jsonb_typeof(p_refs) is distinct from 'array'
  or jsonb_array_length(p_refs)>5000 or octet_length(p_refs::text)>1048576
  then raise exception 'GRADING_INVALID_INPUT'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('session_id',g.session_id,'kind',g.kind,
  'module_key',g.module_key,'automatic_correct',g.automatic_correct,'automatic_total',g.automatic_total,
  'manual_total',g.manual_total,'manual_completed',g.manual_completed,'received_at',g.received_at))
  from public.regraded_attempts g where g.user_id=auth.uid() and exists(
   select 1 from jsonb_array_elements(p_refs) r where r->>'kind'=g.kind and r->>'sessionId'=g.session_id::text)), '[]'::jsonb);
end $$;

commit;
