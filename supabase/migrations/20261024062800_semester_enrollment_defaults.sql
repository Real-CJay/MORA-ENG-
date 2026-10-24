-- Owner-approved semester selection and removable automatic module defaults.
-- Local source only; hosted application requires separate authorization.
begin;

alter table public.curriculum_placements add column auto_enroll boolean not null default false;

-- Keep the existing revision-aware, admin-only curriculum write path.
alter function mora_private.curriculum_write_structure(text,text,text,jsonb,bigint)
 rename to curriculum_write_structure_before_auto_enroll;
revoke all on function mora_private.curriculum_write_structure_before_auto_enroll(text,text,text,jsonb,bigint)
 from public,anon,authenticated;
create function mora_private.curriculum_write_structure(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint)
returns bigint language plpgsql security definer set search_path='' as $$
declare next_revision bigint;
begin
 if not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
 if p_patch ? 'auto_enroll' then
  if p_entity<>'placements' or p_action not in ('create','update')
   or jsonb_typeof(p_patch->'auto_enroll') is distinct from 'boolean'
  then raise exception 'INVALID_CATALOG_WRITE'; end if;
  next_revision:=mora_private.curriculum_write_structure_before_auto_enroll(p_entity,p_action,p_id,p_patch-'auto_enroll',p_revision);
  update public.curriculum_placements set auto_enroll=(p_patch->>'auto_enroll')::boolean where id=p_id;
  return next_revision;
 end if;
 return mora_private.curriculum_write_structure_before_auto_enroll(p_entity,p_action,p_id,p_patch,p_revision);
end $$;
revoke all on function mora_private.curriculum_write_structure(text,text,text,jsonb,bigint) from public,anon,authenticated;

create table public.user_semester_enrollments (
 user_id uuid not null references auth.users(id) on delete cascade,
 semester_id text not null references public.curriculum_semesters(id),
 department_id text,
 stream_id text,
 enrolled_at timestamptz not null default now(),
 primary key(user_id,semester_id),
 foreign key(department_id,semester_id) references public.curriculum_departments(id,semester_id),
 foreign key(stream_id,department_id) references public.curriculum_streams(id,department_id),
 check(stream_id is null or department_id is not null)
);
create index user_semester_enrollments_semester_idx on public.user_semester_enrollments(semester_id);
create index user_semester_enrollments_department_idx on public.user_semester_enrollments(department_id,semester_id) where department_id is not null;
create index user_semester_enrollments_stream_idx on public.user_semester_enrollments(stream_id,department_id) where stream_id is not null;
alter table public.user_semester_enrollments enable row level security;
revoke all on public.user_semester_enrollments from public,anon,authenticated;
grant select,insert,delete on public.user_semester_enrollments to authenticated;
create policy semester_read_own on public.user_semester_enrollments for select to authenticated
 using((select auth.uid())=user_id);
create policy semester_delete_own on public.user_semester_enrollments for delete to authenticated
 using((select auth.uid())=user_id);
create policy semester_insert_own_published on public.user_semester_enrollments for insert to authenticated
 with check((select auth.uid())=user_id
 and exists(select 1 from public.curriculum_semesters se where se.id=semester_id and se.status='published')
 and (department_id is null or exists(
  select 1 from public.curriculum_departments d
  left join public.curriculum_department_identities di on di.id=d.identity_id
  where d.id=department_id and d.semester_id=user_semester_enrollments.semester_id and d.status='published'
   and (d.identity_id is null or di.status='published')))
 and (stream_id is null or exists(
  select 1 from public.curriculum_streams st
  left join public.curriculum_stream_identities si on si.id=st.identity_id
  where st.id=stream_id and st.department_id=user_semester_enrollments.department_id and st.status='published'
   and (st.identity_id is null or si.status='published'))));

-- One transaction: a new semester membership plus its applicable defaults.
-- Repeated joins do not reapply defaults removed by the student.
create function public.enroll_semester(p_semester_id text,p_expected_user_id uuid,p_department_id text default null,p_stream_id text default null)
returns void language plpgsql security invoker set search_path='' as $$
declare actor uuid:=(select auth.uid()); joined text; existing public.user_semester_enrollments;
begin
 if actor is null or actor is distinct from p_expected_user_id then raise exception 'SIGN_IN_REQUIRED' using errcode='42501'; end if;
 insert into public.user_semester_enrollments(user_id,semester_id,department_id,stream_id)
 values(actor,p_semester_id,p_department_id,p_stream_id)
 on conflict(user_id,semester_id) do nothing returning semester_id into joined;
 if joined is null then
  select * into existing from public.user_semester_enrollments where user_id=actor and semester_id=p_semester_id;
  if existing.department_id is distinct from p_department_id or existing.stream_id is distinct from p_stream_id
   then raise exception 'SEMESTER_ALREADY_JOINED'; end if;
  return;
 end if;
 insert into public.user_module_enrollments(user_id,module_id)
 select distinct actor,p.module_id from public.curriculum_placements p
 join public.curriculum_modules m on m.id=p.module_id
 join public.curriculum_semesters se on se.id=p.semester_id
 left join public.curriculum_departments d on d.id=p.department_id
 left join public.curriculum_department_identities di on di.id=d.identity_id
 left join public.curriculum_streams st on st.id=p.stream_id
 left join public.curriculum_stream_identities si on si.id=st.identity_id
 where p.semester_id=p_semester_id and p.auto_enroll
  and (p.department_id is null or p.department_id=p_department_id)
  and (p.stream_id is null or p.stream_id=p_stream_id)
  and p.status='published' and m.status='published' and se.status='published'
  and (m.department_identity_id is null or (d.identity_id=m.department_identity_id and di.status='published'))
  and (p.department_id is null or (d.status='published' and (d.identity_id is null or di.status='published')))
  and (p.stream_id is null or (st.status='published' and (st.identity_id is null or si.status='published')))
 on conflict(user_id,module_id) do nothing;
end $$;
revoke all on function public.enroll_semester(text,uuid,text,text) from public,anon,authenticated;
grant execute on function public.enroll_semester(text,uuid,text,text) to authenticated;

-- No live defaults, existing enrollments, question IDs or progress are changed.
update public.curriculum_revision set revision=revision+1 where singleton;
notify pgrst,'reload schema';
commit;
