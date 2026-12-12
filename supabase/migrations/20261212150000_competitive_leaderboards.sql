begin;

-- Competitive Batch League and Semester All-Time leaderboards.
-- Combines legacy quiz_sessions and published v2_quiz_sessions (automatic questions only),
-- respects user_profiles.leaderboard_visible opt-in, enforces university verification,
-- and never exposes other students' user_id UUIDs.

create or replace function mora_private.get_competitive_leaderboard(
  p_scope text default 'batch',
  p_metric text default 'overall',
  p_semester_id text default null,
  p_limit integer default 25
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_scope text := lower(btrim(coalesce(p_scope, 'batch')));
  v_metric text := lower(btrim(coalesce(p_metric, 'overall')));
  v_limit integer := greatest(1, least(coalesce(p_limit, 25), 50));
  v_min_q integer;
  v_caller_batch smallint := null;
  v_caller_visible boolean := false;
  v_semester_id text := nullif(btrim(coalesce(p_semester_id, '')), '');
  v_semesters jsonb := '[]'::jsonb;
  v_entries jsonb := '[]'::jsonb;
  v_viewer jsonb := null;
  v_total_ranked integer := 0;
  v_viewer_qs integer := 0;
begin
  if v_uid is null then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;

  if (mora_private.uom_verification_status()->>'verified') is distinct from 'true' then
    raise exception 'UNIVERSITY_VERIFICATION_REQUIRED' using errcode = '42501';
  end if;

  if v_scope not in ('batch', 'semester') then
    raise exception 'INVALID_LEADERBOARD_SCOPE' using errcode = '22023';
  end if;

  if v_metric not in ('overall', 'paper', 'active') then
    raise exception 'INVALID_LEADERBOARD_METRIC' using errcode = '22023';
  end if;

  v_min_q := case when v_metric = 'active' then 1 else 10 end;

  select si.batch into v_caller_batch
    from public.student_intakes si
   where si.user_id = v_uid;

  select coalesce(up.leaderboard_visible, false) into v_caller_visible
    from public.user_profiles up
   where up.id = v_uid;

  if to_regclass('public.curriculum_semesters') is not null then
    select coalesce(
      jsonb_agg(jsonb_build_object('id', s.id, 'label', s.label) order by s.sort_order, s.id),
      '[]'::jsonb
    )
      into v_semesters
      from public.curriculum_semesters s
     where s.status = 'published';
  end if;

  if jsonb_array_length(v_semesters) = 0 then
    v_semesters := jsonb_build_array(jsonb_build_object('id', 'sem1', 'label', 'Semester 1'));
  end if;

  if v_scope = 'semester' then
    if v_semester_id is null then
      if to_regclass('public.user_semester_enrollments') is not null then
        select e.semester_id into v_semester_id
          from public.user_semester_enrollments e
         where e.user_id = v_uid
         order by e.enrolled_at desc
         limit 1;
      end if;
      if v_semester_id is null then
        v_semester_id := v_semesters -> 0 ->> 'id';
      end if;
    end if;
  end if;

  if v_scope = 'batch' and v_caller_batch is null then
    return jsonb_build_object(
      'ok', true,
      'scope', v_scope,
      'metric', v_metric,
      'batch', null,
      'semesterId', null,
      'semesters', v_semesters,
      'needsBatch', true,
      'viewerVisible', coalesce(v_caller_visible, false),
      'minQuestions', v_min_q,
      'totalRanked', 0,
      'entries', '[]'::jsonb,
      'viewer', null
    );
  end if;

  with semester_modules as (
    select distinct p.module_id as module_key
      from public.curriculum_placements p
     where v_scope = 'semester'
       and p.semester_id = v_semester_id
       and p.status = 'published'
    union
    select unnest(array['fluid','materials','math','mechanics'])
     where v_scope = 'semester'
       and v_semester_id = 'sem1'
       and not exists (
         select 1 from public.curriculum_placements p
          where p.semester_id = 'sem1' and p.status = 'published'
       )
  ),
  raw_sessions as (
    select
      qs.user_id,
      qs.subject as module_key,
      qs.app_mode,
      greatest(0, coalesce(qs.score, 0))::bigint as correct_count,
      greatest(0, coalesce(qs.total, 0))::bigint as total_count
    from public.quiz_sessions qs
    where coalesce(qs.total, 0) > 0
    union all
    select
      v2.user_id,
      v2.module_key,
      v2.app_mode,
      greatest(0, coalesce(v2.client_automatic_correct, 0))::bigint as correct_count,
      greatest(0, coalesce(v2.client_automatic_total, 0))::bigint as total_count
    from public.v2_quiz_sessions v2
    where coalesce(v2.client_automatic_total, 0) > 0
  ),
  scoped_sessions as (
    select rs.*
      from raw_sessions rs
     where (v_metric <> 'paper' or rs.app_mode in ('pastpaper', 'fullpaper', 'exam'))
       and (
         v_scope = 'batch'
         or exists (select 1 from semester_modules sm where sm.module_key = rs.module_key)
       )
  ),
  viewer_raw as (
    select coalesce(sum(ss.total_count), 0)::integer as qs
      from scoped_sessions ss
     where ss.user_id = v_uid
  ),
  aggregated as (
    select
      ss.user_id,
      coalesce(nullif(btrim(up.display_name), ''), 'Student') as display_name,
      si.batch,
      up.avatar_style,
      up.avatar_icon,
      up.avatar_color,
      up.avatar_bg,
      up.avatar_url,
      count(*)::integer as quizzes_completed,
      sum(ss.total_count)::integer as questions_answered,
      round((sum(ss.correct_count)::numeric / nullif(sum(ss.total_count)::numeric, 0)) * 100.0, 1) as accuracy
    from scoped_sessions ss
    join public.user_profiles up on up.id = ss.user_id
    left join public.student_intakes si on si.user_id = ss.user_id
    where up.leaderboard_visible = true
      and (v_scope <> 'batch' or si.batch = v_caller_batch)
    group by
      ss.user_id, up.display_name, si.batch,
      up.avatar_style, up.avatar_icon, up.avatar_color, up.avatar_bg, up.avatar_url
    having sum(ss.total_count) >= v_min_q
  ),
  ranked as (
    select
      row_number() over (
        order by
          case when v_metric = 'active' then a.questions_answered::numeric else a.accuracy end desc,
          case when v_metric = 'active' then a.accuracy else a.questions_answered::numeric end desc,
          a.quizzes_completed desc,
          a.user_id asc
      )::integer as rank,
      a.*
    from aggregated a
  ),
  totals as (
    select count(*)::integer as total_ranked from ranked
  )
  select
    t.total_ranked,
    vr.qs,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'rank', r.rank,
            'isUser', (r.user_id = v_uid),
            'displayName', r.display_name,
            'batch', r.batch,
            'avatarStyle', r.avatar_style,
            'avatarIcon', r.avatar_icon,
            'avatarColor', r.avatar_color,
            'avatarBg', r.avatar_bg,
            'avatarUrl', r.avatar_url,
            'quizzesCompleted', r.quizzes_completed,
            'questionsAnswered', r.questions_answered,
            'accuracy', r.accuracy
          )
          order by r.rank
        )
        from ranked r
        where r.rank <= v_limit
      ),
      '[]'::jsonb
    ),
    (
      select jsonb_build_object(
        'rank', r.rank,
        'isUser', true,
        'displayName', r.display_name,
        'batch', r.batch,
        'avatarStyle', r.avatar_style,
        'avatarIcon', r.avatar_icon,
        'avatarColor', r.avatar_color,
        'avatarBg', r.avatar_bg,
        'avatarUrl', r.avatar_url,
        'quizzesCompleted', r.quizzes_completed,
        'questionsAnswered', r.questions_answered,
        'accuracy', r.accuracy,
        'percentile', greatest(1, ceil((r.rank::numeric * 100.0) / nullif(t.total_ranked::numeric, 0))::integer)
      )
      from ranked r
      where r.user_id = v_uid
      limit 1
    )
  into v_total_ranked, v_viewer_qs, v_entries, v_viewer
  from totals t, viewer_raw vr;

  return jsonb_build_object(
    'ok', true,
    'scope', v_scope,
    'metric', v_metric,
    'batch', v_caller_batch,
    'semesterId', case when v_scope = 'semester' then v_semester_id else null end,
    'semesters', v_semesters,
    'needsBatch', false,
    'viewerVisible', coalesce(v_caller_visible, false),
    'minQuestions', v_min_q,
    'viewerQuestions', coalesce(v_viewer_qs, 0),
    'totalRanked', coalesce(v_total_ranked, 0),
    'entries', coalesce(v_entries, '[]'::jsonb),
    'viewer', v_viewer
  );
end;
$$;

revoke all on function mora_private.get_competitive_leaderboard(text, text, text, integer) from public, anon, authenticated, service_role;
grant execute on function mora_private.get_competitive_leaderboard(text, text, text, integer) to authenticated;

create or replace function public.get_competitive_leaderboard(
  p_scope text default 'batch',
  p_metric text default 'overall',
  p_semester_id text default null,
  p_limit integer default 25
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.get_competitive_leaderboard(p_scope, p_metric, p_semester_id, p_limit);
$$;

revoke all on function public.get_competitive_leaderboard(text, text, text, integer) from public, anon, authenticated, service_role;
grant execute on function public.get_competitive_leaderboard(text, text, text, integer) to authenticated;

notify pgrst, 'reload schema';

commit;
