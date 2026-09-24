-- Studio integration repair. Additive: no ambiguous legacy draft mapping.
begin;
create table mora_private.content_draft_scopes (
 draft_id uuid primary key references mora_private.content_drafts(id),
 placement_id text not null references public.curriculum_placements(id),
 bucket text not null check(bucket in ('pastUnit','pastPaper','targetNormal','targetHard')),
 unit_id text references public.curriculum_units(id),
 paper_id text references public.curriculum_papers(id),
 entry_id text generated always as (coalesce(unit_id,paper_id)) stored,
 check((bucket='pastPaper' and paper_id is not null and unit_id is null) or
       (bucket<>'pastPaper' and unit_id is not null and paper_id is null))
);
create index content_draft_scopes_placement on mora_private.content_draft_scopes(placement_id,bucket,entry_id);
create index content_draft_scopes_unit on mora_private.content_draft_scopes(unit_id);
create index content_draft_scopes_paper on mora_private.content_draft_scopes(paper_id);
create table mora_private.content_entry_publication (
 placement_id text not null references public.curriculum_placements(id),
 bucket text not null,
 entry_id text not null,
 revision bigint not null default 0 check(revision>=0),
 active_draft_id uuid references mora_private.content_published_versions(draft_id),
 primary key(placement_id,bucket,entry_id)
);
create index content_entry_publication_active on mora_private.content_entry_publication(active_draft_id);
alter table mora_private.content_draft_scopes enable row level security;
alter table mora_private.content_entry_publication enable row level security;
revoke all on mora_private.content_draft_scopes,mora_private.content_entry_publication from public,anon,authenticated,service_role;

-- Invoked only by service-only wrappers. No browser-supplied actor is trusted.
create function mora_private.content_scope(p_actor uuid,p_module text,p_placement text,p_entry text,p_bucket text,p_public boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p public.curriculum_placements; entry_key jsonb; entry_status text;
begin
 if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 select * into p from public.curriculum_placements where id=p_placement and module_id=p_module;
 if not found or p_bucket is null or p_bucket not in ('pastUnit','pastPaper','targetNormal','targetHard') then raise exception 'UPLOAD_DESTINATION_MISMATCH'; end if;
 if exists(select 1 from (
   select p.status as status union all select status from public.curriculum_modules where id=p.module_id
   union all select status from public.curriculum_semesters where id=p.semester_id
   union all select status from public.curriculum_departments where id=p.department_id
   union all select status from public.curriculum_streams where id=p.stream_id
   union all select i.status from public.curriculum_department_identities i join public.curriculum_departments d on d.identity_id=i.id where d.id=p.department_id
   union all select i.status from public.curriculum_stream_identities i join public.curriculum_streams t on t.identity_id=i.id where t.id=p.stream_id
   union all select i.status from public.curriculum_department_identities i join public.curriculum_modules m on m.department_identity_id=i.id where m.id=p.module_id
  ) chain where status='archived' or (p_public and status<>'published')) then raise exception 'UPLOAD_DESTINATION_UNAVAILABLE'; end if;
 if p_bucket='pastPaper' then
  select to_jsonb(paper_key),status into entry_key,entry_status from public.curriculum_papers where id=p_entry and placement_id=p.id;
 else
  select to_jsonb(unit_key),status into entry_key,entry_status from public.curriculum_units where id=p_entry and placement_id=p.id;
 end if;
 if entry_key is null or entry_status='archived' or (p_public and entry_status<>'published') then raise exception 'UPLOAD_DESTINATION_UNAVAILABLE'; end if;
 return jsonb_build_object('placementId',p.id,'entryId',p_entry,'bucket',p_bucket,'entryKey',entry_key,
  'catalogUnits',coalesce((select jsonb_agg(jsonb_build_object('id',unit_key,'label',label) order by unit_key) from public.curriculum_units where placement_id=p.id and status<>'archived'),'[]'::jsonb),
  'catalogPapers',coalesce((select jsonb_agg(jsonb_build_object('year',paper_key,'label',label) order by paper_key) from public.curriculum_papers where placement_id=p.id and status<>'archived'),'[]'::jsonb));
end; $$;
revoke all on function mora_private.content_scope(uuid,text,text,text,text,boolean) from public,anon,authenticated,service_role;

alter function mora_private.content_upload_manage(uuid,text,jsonb) rename to content_upload_manage_prescope;
revoke all on function mora_private.content_upload_manage_prescope(uuid,text,jsonb) from public,anon,authenticated,service_role;
create function mora_private.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb; scope mora_private.content_draft_scopes; context jsonb;
begin
 if p_action='begin' then
  if not (p_payload ?& array['placementId','entryId','bucket']) then raise exception 'UPLOAD_SCOPE_REQUIRED'; end if;
  context:=mora_private.content_scope(p_actor,p_payload->>'moduleKey',p_payload->>'placementId',p_payload->>'entryId',p_payload->>'bucket');
  if exists(select 1 from mora_private.content_drafts d where d.owner_id=p_actor and d.operation_id=(p_payload->>'operationId')::uuid
    and not exists(select 1 from mora_private.content_draft_scopes s where s.draft_id=d.id)) then raise exception 'UPLOAD_SCOPE_REQUIRED'; end if;
  result:=mora_private.content_upload_manage_prescope(p_actor,p_action,p_payload-array['placementId','entryId','bucket']);
  if result ? 'error' then return result; end if;
  select * into scope from mora_private.content_draft_scopes where draft_id=(result->>'draftId')::uuid;
  if found then
   if scope.placement_id<>p_payload->>'placementId' or scope.entry_id<>p_payload->>'entryId' or scope.bucket<>p_payload->>'bucket' then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
  else
   -- Never attach a legacy draft/receipt to a new destination automatically.
   if exists(select 1 from mora_private.content_uploads where draft_id=(result->>'draftId')::uuid) then raise exception 'UPLOAD_SCOPE_REQUIRED'; end if;
   insert into mora_private.content_draft_scopes(draft_id,placement_id,bucket,unit_id,paper_id)
   values((result->>'draftId')::uuid,p_payload->>'placementId',p_payload->>'bucket',
    case when p_payload->>'bucket'<>'pastPaper' then p_payload->>'entryId' end,
    case when p_payload->>'bucket'='pastPaper' then p_payload->>'entryId' end);
  end if;
  return result||context;
 end if;
 result:=mora_private.content_upload_manage_prescope(p_actor,p_action,p_payload);
 if result ? 'error' then return result; end if;
 select * into scope from mora_private.content_draft_scopes where draft_id=(result->>'draftId')::uuid;
 if found then
  context:=mora_private.content_scope(p_actor,result->>'moduleKey',scope.placement_id,scope.entry_id,scope.bucket);
  result:=result||context;
 end if;
 if p_action='status' then
  result:=result||jsonb_build_object('diagnostics',(select diagnostics from mora_private.content_drafts where id=(result->>'draftId')::uuid));
 end if;
 return result;
end; $$;
create or replace function public.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language sql security invoker set search_path='' as $$ select mora_private.content_upload_manage(p_actor,p_action,p_payload); $$;
revoke all on function mora_private.content_upload_manage(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function mora_private.content_upload_manage(uuid,text,jsonb) to service_role;

create function mora_private.content_scope_status(p_actor uuid,p_module_key text,p_placement_id text,p_entry_id text,p_bucket text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare head mora_private.content_entry_publication; context jsonb;
begin
 context:=mora_private.content_scope(p_actor,p_module_key,p_placement_id,p_entry_id,p_bucket);
 select * into head from mora_private.content_entry_publication where placement_id=p_placement_id and bucket=p_bucket and entry_id=p_entry_id;
 return context||jsonb_build_object('moduleKey',p_module_key,'revision',coalesce(head.revision,0),'activeDraftId',head.active_draft_id,
  'versions',coalesce((select jsonb_agg(jsonb_build_object('draftId',v.draft_id,'manifestHash',v.manifest_hash,'publishedAt',v.first_published_at,'active',v.draft_id=head.active_draft_id) order by v.first_published_at desc)
   from mora_private.content_published_versions v join mora_private.content_draft_scopes s using(draft_id)
   where s.placement_id=p_placement_id and s.entry_id=p_entry_id and s.bucket=p_bucket),'[]'::jsonb));
end; $$;
create function public.content_scope_status(p_actor uuid,p_module_key text,p_placement_id text,p_entry_id text,p_bucket text)
returns jsonb language sql stable security invoker set search_path='' as $$ select mora_private.content_scope_status(p_actor,p_module_key,p_placement_id,p_entry_id,p_bucket); $$;
revoke all on function mora_private.content_scope_status(uuid,text,text,text,text),public.content_scope_status(uuid,text,text,text,text) from public,anon,authenticated;
grant execute on function mora_private.content_scope_status(uuid,text,text,text,text),public.content_scope_status(uuid,text,text,text,text) to service_role;

-- Replace the mutation, not legacy published history. Old unscoped publication is refused.
create or replace function mora_private.content_publish(p_actor uuid,p_operation_id uuid,p_draft_id uuid,p_expected_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; s mora_private.content_draft_scopes; head mora_private.content_entry_publication; receipt mora_private.content_publication_receipts; next_revision bigint;
begin
 if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 if p_operation_id is null or p_draft_id is null or p_expected_revision is null or p_expected_revision<0 then raise exception 'PUBLICATION_INVALID_INPUT'; end if;
 -- Serialize identical receipts, including concurrent retries targeting different drafts.
 perform pg_advisory_xact_lock(hashtextextended(p_actor::text||':'||p_operation_id::text,0));
 select * into receipt from mora_private.content_publication_receipts where actor_id=p_actor and operation_id=p_operation_id;
 if found then
  if receipt.draft_id<>p_draft_id or receipt.expected_revision<>p_expected_revision then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
  return jsonb_build_object('moduleKey',receipt.module_key,'draftId',receipt.draft_id,'revision',receipt.result_revision,'previousDraftId',receipt.previous_draft_id);
 end if;
 -- Serialize against curriculum writes so archived/draft chains cannot race publication.
 lock table public.curriculum_placements,public.curriculum_modules,public.curriculum_semesters,public.curriculum_departments,public.curriculum_streams,public.curriculum_units,public.curriculum_papers,public.curriculum_department_identities,public.curriculum_stream_identities in share mode;
 select * into d from mora_private.content_drafts where id=p_draft_id and owner_id=p_actor for update;
 if not found then raise exception 'UPLOAD_NOT_FOUND'; end if;
 select * into s from mora_private.content_draft_scopes where draft_id=d.id;
 if not found then raise exception 'UPLOAD_SCOPE_REQUIRED'; end if;
 perform mora_private.content_scope(p_actor,d.module_key,s.placement_id,s.entry_id,s.bucket,true);
 if d.state<>'validated' or d.manifest_hash is null or d.diagnostics->>'validationVersion' is distinct from '2' then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 if d.diagnostics->'publicationEligible' is distinct from 'true'::jsonb then raise exception 'PUBLICATION_PREVIEW_ONLY'; end if;
 if jsonb_typeof(d.diagnostics->'units') is distinct from 'array' or jsonb_typeof(d.diagnostics->'papers') is distinct from 'array' then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 if exists(select 1 from jsonb_array_elements_text(d.diagnostics->'units') k where not exists(
   select 1 from public.curriculum_units u where u.placement_id=s.placement_id and u.unit_key::text=k and u.status='published'))
 or exists(select 1 from jsonb_array_elements_text(d.diagnostics->'papers') k where not exists(
   select 1 from public.curriculum_papers p where p.placement_id=s.placement_id and p.paper_key=k and p.status='published')) then raise exception 'UPLOAD_DESTINATION_UNAVAILABLE'; end if;
 if not exists(select 1 from mora_private.content_uploads where draft_id=d.id and kind='manifest' and state='stored_unvalidated' and sha256=d.manifest_hash)
 or not exists(select 1 from mora_private.content_uploads where draft_id=d.id and kind='pack' and state='stored_unvalidated')
 or exists(select 1 from mora_private.content_uploads where draft_id=d.id and state<>'stored_unvalidated') then raise exception 'UPLOAD_INCOMPLETE'; end if;
 insert into mora_private.content_entry_publication(placement_id,bucket,entry_id) values(s.placement_id,s.bucket,s.entry_id) on conflict do nothing;
 select * into head from mora_private.content_entry_publication where placement_id=s.placement_id and bucket=s.bucket and entry_id=s.entry_id for update;
 if head.revision<>p_expected_revision then raise exception 'CONTENT_PUBLICATION_CONFLICT' using errcode='40001'; end if;
 insert into mora_private.content_published_versions(draft_id,module_key,manifest_hash,first_published_by) values(d.id,d.module_key,d.manifest_hash,p_actor) on conflict(draft_id) do nothing;
 if exists(select 1 from mora_private.content_published_versions where draft_id=d.id and (module_key<>d.module_key or manifest_hash<>d.manifest_hash)) then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
 next_revision:=head.revision+case when head.active_draft_id=d.id then 0 else 1 end;
 update mora_private.content_entry_publication set revision=next_revision,active_draft_id=d.id where placement_id=s.placement_id and bucket=s.bucket and entry_id=s.entry_id;
 insert into mora_private.content_publication_receipts(actor_id,operation_id,module_key,draft_id,expected_revision,result_revision,previous_draft_id)
 values(p_actor,p_operation_id,d.module_key,d.id,p_expected_revision,next_revision,head.active_draft_id);
 return jsonb_build_object('moduleKey',d.module_key,'placementId',s.placement_id,'entryId',s.entry_id,'bucket',s.bucket,'draftId',d.id,'revision',next_revision,'previousDraftId',head.active_draft_id);
end; $$;
commit;
