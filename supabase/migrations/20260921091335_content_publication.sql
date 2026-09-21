-- Stage 12.3.d: immutable validated versions and revision-checked publication.
-- Student delivery remains Stage 12.4; these records are service/admin only.
begin;

create table mora_private.content_published_versions (
 draft_id uuid primary key references mora_private.content_drafts(id),
 module_key text not null references public.curriculum_modules(id),
 manifest_hash text not null check(manifest_hash ~ '^[0-9a-f]{64}$'),
 first_published_at timestamptz not null default now(),
 first_published_by uuid not null
);
create index content_published_versions_module
 on mora_private.content_published_versions(module_key,first_published_at desc);

create table mora_private.content_module_publication (
 module_key text primary key references public.curriculum_modules(id),
 revision bigint not null default 0 check(revision >= 0),
 active_draft_id uuid references mora_private.content_published_versions(draft_id),
 updated_at timestamptz,
 updated_by uuid
);

create table mora_private.content_publication_receipts (
 actor_id uuid not null,
 operation_id uuid not null,
 module_key text not null references public.curriculum_modules(id),
 draft_id uuid not null references mora_private.content_drafts(id),
 expected_revision bigint not null check(expected_revision >= 0),
 result_revision bigint not null check(result_revision >= 0),
 previous_draft_id uuid references mora_private.content_published_versions(draft_id),
 published_at timestamptz not null default now(),
 primary key(actor_id,operation_id)
);
create index content_publication_receipts_module
 on mora_private.content_publication_receipts(module_key,published_at desc);

alter table mora_private.content_published_versions enable row level security;
alter table mora_private.content_module_publication enable row level security;
alter table mora_private.content_publication_receipts enable row level security;
revoke all on mora_private.content_published_versions,
 mora_private.content_module_publication,
 mora_private.content_publication_receipts
 from public,anon,authenticated,service_role;

create function mora_private.content_publication_status(p_actor uuid,p_module_key text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare head mora_private.content_module_publication;
begin
 if p_actor is null or not exists(
  select 1 from public.user_profiles where id=p_actor and is_admin=true
 ) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 if p_module_key is null or not exists(
  select 1 from public.curriculum_modules where id=p_module_key
 ) then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;
 select * into head from mora_private.content_module_publication
  where module_key=p_module_key;
 return jsonb_build_object(
  'moduleKey',p_module_key,
  'revision',coalesce(head.revision,0),
  'activeDraftId',head.active_draft_id,
  'versions',coalesce((
   select jsonb_agg(jsonb_build_object(
    'draftId',v.draft_id,
    'manifestHash',v.manifest_hash,
    'publishedAt',v.first_published_at,
    'active',v.draft_id=head.active_draft_id
   ) order by v.first_published_at desc,v.draft_id)
   from mora_private.content_published_versions v
   where v.module_key=p_module_key
  ),'[]'::jsonb)
 );
end;
$$;

create function mora_private.content_publish(
 p_actor uuid,
 p_operation_id uuid,
 p_draft_id uuid,
 p_expected_revision bigint
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 draft mora_private.content_drafts;
 head mora_private.content_module_publication;
 receipt mora_private.content_publication_receipts;
 version mora_private.content_published_versions;
 next_revision bigint;
begin
 if p_actor is null or not exists(
  select 1 from public.user_profiles where id=p_actor and is_admin=true
 ) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 if p_operation_id is null or p_draft_id is null
  or p_expected_revision is null or p_expected_revision<0
 then raise exception 'PUBLICATION_INVALID_INPUT'; end if;

 select * into receipt from mora_private.content_publication_receipts
  where actor_id=p_actor and operation_id=p_operation_id;
 if found then
  if receipt.draft_id<>p_draft_id
   or receipt.expected_revision<>p_expected_revision
  then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
  return jsonb_build_object(
   'moduleKey',receipt.module_key,
   'draftId',receipt.draft_id,
   'revision',receipt.result_revision,
   'previousDraftId',receipt.previous_draft_id,
   'publishedAt',receipt.published_at
  );
 end if;

 select * into draft from mora_private.content_drafts
  where id=p_draft_id and owner_id=p_actor for update;
 if not found then raise exception 'UPLOAD_NOT_FOUND'; end if;
 if draft.state<>'validated' or draft.manifest_hash is null
 then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 if not exists(
  select 1 from public.curriculum_modules
  where id=draft.module_key and status<>'archived'
 ) then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;
 if not exists(
  select 1 from mora_private.content_uploads
  where draft_id=draft.id and kind='manifest'
   and state='stored_unvalidated' and sha256=draft.manifest_hash
 ) or not exists(
  select 1 from mora_private.content_uploads
  where draft_id=draft.id and kind='pack' and state='stored_unvalidated'
 ) or exists(
  select 1 from mora_private.content_uploads
  where draft_id=draft.id and state<>'stored_unvalidated'
 ) then raise exception 'UPLOAD_INCOMPLETE'; end if;

 insert into mora_private.content_module_publication(module_key)
  values(draft.module_key) on conflict(module_key) do nothing;
 select * into head from mora_private.content_module_publication
  where module_key=draft.module_key for update;
 if head.revision<>p_expected_revision
 then raise exception 'CONTENT_PUBLICATION_CONFLICT' using errcode='40001'; end if;

 select * into version from mora_private.content_published_versions
  where draft_id=draft.id for update;
 if found then
  if version.module_key<>draft.module_key
   or version.manifest_hash<>draft.manifest_hash
  then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
 else
  insert into mora_private.content_published_versions(
   draft_id,module_key,manifest_hash,first_published_by
  ) values(draft.id,draft.module_key,draft.manifest_hash,p_actor)
  returning * into version;
 end if;

 if head.active_draft_id=draft.id then
  next_revision:=head.revision;
 else
  next_revision:=head.revision+1;
  update mora_private.content_module_publication
   set revision=next_revision,active_draft_id=draft.id,
    updated_at=now(),updated_by=p_actor
   where module_key=draft.module_key;
 end if;

 insert into mora_private.content_publication_receipts(
  actor_id,operation_id,module_key,draft_id,expected_revision,
  result_revision,previous_draft_id
 ) values(
  p_actor,p_operation_id,draft.module_key,draft.id,p_expected_revision,
  next_revision,head.active_draft_id
 ) returning * into receipt;

 return jsonb_build_object(
  'moduleKey',receipt.module_key,
  'draftId',receipt.draft_id,
  'revision',receipt.result_revision,
  'previousDraftId',receipt.previous_draft_id,
  'publishedAt',receipt.published_at
 );
end;
$$;

create function public.content_publication_status(p_actor uuid,p_module_key text)
returns jsonb language sql stable security invoker set search_path='' as $$
 select mora_private.content_publication_status(p_actor,p_module_key)
$$;
create function public.content_publish(
 p_actor uuid,p_operation_id uuid,p_draft_id uuid,p_expected_revision bigint
) returns jsonb language sql security invoker set search_path='' as $$
 select mora_private.content_publish(
  p_actor,p_operation_id,p_draft_id,p_expected_revision
 )
$$;

revoke all on function mora_private.content_publication_status(uuid,text),
 mora_private.content_publish(uuid,uuid,uuid,bigint),
 public.content_publication_status(uuid,text),
 public.content_publish(uuid,uuid,uuid,bigint)
 from public,anon,authenticated;
grant execute on function mora_private.content_publication_status(uuid,text),
 mora_private.content_publish(uuid,uuid,uuid,bigint),
 public.content_publication_status(uuid,text),
 public.content_publish(uuid,uuid,uuid,bigint)
 to service_role;

commit;
