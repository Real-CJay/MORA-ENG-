-- Private-draft visibility and resumable object cleanup. Published versions
-- and their history are never removable. Tombstones preserve upload receipts.
begin;
create table mora_private.content_draft_removals (
 draft_id uuid primary key,
 owner_id uuid not null,
 operation_id uuid not null,
 hidden boolean not null default false,
 delete_after timestamptz,
 deleted_at timestamptz,
 unique(owner_id,operation_id)
);
alter table mora_private.content_draft_removals enable row level security;
revoke all on mora_private.content_draft_removals from public,anon,authenticated,service_role;

create function mora_private.content_draft_lifecycle(p_actor uuid,p_action text,p_draft_id uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; r mora_private.content_draft_removals; nbytes bigint;
begin
 if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true)
 then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 if p_action not in ('hide','restore','startDelete','finishDelete') or p_draft_id is null
 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
 -- Match the reservation lock order; no storage calls happen in this transaction.
 perform 1 from mora_private.content_upload_budget where id=true for update;
 select * into d from mora_private.content_drafts where id=p_draft_id and owner_id=p_actor for update;
 if not found then
  select * into r from mora_private.content_draft_removals where draft_id=p_draft_id and owner_id=p_actor;
  if found and r.deleted_at is not null and p_action in ('startDelete','finishDelete')
  then return jsonb_build_object('draftId',p_draft_id,'deleted',true); end if;
  raise exception 'UPLOAD_NOT_FOUND';
 end if;
 insert into mora_private.content_draft_removals(draft_id,owner_id,operation_id)
 values(d.id,d.owner_id,d.operation_id) on conflict(draft_id) do nothing;
 select * into r from mora_private.content_draft_removals where draft_id=d.id for update;
 if p_action in ('hide','restore') then
  if r.delete_after is not null then raise exception 'UPLOAD_DELETE_PENDING'; end if;
  update mora_private.content_draft_removals set hidden=(p_action='hide') where draft_id=d.id;
  return jsonb_build_object('draftId',d.id,'hidden',p_action='hide');
 end if;
 if exists(select 1 from mora_private.content_published_versions where draft_id=d.id)
 then raise exception 'UPLOAD_PUBLISHED_PROTECTED'; end if;
 if p_action='startDelete' then
  if d.state<>'validated' and r.delete_after is null then raise exception 'UPLOAD_NOT_VALIDATED'; end if;
  -- Let all 60-second signed upload tickets expire before removing any object.
  if r.delete_after is null then
   update mora_private.content_draft_removals set hidden=true,delete_after=clock_timestamp()+interval '75 seconds'
   where draft_id=d.id returning * into r;
  end if;
  return jsonb_build_object('draftId',d.id,'deleted',false,'deleteAfter',r.delete_after,
   'ready',r.delete_after<=clock_timestamp(),'uploads',coalesce((select jsonb_agg(jsonb_build_object('uploadId',id))
     from mora_private.content_uploads where draft_id=d.id),'[]'::jsonb));
 end if;
 if r.delete_after is null or r.delete_after>clock_timestamp() then raise exception 'UPLOAD_DELETE_PENDING'; end if;
 select coalesce(sum(bytes),0) into nbytes from mora_private.content_uploads where draft_id=d.id;
 delete from mora_private.content_uploads where draft_id=d.id;
 delete from mora_private.content_draft_scopes where draft_id=d.id;
 delete from mora_private.content_drafts where id=d.id;
 update mora_private.content_upload_budget set retained_bytes=retained_bytes-nbytes where id=true;
 update mora_private.content_draft_removals set deleted_at=clock_timestamp() where draft_id=d.id;
 return jsonb_build_object('draftId',d.id,'deleted',true);
end $$;
create function public.content_draft_lifecycle(p_actor uuid,p_action text,p_draft_id uuid)
returns jsonb language sql security invoker set search_path='' as $$
 select mora_private.content_draft_lifecycle(p_actor,p_action,p_draft_id);
$$;
revoke all on function mora_private.content_draft_lifecycle(uuid,text,uuid),public.content_draft_lifecycle(uuid,text,uuid)
 from public,anon,authenticated;
grant execute on function mora_private.content_draft_lifecycle(uuid,text,uuid),public.content_draft_lifecycle(uuid,text,uuid) to service_role;

alter function mora_private.content_upload_manage(uuid,text,jsonb) rename to content_upload_manage_before_removals;
revoke all on function mora_private.content_upload_manage_before_removals(uuid,text,jsonb) from public,anon,authenticated,service_role;
create function mora_private.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
 if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true)
 then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 if p_action='begin' and exists(select 1 from mora_private.content_draft_removals
  where owner_id=p_actor and operation_id=(p_payload->>'operationId')::uuid and delete_after is not null)
 then raise exception 'UPLOAD_DRAFT_DELETED'; end if;
 if p_payload ? 'draftId' then target:=(p_payload->>'draftId')::uuid;
 elsif p_payload ? 'uploadId' then select draft_id into target from mora_private.content_uploads where id=(p_payload->>'uploadId')::uuid and owner_id=p_actor;
 end if;
 if exists(select 1 from mora_private.content_draft_removals where draft_id=target and owner_id=p_actor and delete_after is not null)
 then raise exception 'UPLOAD_DRAFT_DELETED'; end if;
 return mora_private.content_upload_manage_before_removals(p_actor,p_action,p_payload);
end $$;
create or replace function public.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select mora_private.content_upload_manage(p_actor,p_action,p_payload);
$$;
revoke all on function mora_private.content_upload_manage(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function mora_private.content_upload_manage(uuid,text,jsonb) to service_role;

-- Publication already locks the draft row. Cleanup takes that same row lock,
-- so this trigger prevents a publication racing deletion from claiming it.
create function mora_private.protect_removed_draft_publication()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if exists(select 1 from mora_private.content_draft_removals where draft_id=new.draft_id and delete_after is not null)
 then raise exception 'UPLOAD_DRAFT_DELETED'; end if;
 return new;
end $$;
revoke all on function mora_private.protect_removed_draft_publication() from public,anon,authenticated,service_role;
create trigger protect_removed_draft_publication before insert on mora_private.content_published_versions
 for each row execute function mora_private.protect_removed_draft_publication();

alter function mora_private.content_owned_drafts(uuid) rename to content_owned_drafts_before_removals;
revoke all on function mora_private.content_owned_drafts_before_removals(uuid) from public,anon,authenticated,service_role;
create function mora_private.content_owned_drafts(p_actor uuid)
returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(x.value||jsonb_build_object('hidden',coalesce(r.hidden,false),'deleteAfter',r.delete_after,
  'everPublished',exists(select 1 from mora_private.content_published_versions v where v.draft_id=(x.value->>'draftId')::uuid)) order by x.ordinality),'[]'::jsonb)
 from jsonb_array_elements(mora_private.content_owned_drafts_before_removals(p_actor)) with ordinality x
 left join mora_private.content_draft_removals r on r.draft_id=(x.value->>'draftId')::uuid
 where r.deleted_at is null;
$$;
create or replace function public.content_owned_drafts(p_actor uuid)
returns jsonb language sql stable security invoker set search_path='' as $$ select mora_private.content_owned_drafts(p_actor); $$;
revoke all on function mora_private.content_owned_drafts(uuid) from public,anon,authenticated;
grant execute on function mora_private.content_owned_drafts(uuid) to service_role;
commit;
