-- Add a second, still narrowly scoped V2 validation capability. Publication
-- remains disabled at the Edge handler until hosted acceptance is complete.
-- The existing text-only capability and all privilege boundaries are retained.
begin;
create or replace function mora_private.content_upload_validate_result(
 p_actor uuid,p_draft_id uuid,p_token uuid,p_state text,p_hash text,p_diagnostics jsonb
)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; q jsonb; existing public.curriculum_question_ids;
 published mora_private.content_published_question_ids; private_v2 boolean;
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
  if jsonb_typeof(p_diagnostics->'identities') is distinct from 'array'
   or jsonb_array_length(p_diagnostics->'identities') not between 1 and 5000 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  if exists(select 1 from jsonb_array_elements(p_diagnostics->'identities') as item(value)
    group by value->>'id' having count(*)>1) then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  if p_diagnostics->>'contentFormat' is not null
   and p_diagnostics->>'contentFormat' not in ('legacy','v2') then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  if p_diagnostics->>'contentFormat'='v2' and p_diagnostics->'publicationEligible'='true'::jsonb
   and coalesce(p_diagnostics->>'publicationCapability','') not in ('v2-text-mcq-v1','v2-code-mcq-v1')
   then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  private_v2:=coalesce(p_diagnostics->>'contentFormat'='v2',false) or (
    coalesce(p_diagnostics->'publicationEligible'='false'::jsonb,false)
    and coalesce(p_diagnostics->>'validationVersion'='2',false));
  -- Legacy publishable MCQs retain the historical reservation check. V2
  -- identities are checked for shape now, and atomically claimed at release.
  for q in select value from jsonb_array_elements(p_diagnostics->'identities') order by value->>'id' loop
   if q->>'id' is null or q->>'id'!~'^[A-Za-z0-9_-]{1,120}$'
    or q->>'scoredHash' is null or q->>'scoredHash'!~'^[0-9a-f]{64}$' then raise exception 'UPLOAD_INVALID_INPUT'; end if;
   if not private_v2 then
    insert into public.curriculum_question_ids(id,module_key,scored_hash)
     values(q->>'id',d.module_key,q->>'scoredHash') on conflict(id) do nothing;
    select * into existing from public.curriculum_question_ids where id=q->>'id' for update;
    if existing.module_key<>d.module_key or existing.scored_hash is distinct from q->>'scoredHash'
     then raise exception 'UPLOAD_QUESTION_ID_CONFLICT'; end if;
    -- Keep lock order aligned with the publication trigger: legacy row first,
    -- protected row second. A failed validation rolls back the reservation.
    select * into published from mora_private.content_published_question_ids
     where id=q->>'id' for update;
    if found and (published.module_key<>d.module_key
     or published.scored_hash is distinct from q->>'scoredHash')
     then raise exception 'UPLOAD_QUESTION_ID_CONFLICT'; end if;
   end if;
  end loop;
 end if;
 update mora_private.content_drafts set state=p_state,diagnostics=p_diagnostics,manifest_hash=p_hash where id=d.id;
 return jsonb_build_object('draftId',d.id,'state',p_state,'manifestHash',p_hash,'diagnostics',p_diagnostics);
end; $$;
revoke all on function mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)
 from public,anon,authenticated;
grant execute on function mora_private.content_upload_validate_result(uuid,uuid,uuid,text,text,jsonb)
 to service_role;
commit;
