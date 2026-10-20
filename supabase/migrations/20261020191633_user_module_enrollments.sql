-- Stage 13.2: account-owned module selection, separate from progress and access.
-- Local migration only. Apply to hosted Supabase in a separately authorized rollout.
begin;

create table public.user_module_enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  module_id text not null references public.curriculum_modules(id),
  enrolled_at timestamptz not null default now(),
  primary key (user_id, module_id)
);

alter table public.user_module_enrollments enable row level security;
revoke all on public.user_module_enrollments from public, anon, authenticated;
grant select, insert, delete on public.user_module_enrollments to authenticated;

create policy enrollment_read_own on public.user_module_enrollments
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- A module can be selected through any published placement. Check the complete
-- published ancestry even for an admin account, which can read draft rows.
create policy enrollment_insert_own_published on public.user_module_enrollments
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.curriculum_placements p
      join public.curriculum_modules m on m.id = p.module_id
      join public.curriculum_semesters se on se.id = p.semester_id
      left join public.curriculum_departments d on d.id = p.department_id
      left join public.curriculum_department_identities di on di.id = d.identity_id
      left join public.curriculum_streams st on st.id = p.stream_id
      left join public.curriculum_stream_identities si on si.id = st.identity_id
      where p.module_id = user_module_enrollments.module_id
        and p.status = 'published' and m.status = 'published' and se.status = 'published'
        and (m.department_identity_id is null or
          (d.identity_id = m.department_identity_id and di.status = 'published'))
        and (p.department_id is null or
          (d.status = 'published' and (d.identity_id is null or di.status = 'published')))
        and (p.stream_id is null or
          (st.status = 'published' and (st.identity_id is null or si.status = 'published')))
    )
  );

-- Removing a selection stays possible after the curriculum is archived.
-- No policy or grant permits changing the owner or module of an existing row.
create policy enrollment_delete_own on public.user_module_enrollments
  for delete to authenticated
  using ((select auth.uid()) = user_id);

notify pgrst, 'reload schema';
commit;
