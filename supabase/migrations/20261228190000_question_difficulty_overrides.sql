-- Admin-managed live difficulty overrides for published & legacy questions.
-- Stores only content-safe identifiers (module_key, question_id, is_hard) so
-- immutable R2 question packs, grading keys, and student progress stay untouched.
begin;

create table if not exists public.question_difficulty_overrides (
  module_key text not null check (module_key ~ '^[A-Za-z0-9_-]{1,120}$'),
  question_id text not null check (question_id ~ '^[A-Za-z0-9_-]{1,120}$'),
  is_hard boolean not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (module_key, question_id)
);

alter table public.question_difficulty_overrides enable row level security;

revoke all on public.question_difficulty_overrides from public, anon, authenticated, service_role;
grant select on public.question_difficulty_overrides to anon, authenticated, service_role;
grant insert, update, delete on public.question_difficulty_overrides to service_role;

drop policy if exists question_difficulty_overrides_read on public.question_difficulty_overrides;
create policy question_difficulty_overrides_read
  on public.question_difficulty_overrides
  for select
  to anon, authenticated
  using (true);

create or replace function mora_private.set_question_difficulty(
  p_module_key text,
  p_question_id text,
  p_is_hard boolean
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_module_key text := btrim(coalesce(p_module_key, ''));
  v_question_id text := btrim(coalesce(p_question_id, ''));
  v_updated_at timestamptz := now();
begin
  perform mora_private.require_admin_session();

  if v_module_key !~ '^[A-Za-z0-9_-]{1,120}$' then
    raise exception 'INVALID_MODULE_KEY' using errcode = '22023';
  end if;
  if v_question_id !~ '^[A-Za-z0-9_-]{1,120}$' then
    raise exception 'INVALID_QUESTION_ID' using errcode = '22023';
  end if;
  if p_is_hard is null then
    raise exception 'INVALID_DIFFICULTY' using errcode = '22023';
  end if;

  insert into public.question_difficulty_overrides (
    module_key, question_id, is_hard, updated_by, updated_at
  )
  values (
    v_module_key, v_question_id, p_is_hard, auth.uid(), v_updated_at
  )
  on conflict (module_key, question_id) do update set
    is_hard = excluded.is_hard,
    updated_by = excluded.updated_by,
    updated_at = excluded.updated_at;

  return jsonb_build_object(
    'moduleKey', v_module_key,
    'questionId', v_question_id,
    'isHard', p_is_hard,
    'updatedAt', v_updated_at
  );
end;
$$;

revoke all on function mora_private.set_question_difficulty(text, text, boolean) from public, anon, authenticated, service_role;
grant execute on function mora_private.set_question_difficulty(text, text, boolean) to authenticated;

create or replace function public.set_question_difficulty(
  p_module_key text,
  p_question_id text,
  p_is_hard boolean
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select mora_private.set_question_difficulty(p_module_key, p_question_id, p_is_hard);
$$;

revoke all on function public.set_question_difficulty(text, text, boolean) from public, anon, authenticated, service_role;
grant execute on function public.set_question_difficulty(text, text, boolean) to authenticated;

commit;
