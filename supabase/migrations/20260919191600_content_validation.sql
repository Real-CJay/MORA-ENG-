-- Stage 12.3.c: Validation schema updates
begin;

alter table mora_private.content_drafts add column diagnostics jsonb;

do $$$ 
declare
  r record;
begin
  for r in (select conname from pg_constraint where conrelid = 'mora_private.content_drafts'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%state%') loop
    execute 'alter table mora_private.content_drafts drop constraint ' || quote_ident(r.conname);
  end loop;
end $$$;

alter table mora_private.content_drafts add constraint content_drafts_state_check check(state in ('draft', 'validated', 'invalid'));

create table public.curriculum_question_ids (
 id text primary key check(id ~ '^[A-Za-z0-9_-]{1,120}$'),
 module_key text not null references public.curriculum_modules(id),
 created_at timestamptz not null default now()
);
alter table public.curriculum_question_ids enable row level security;
revoke all on public.curriculum_question_ids from public,anon,authenticated;
grant select on public.curriculum_question_ids to service_role;

create function mora_private.content_upload_validate_result(p_actor uuid, p_draft_id uuid, p_state text, p_diagnostics jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$$
declare
  draft mora_private.content_drafts;
begin
  if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true) then
    raise exception 'UPLOAD_ADMIN_REQUIRED';
  end if;
  if p_state not in ('validated', 'invalid') then
    raise exception 'UPLOAD_INVALID_STATE';
  end if;
  select * into draft from mora_private.content_drafts where id=p_draft_id and owner_id=p_actor;
  if not found then raise exception 'UPLOAD_NOT_FOUND'; end if;
  
  update mora_private.content_drafts set state=p_state, diagnostics=p_diagnostics where id=p_draft_id returning * into draft;
  return jsonb_build_object('draftId', draft.id, 'state', draft.state, 'diagnostics', draft.diagnostics);
end;
$$$;
revoke all on function mora_private.content_upload_validate_result(uuid, uuid, text, jsonb) from public,anon,authenticated;
grant usage on schema mora_private to service_role;
grant execute on function mora_private.content_upload_validate_result(uuid, uuid, text, jsonb) to service_role;

create function public.content_upload_validate_result(p_actor uuid, p_draft_id uuid, p_state text, p_diagnostics jsonb)
returns jsonb language sql security invoker set search_path = '' as $$$
 select mora_private.content_upload_validate_result(p_actor, p_draft_id, p_state, p_diagnostics);
$$$;
revoke all on function public.content_upload_validate_result(uuid, uuid, text, jsonb) from public,anon,authenticated;
grant execute on function public.content_upload_validate_result(uuid, uuid, text, jsonb) to service_role;

commit;

