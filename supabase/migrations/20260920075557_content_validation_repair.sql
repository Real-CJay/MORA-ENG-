-- Private validation checkpoint. No publication or progress changes.
begin;
alter table mora_private.content_drafts drop constraint content_drafts_state_check;
alter table mora_private.content_drafts add constraint content_drafts_state_check
 check(state in ('draft','validating','validated','invalid'));
alter table mora_private.content_drafts add column validation_token uuid;
alter table mora_private.content_drafts add column manifest_hash text;
-- Old validation did not check the complete contract. Preserve all private
-- files/diagnostics, but require fresh validation before any verified preview.
update mora_private.content_drafts set state='draft' where state in ('validated','invalid');
alter table public.curriculum_question_ids add column scored_hash text;
alter table mora_private.content_uploads drop constraint content_uploads_kind_check;
alter table mora_private.content_uploads add constraint content_uploads_kind_check check(kind in ('pack','image','manifest'));
alter function mora_private.content_upload_manage(uuid,text,jsonb) rename to content_upload_manage_transport;
create function mora_private.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb; previous mora_private.content_uploads;
begin
 if p_action='reserve' and p_payload->>'kind'='manifest' then
  if p_payload->>'filename'<>'manifest.json' or (p_payload->>'bytes')::numeric not between 1 and 262144 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  -- Reuse original ownership/quota checks even for retries.
  result:=mora_private.content_upload_manage_transport(p_actor,'status',jsonb_build_object('draftId',p_payload->>'draftId'));
  if result ? 'error' then return result; end if;
  select * into previous from mora_private.content_uploads where owner_id=p_actor and operation_id=(p_payload->>'operationId')::uuid;
  if found then
   if previous.kind<>'manifest' or previous.draft_id<>(p_payload->>'draftId')::uuid or previous.filename<>p_payload->>'filename' or previous.mime<>p_payload->>'mime' or previous.bytes<>(p_payload->>'bytes')::integer or previous.sha256<>p_payload->>'sha256' then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
   return mora_private.content_upload_manage_transport(p_actor,'slot',jsonb_build_object('uploadId',previous.id));
  end if;
  result:=mora_private.content_upload_manage_transport(p_actor,p_action,jsonb_set(p_payload,'{kind}','"pack"'));
  if result ? 'error' then return result; end if;
  update mora_private.content_uploads set kind='manifest' where id=(result->>'uploadId')::uuid;
  return result || jsonb_build_object('kind','manifest');
 end if;
 return mora_private.content_upload_manage_transport(p_actor,p_action,p_payload);
end; $$;
create or replace function public.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select mora_private.content_upload_manage(p_actor,p_action,p_payload);
$$;
revoke all on function mora_private.content_upload_manage(uuid,text,jsonb),mora_private.content_upload_manage_transport(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function mora_private.content_upload_manage(uuid,text,jsonb) to service_role;

-- Every mutation locks the same parent row as freeze; a prior client read is
-- never the authority. Existing immutable receipts remain readable/retryable.
create function mora_private.guard_content_upload() returns trigger
language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts;
begin
 select * into d from mora_private.content_drafts where id=new.draft_id for update;
 if d.state<>'draft' and (TG_OP='INSERT' or new.state is distinct from old.state) then
  raise exception 'UPLOAD_FROZEN';
 end if;
 if TG_OP='INSERT' and exists(select 1 from mora_private.content_uploads where draft_id=new.draft_id and filename=new.filename) then
  raise exception 'UPLOAD_FILENAME_CONFLICT';
 end if;
 return new;
end; $$;
revoke all on function mora_private.guard_content_upload() from public,anon,authenticated,service_role;
create trigger content_upload_frozen before insert or update on mora_private.content_uploads
 for each row execute function mora_private.guard_content_upload();

create function public.content_upload_freeze(p_actor uuid,p_draft_id uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
begin return mora_private.content_upload_freeze(p_actor,p_draft_id); end; $$;
create function mora_private.content_upload_freeze(p_actor uuid,p_draft_id uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; snapshot jsonb;
begin
 -- Also checks current ownership, module availability and shared request limit.
 snapshot:=mora_private.content_upload_manage(p_actor,'status',jsonb_build_object('draftId',p_draft_id));
 if snapshot ? 'error' then return snapshot; end if;
 select * into d from mora_private.content_drafts where id=p_draft_id for update;
 if not exists(select 1 from mora_private.content_uploads where draft_id=d.id and kind='pack')
  or exists(select 1 from mora_private.content_uploads where draft_id=d.id and state<>'stored_unvalidated') then
  raise exception 'UPLOAD_INCOMPLETE';
 end if;
 update mora_private.content_drafts set state=case when state='validated' then state else 'validating' end,
  validation_token=coalesce(validation_token,gen_random_uuid()) where id=d.id returning * into d;
 -- Freeze is committed before any R2 requests; retry resumes the same candidate.
 return snapshot || jsonb_build_object('state',d.state,'validationToken',d.validation_token);
end; $$;
revoke all on function public.content_upload_freeze(uuid,uuid),mora_private.content_upload_freeze(uuid,uuid) from public,anon,authenticated;
grant execute on function public.content_upload_freeze(uuid,uuid),mora_private.content_upload_freeze(uuid,uuid) to service_role;

-- Remove the obsolete result writer: no token/hash meant approval could race.
drop function public.content_upload_validate_result(uuid,uuid,text,jsonb);
drop function mora_private.content_upload_validate_result(uuid,uuid,text,jsonb);
create function mora_private.content_upload_validate_result(p_actor uuid,p_draft_id uuid,p_token uuid,p_state text,p_hash text,p_diagnostics jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; q jsonb; existing public.curriculum_question_ids;
begin
 if not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 select * into d from mora_private.content_drafts where id=p_draft_id and owner_id=p_actor for update;
 if not found then raise exception 'UPLOAD_NOT_FOUND'; end if;
 if not exists(select 1 from public.curriculum_modules where id=d.module_key and status<>'archived') then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;
 if p_token is null or d.validation_token is distinct from p_token or d.state not in ('validating','validated','invalid') then raise exception 'UPLOAD_FROZEN'; end if;
 if p_state is null or p_state not in ('validated','invalid') or p_hash is null or p_hash!~'^[0-9a-f]{64}$'
  or p_diagnostics is null or jsonb_typeof(p_diagnostics)<>'object' or pg_column_size(p_diagnostics)>2097152 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
 if d.state='validated' and (d.manifest_hash is distinct from p_hash or p_state<>'validated') then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
 if p_state='validated' then
  if jsonb_typeof(p_diagnostics->'identities') is distinct from 'array' or jsonb_array_length(p_diagnostics->'identities') not between 1 and 5000 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  -- Sort locks consistently; reserve IDs atomically across all modules/drafts.
  for q in select value from jsonb_array_elements(p_diagnostics->'identities') order by value->>'id' loop
   if q->>'id' is null or q->>'id'!~'^[A-Za-z0-9_-]{1,120}$' or q->>'scoredHash' is null or q->>'scoredHash'!~'^[0-9a-f]{64}$' then raise exception 'UPLOAD_INVALID_INPUT'; end if;
   insert into public.curriculum_question_ids(id,module_key,scored_hash) values(q->>'id',d.module_key,q->>'scoredHash') on conflict(id) do nothing;
   select * into existing from public.curriculum_question_ids where id=q->>'id' for update;
   if existing.module_key<>d.module_key or existing.scored_hash is distinct from q->>'scoredHash' then raise exception 'UPLOAD_QUESTION_ID_CONFLICT'; end if;
  end loop;
 end if;
 update mora_private.content_drafts set state=p_state,diagnostics=p_diagnostics,manifest_hash=p_hash where id=d.id;
 return jsonb_build_object('draftId',d.id,'state',p_state,'manifestHash',p_hash,'diagnostics',p_diagnostics);
end; $$;
create function public.content_upload_validate_result(p_actor uuid,p_draft_id uuid,p_token uuid,p_state text,p_hash text,p_diagnostics jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select mora_private.content_upload_validate_result(p_actor,p_draft_id,p_token,p_state,p_hash,p_diagnostics);
$$;
revoke all on function public.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb),mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb),mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb) to service_role;
commit;
