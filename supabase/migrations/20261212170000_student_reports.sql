begin;

-- Private in-app student bug / wrong-answer / suggestion reports.
-- Verified UoM undergraduates can submit via submit_student_report (rate-limited);
-- only admins can list reports via admin_list_student_reports.

create table if not exists mora_private.student_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('wrong_answer', 'bug', 'suggestion')),
  message text not null check (char_length(message) between 5 and 1500),
  route_path text not null default '' check (char_length(route_path) <= 200),
  module_key text not null default '' check (char_length(module_key) <= 120),
  app_version text not null default '' check (char_length(app_version) <= 40),
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

create index if not exists student_reports_user_created_idx
  on mora_private.student_reports (user_id, created_at desc);

create index if not exists student_reports_status_created_idx
  on mora_private.student_reports (status, created_at desc);

alter table mora_private.student_reports enable row level security;
revoke all on mora_private.student_reports from public, anon, authenticated, service_role;

create or replace function mora_private.submit_student_report(
  p_category text,
  p_message text,
  p_route_path text default '',
  p_module_key text default '',
  p_app_version text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_cat text := lower(btrim(coalesce(p_category, '')));
  v_msg text := btrim(coalesce(p_message, ''));
  v_route text := left(btrim(coalesce(p_route_path, '')), 200);
  v_module text := left(btrim(coalesce(p_module_key, '')), 120);
  v_ver text := left(btrim(coalesce(p_app_version, '')), 40);
  v_now timestamptz := now();
  v_last timestamptz;
  v_hour_count integer;
  v_id uuid;
begin
  if v_uid is null or not exists (select 1 from auth.users u where u.id = v_uid and not u.is_anonymous) then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;

  if (mora_private.uom_verification_status()->>'verified') is distinct from 'true' then
    raise exception 'UNIVERSITY_VERIFICATION_REQUIRED' using errcode = '42501';
  end if;

  if v_cat not in ('wrong_answer', 'bug', 'suggestion') then
    raise exception 'INVALID_REPORT_CATEGORY' using errcode = '22023';
  end if;

  if char_length(v_msg) < 5 or char_length(v_msg) > 1500 then
    raise exception 'INVALID_REPORT_MESSAGE' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_uid::text, 7));

  select max(r.created_at), count(*)
    into v_last, v_hour_count
    from mora_private.student_reports r
   where r.user_id = v_uid
     and r.created_at > v_now - interval '1 hour';

  if v_last is not null and v_now - v_last < interval '60 seconds' then
    return jsonb_build_object(
      'ok', false,
      'code', 'REPORT_COOLDOWN',
      'retryAfter', greatest(1, ceil(extract(epoch from (v_last + interval '60 seconds' - v_now)))::integer)
    );
  end if;

  if coalesce(v_hour_count, 0) >= 5 then
    return jsonb_build_object('ok', false, 'code', 'REPORT_RATE_LIMITED');
  end if;

  insert into mora_private.student_reports (user_id, category, message, route_path, module_key, app_version)
  values (v_uid, v_cat, v_msg, v_route, v_module, v_ver)
  returning id into v_id;

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

revoke all on function mora_private.submit_student_report(text, text, text, text, text) from public, anon, authenticated, service_role;
grant execute on function mora_private.submit_student_report(text, text, text, text, text) to authenticated;

create or replace function public.submit_student_report(
  p_category text,
  p_message text,
  p_route_path text default '',
  p_module_key text default '',
  p_app_version text default ''
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.submit_student_report(p_category, p_message, p_route_path, p_module_key, p_app_version);
$$;

revoke all on function public.submit_student_report(text, text, text, text, text) from public, anon, authenticated, service_role;
grant execute on function public.submit_student_report(text, text, text, text, text) to authenticated;

create or replace function mora_private.admin_list_student_reports(p_limit integer default 50)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer := greatest(1, least(coalesce(p_limit, 50), 200));
begin
  perform mora_private.require_admin_session();
  return coalesce(
    (
      select jsonb_agg(
        jsonb_build_object(
          'id', r.id,
          'displayName', coalesce(nullif(btrim(up.display_name), ''), 'Student'),
          'category', r.category,
          'message', r.message,
          'routePath', r.route_path,
          'moduleKey', r.module_key,
          'appVersion', r.app_version,
          'status', r.status,
          'createdAt', r.created_at
        )
        order by r.created_at desc
      )
      from (
        select * from mora_private.student_reports order by created_at desc limit v_limit
      ) r
      left join public.user_profiles up on up.id = r.user_id
    ),
    '[]'::jsonb
  );
end;
$$;

revoke all on function mora_private.admin_list_student_reports(integer) from public, anon, authenticated, service_role;
grant execute on function mora_private.admin_list_student_reports(integer) to authenticated;

create or replace function public.admin_list_student_reports(p_limit integer default 50)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.admin_list_student_reports(p_limit);
$$;

revoke all on function public.admin_list_student_reports(integer) from public, anon, authenticated, service_role;
grant execute on function public.admin_list_student_reports(integer) to authenticated;

notify pgrst, 'reload schema';

commit;
