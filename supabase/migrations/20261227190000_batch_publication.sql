-- Promote only the reviewed past-paper chain, in the same transaction as publication.
begin;
create function public.content_batch_publish(p_actor uuid, p_operation_id uuid, p_draft_id uuid,
  p_expected_revision bigint, p_catalog_revision bigint)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  placement public.curriculum_placements;
  scope mora_private.content_draft_scopes;
  draft mora_private.content_drafts;
  version bigint;
  result jsonb;
begin
  if not exists (select 1 from public.user_profiles where id=p_actor and is_admin) then
    raise exception 'UPLOAD_ADMIN_REQUIRED';
  end if;
  select revision into version from public.curriculum_revision where singleton for update;
  -- Reconcile an acknowledged or interrupted retry without replaying folder changes.
  if exists(select 1 from mora_private.content_publication_receipts
            where actor_id=p_actor and operation_id=p_operation_id) then
    return mora_private.content_publish(p_actor,p_operation_id,p_draft_id,p_expected_revision)
      || jsonb_build_object('catalogRevision',version);
  end if;
  if version is distinct from p_catalog_revision then raise exception 'CATALOG_CONFLICT'; end if;
  select * into strict draft from mora_private.content_drafts where id=p_draft_id and owner_id=p_actor;
  select * into strict scope from mora_private.content_draft_scopes where draft_id=draft.id and bucket='pastPaper';
  select * into strict placement from public.curriculum_placements where id=scope.placement_id and module_id=draft.module_key;
  perform mora_private.content_scope(p_actor,draft.module_key,placement.id,scope.paper_id,'pastPaper',false);
  update public.curriculum_semesters set status='published' where id=placement.semester_id and status='draft';
  update public.curriculum_department_identities set status='published' where status='draft' and id in
    (select identity_id from public.curriculum_departments where id=placement.department_id
     union select department_identity_id from public.curriculum_modules where id=placement.module_id);
  update public.curriculum_departments set status='published' where id=placement.department_id and status='draft';
  update public.curriculum_stream_identities set status='published' where status='draft' and id in
    (select identity_id from public.curriculum_streams where id=placement.stream_id);
  update public.curriculum_streams set status='published' where id=placement.stream_id and status='draft';
  update public.curriculum_modules set status='published' where id=placement.module_id and status='draft';
  update public.curriculum_placements set status='published' where id=placement.id and status='draft';
  update public.curriculum_units set status='published' where placement_id=placement.id and status='draft'
    and unit_key::text in (select jsonb_array_elements_text(draft.diagnostics->'units'));
  update public.curriculum_papers set status='published' where id=scope.paper_id and placement_id=placement.id and status='draft';
  result := mora_private.content_publish(p_actor,p_operation_id,p_draft_id,p_expected_revision);
  update public.curriculum_revision set revision=revision+1 where singleton returning revision into version;
  return result || jsonb_build_object('catalogRevision',version);
end $$;
revoke all on function public.content_batch_publish(uuid,uuid,uuid,bigint,bigint) from public,anon,authenticated;
grant execute on function public.content_batch_publish(uuid,uuid,uuid,bigint,bigint) to service_role;
commit;
