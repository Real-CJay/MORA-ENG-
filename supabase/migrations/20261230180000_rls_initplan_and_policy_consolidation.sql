-- Option B: Eliminate 37 auth_rls_initplan warnings, 55 multiple_permissive_policies warnings,
-- and 2 duplicate indexes while preserving every RESTRICTIVE policy (mora_verified_student,
-- admin_mfa_*) and every table-level security boundary.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

-- 1. public.answer_history (consolidate 7 duplicate permissive policies -> 4 single authenticated policies)
do $$
begin
  if to_regclass('public.answer_history') is not null then
    drop policy if exists "Users can read own answer history" on public.answer_history;
    drop policy if exists "answer history own read" on public.answer_history;
    drop policy if exists "Users can insert own answer history" on public.answer_history;
    drop policy if exists "answer history own insert" on public.answer_history;
    drop policy if exists "Users can update own answer history" on public.answer_history;
    drop policy if exists "answer history own update" on public.answer_history;
    drop policy if exists "Users can delete own answer history" on public.answer_history;
    drop policy if exists "answer history own delete" on public.answer_history;

    create policy "answer history own read"
      on public.answer_history for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "answer history own insert"
      on public.answer_history for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "answer history own update"
      on public.answer_history for update to authenticated
      using (user_id = (select auth.uid()))
      with check (user_id = (select auth.uid()));

    create policy "answer history own delete"
      on public.answer_history for delete to authenticated
      using (user_id = (select auth.uid()));
  end if;
end $$;

-- 2. public.quiz_sessions (consolidate 4 duplicate permissive policies -> 2 + drop duplicate index)
do $$
begin
  if to_regclass('public.quiz_sessions') is not null then
    drop policy if exists "Users can read own sessions" on public.quiz_sessions;
    drop policy if exists "quiz sessions own read" on public.quiz_sessions;
    drop policy if exists "Users can insert own sessions" on public.quiz_sessions;
    drop policy if exists "quiz sessions own insert" on public.quiz_sessions;

    create policy "quiz sessions own read"
      on public.quiz_sessions for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "quiz sessions own insert"
      on public.quiz_sessions for insert to authenticated
      with check (user_id = (select auth.uid()));

    if to_regclass('public.idx_quiz_sessions_user_completed') is not null then
      drop index if exists public.quiz_sessions_user;
    end if;
  end if;
end $$;

-- 3. public.question_performance (consolidate 6 duplicate permissive policies -> 3 + drop duplicate index)
do $$
begin
  if to_regclass('public.question_performance') is not null then
    drop policy if exists "Users can read own performance" on public.question_performance;
    drop policy if exists "question performance own read" on public.question_performance;
    drop policy if exists "Users can insert own performance" on public.question_performance;
    drop policy if exists "question performance own insert" on public.question_performance;
    drop policy if exists "Users can update own performance" on public.question_performance;
    drop policy if exists "question performance own update" on public.question_performance;

    create policy "question performance own read"
      on public.question_performance for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "question performance own insert"
      on public.question_performance for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "question performance own update"
      on public.question_performance for update to authenticated
      using (user_id = (select auth.uid()))
      with check (user_id = (select auth.uid()));

    if to_regclass('public.idx_question_performance_user_subject') is not null then
      drop index if exists public.question_perf_user_subject;
    end if;
  end if;
end $$;

-- 4. public.user_achievements (3 policies -> initplan-safe authenticated)
do $$
begin
  if to_regclass('public.user_achievements') is not null then
    drop policy if exists "achievements own read" on public.user_achievements;
    drop policy if exists "achievements own write" on public.user_achievements;
    drop policy if exists "achievements own update" on public.user_achievements;

    create policy "achievements own read"
      on public.user_achievements for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "achievements own write"
      on public.user_achievements for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "achievements own update"
      on public.user_achievements for update to authenticated
      using (user_id = (select auth.uid()))
      with check (user_id = (select auth.uid()));
  end if;
end $$;

-- 5. public.user_daily_activity (3 policies -> initplan-safe authenticated)
do $$
begin
  if to_regclass('public.user_daily_activity') is not null then
    drop policy if exists "daily own read" on public.user_daily_activity;
    drop policy if exists "daily own write" on public.user_daily_activity;
    drop policy if exists "daily own update" on public.user_daily_activity;

    create policy "daily own read"
      on public.user_daily_activity for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "daily own write"
      on public.user_daily_activity for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "daily own update"
      on public.user_daily_activity for update to authenticated
      using (user_id = (select auth.uid()))
      with check (user_id = (select auth.uid()));
  end if;
end $$;

-- 6. public.user_flags (3 policies -> initplan-safe authenticated)
do $$
begin
  if to_regclass('public.user_flags') is not null then
    drop policy if exists "flags own select" on public.user_flags;
    drop policy if exists "flags own insert" on public.user_flags;
    drop policy if exists "flags own delete" on public.user_flags;

    create policy "flags own select"
      on public.user_flags for select to authenticated
      using (user_id = (select auth.uid()));

    create policy "flags own insert"
      on public.user_flags for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "flags own delete"
      on public.user_flags for delete to authenticated
      using (user_id = (select auth.uid()));
  end if;
end $$;

-- 7. public.user_profiles (3 policies -> initplan-safe; preserve anon public_profile read & is_admin=false guard)
do $$
begin
  if to_regclass('public.user_profiles') is not null then
    drop policy if exists "profiles insert own" on public.user_profiles;
    drop policy if exists "profiles readable when public or own" on public.user_profiles;
    drop policy if exists "profiles update own" on public.user_profiles;

    create policy "profiles insert own"
      on public.user_profiles for insert to authenticated
      with check ((id = (select auth.uid())) and (coalesce(is_admin, false) = false));

    create policy "profiles readable when public or own"
      on public.user_profiles for select to anon, authenticated
      using ((id = (select auth.uid())) or (public_profile = true));

    create policy "profiles update own"
      on public.user_profiles for update to authenticated
      using (id = (select auth.uid()))
      with check (id = (select auth.uid()));
  end if;
end $$;

-- 8. public.profiles (legacy table: 2 policies -> initplan-safe authenticated with WITH CHECK)
do $$
begin
  if to_regclass('public.profiles') is not null then
    drop policy if exists "Users can view own profile" on public.profiles;
    drop policy if exists "Users can update own profile" on public.profiles;

    create policy "Users can view own profile"
      on public.profiles for select to authenticated
      using ((select auth.uid()) = id);

    create policy "Users can update own profile"
      on public.profiles for update to authenticated
      using ((select auth.uid()) = id)
      with check ((select auth.uid()) = id);
  end if;
end $$;

-- 9. public.guest_quiz_sessions (preserve guest anonymous insert; fix linked user read)
do $$
begin
  if to_regclass('public.guest_quiz_sessions') is not null then
    drop policy if exists "guest sessions linked user read" on public.guest_quiz_sessions;

    create policy "guest sessions linked user read"
      on public.guest_quiz_sessions for select to authenticated
      using (user_id = (select auth.uid()));
  end if;
end $$;

-- 10. public.app_settings (replace FOR ALL "settings admin write" with explicit INSERT/UPDATE/DELETE
-- so it never overlaps with "settings public read"; RESTRICTIVE admin_mfa_* policies remain intact)
do $$
begin
  if to_regclass('public.app_settings') is not null then
    drop policy if exists "settings admin write" on public.app_settings;
    drop policy if exists "settings admin insert" on public.app_settings;
    drop policy if exists "settings admin update" on public.app_settings;
    drop policy if exists "settings admin delete" on public.app_settings;

    create policy "settings admin insert"
      on public.app_settings for insert to authenticated
      with check (coalesce((select up.is_admin from public.user_profiles up where up.id = (select auth.uid())), false));

    create policy "settings admin update"
      on public.app_settings for update to authenticated
      using (coalesce((select up.is_admin from public.user_profiles up where up.id = (select auth.uid())), false))
      with check (coalesce((select up.is_admin from public.user_profiles up where up.id = (select auth.uid())), false));

    create policy "settings admin delete"
      on public.app_settings for delete to authenticated
      using (coalesce((select up.is_admin from public.user_profiles up where up.id = (select auth.uid())), false));
  end if;
end $$;

-- 11. public.question_reports (merge read_own + admin_read into single SELECT policy; keep
-- question_reports_insert_guest and RESTRICTIVE admin_mfa_read/admin_mfa_update intact)
do $$
begin
  if to_regclass('public.question_reports') is not null then
    drop policy if exists "question_reports_insert_authenticated" on public.question_reports;
    drop policy if exists "question_reports_read_own" on public.question_reports;
    drop policy if exists "question_reports_admin_read" on public.question_reports;
    drop policy if exists "question_reports_select_own_or_admin" on public.question_reports;
    drop policy if exists "question_reports_admin_update" on public.question_reports;

    create policy "question_reports_insert_authenticated"
      on public.question_reports for insert to authenticated
      with check (user_id = (select auth.uid()));

    create policy "question_reports_select_own_or_admin"
      on public.question_reports for select to authenticated
      using (
        (user_id = (select auth.uid()))
        or exists (
          select 1 from public.user_profiles p
          where p.id = (select auth.uid()) and coalesce(p.is_admin, false) = true
        )
      );

    create policy "question_reports_admin_update"
      on public.question_reports for update to authenticated
      using (
        exists (
          select 1 from public.user_profiles p
          where p.id = (select auth.uid()) and coalesce(p.is_admin, false) = true
        )
      )
      with check (
        exists (
          select 1 from public.user_profiles p
          where p.id = (select auth.uid()) and coalesce(p.is_admin, false) = true
        )
      );
  end if;
end $$;

commit;
