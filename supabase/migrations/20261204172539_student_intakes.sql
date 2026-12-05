begin;

-- Separate private profile fields from the existing public profile surface.
create table public.student_intakes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  batch smallint not null check (batch between 21 and 24),
  department text
);
alter table public.student_intakes enable row level security;
revoke all on public.student_intakes from public, anon, authenticated;
grant select (user_id, batch, department) on public.student_intakes to authenticated;
create policy student_intakes_owner_read on public.student_intakes
  for select to authenticated using ((select auth.uid()) = user_id);

-- The initial value is a choice by the student. Keep it server-owned thereafter.
create function mora_private.seed_student_intake() returns trigger
language plpgsql security definer set search_path = '' as $$
declare chosen text := new.raw_user_meta_data ->> 'intake_batch';
begin
  if chosen in ('21', '22', '23', '24') and not new.is_anonymous then
    insert into public.student_intakes (user_id, batch) values (new.id, chosen::smallint)
      on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;
revoke all on function mora_private.seed_student_intake() from public, anon, authenticated;
create trigger seed_student_intake after insert on auth.users
  for each row execute function mora_private.seed_student_intake();

create function mora_private.set_student_intake(p_batch integer, p_student uuid) returns integer
language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid();
declare saved integer;
begin
  if actor is null or not exists (select 1 from auth.users u where u.id = actor and not u.is_anonymous) then
    raise exception 'SIGN_IN_REQUIRED' using errcode = '42501';
  end if;
  if p_batch is null or p_batch not between 21 and 24 then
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

create function public.set_student_intake(p_batch integer, p_student uuid default null) returns integer
language sql security invoker set search_path = '' as $$
  select mora_private.set_student_intake(p_batch, p_student);
$$;
revoke all on function public.set_student_intake(integer, uuid) from public, anon, authenticated;
grant execute on function public.set_student_intake(integer, uuid) to authenticated;

commit;
