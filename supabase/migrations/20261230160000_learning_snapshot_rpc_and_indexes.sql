-- Stage 3b: RLS-safe single-round-trip learning snapshot RPC + hot composite indexes.
-- Strictly SECURITY INVOKER so native Postgres RLS enforces per-user ownership on
-- every table without privilege escalation. Does not alter existing RLS policies,
-- storage keys, grading rules, or outbox receipts.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

-- Composite owner-scoped indexes for hot learning, history, flag, and delivery joins.
do $$
begin
  if to_regclass('public.quiz_sessions') is not null then
    execute 'create index if not exists idx_quiz_sessions_user_completed on public.quiz_sessions (user_id, completed_at desc)';
  end if;
  if to_regclass('public.answer_history') is not null then
    execute 'create index if not exists idx_answer_history_user_answered on public.answer_history (user_id, answered_at desc)';
  end if;
  if to_regclass('public.user_flags') is not null then
    execute 'create index if not exists idx_user_flags_user_subject on public.user_flags (user_id, subject)';
  end if;
  if to_regclass('public.v2_answer_history') is not null then
    execute 'create index if not exists idx_v2_answer_history_user_module_answered on public.v2_answer_history (user_id, module_key, answered_at desc)';
  end if;
  if to_regclass('public.v2_quiz_sessions') is not null then
    execute 'create index if not exists idx_v2_quiz_sessions_user_module_completed on public.v2_quiz_sessions (user_id, module_key, completed_at desc)';
  end if;
  if to_regclass('public.curriculum_placements') is not null then
    execute 'create index if not exists idx_curriculum_placements_dept_sem on public.curriculum_placements (department_id, semester_id)';
    execute 'create index if not exists idx_curriculum_placements_stream_dept on public.curriculum_placements (stream_id, department_id)';
  end if;
end $$;

create or replace function public.get_learning_snapshot_bundle()
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_has_progress_op boolean := false;
  v_sessions jsonb := '[]'::jsonb;
  v_perf jsonb := '[]'::jsonb;
  v_answers jsonb := '[]'::jsonb;
  v_achievements jsonb := '[]'::jsonb;
  v_v2_sessions jsonb := '[]'::jsonb;
begin
  if v_uid is null then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;

  -- Preserve progress_operation_id when present so MoraRegrading.overlay matches legacy sessions.
  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name = 'quiz_sessions'
      and column_name = 'progress_operation_id'
  ) into v_has_progress_op;

  if v_has_progress_op then
    execute $q$
      select coalesce(jsonb_agg(row_data), '[]'::jsonb)
      from (
        select jsonb_build_object(
          'subject', s.subject,
          'app_mode', s.app_mode,
          'score', s.score,
          'total', s.total,
          'time_taken', s.time_taken,
          'completed_at', s.completed_at,
          'progress_operation_id', s.progress_operation_id
        ) as row_data
        from public.quiz_sessions s
        where s.user_id = $1
        order by s.completed_at desc nulls last
        limit 5000
      ) sub
    $q$ into v_sessions using v_uid;
  else
    select coalesce(jsonb_agg(row_data), '[]'::jsonb)
    into v_sessions
    from (
      select jsonb_build_object(
        'subject', s.subject,
        'app_mode', s.app_mode,
        'score', s.score,
        'total', s.total,
        'time_taken', s.time_taken,
        'completed_at', s.completed_at
      ) as row_data
      from public.quiz_sessions s
      where s.user_id = v_uid
      order by s.completed_at desc nulls last
      limit 5000
    ) sub;
  end if;

  select coalesce(jsonb_agg(row_data), '[]'::jsonb)
  into v_perf
  from (
    select jsonb_build_object(
      'subject', p.subject,
      'question_id', p.question_id,
      'correct_count', p.correct_count,
      'incorrect_count', p.incorrect_count
    ) as row_data
    from public.question_performance p
    where p.user_id = v_uid
    limit 20000
  ) sub;

  select coalesce(jsonb_agg(row_data), '[]'::jsonb)
  into v_answers
  from (
    select jsonb_build_object(
      'subject', a.subject,
      'question_id', a.question_id,
      'selected', a.selected,
      'correct', a.correct,
      'answered_at', a.answered_at
    ) as row_data
    from public.answer_history a
    where a.user_id = v_uid
    order by a.answered_at desc nulls last
    limit 25
  ) sub;

  if to_regclass('public.user_achievements') is not null then
    execute $q$
      select coalesce(jsonb_agg(jsonb_build_object(
        'achievement_id', ua.achievement_id,
        'progress', ua.progress,
        'unlocked_at', ua.unlocked_at
      )), '[]'::jsonb)
      from public.user_achievements ua
      where ua.user_id = $1
    $q$ into v_achievements using v_uid;
  end if;

  if to_regclass('public.v2_quiz_sessions') is not null then
    execute $q$
      select coalesce(jsonb_agg(row_data), '[]'::jsonb)
      from (
        select jsonb_build_object(
          'operation_id', v.operation_id,
          'module_key', v.module_key,
          'app_mode', v.app_mode,
          'client_automatic_correct', v.client_automatic_correct,
          'client_automatic_total', v.client_automatic_total,
          'manual_total', v.manual_total,
          'manual_completed', v.manual_completed,
          'time_taken', v.time_taken,
          'completed_at', v.completed_at
        ) as row_data
        from public.v2_quiz_sessions v
        where v.user_id = $1
        order by v.completed_at desc nulls last
        limit 5000
      ) sub
    $q$ into v_v2_sessions using v_uid;
  end if;

  return jsonb_build_object(
    'sessions', coalesce(v_sessions, '[]'::jsonb),
    'performance', coalesce(v_perf, '[]'::jsonb),
    'recentAnswers', coalesce(v_answers, '[]'::jsonb),
    'achievements', coalesce(v_achievements, '[]'::jsonb),
    'v2Sessions', coalesce(v_v2_sessions, '[]'::jsonb)
  );
end;
$$;

revoke all on function public.get_learning_snapshot_bundle() from public, anon, authenticated;
grant execute on function public.get_learning_snapshot_bundle() to authenticated;

commit;
