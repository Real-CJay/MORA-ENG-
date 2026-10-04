-- Admin-only metadata discovery for rechecking immutable private drafts.
-- No question text, manifest, upload keys or other owners' drafts are returned.
begin;
create index content_drafts_owned_validated_recent
 on mora_private.content_drafts(owner_id,created_at desc,id desc)
 where state='validated';
create function mora_private.content_owned_drafts(p_actor uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
 if p_actor is null or not exists (
  select 1 from public.user_profiles where id = p_actor and is_admin = true
 ) then raise exception 'UPLOAD_ADMIN_REQUIRED'; end if;
 return coalesce((
  select jsonb_agg(jsonb_build_object(
   'draftId', listed.id,
   'moduleKey', listed.module_key,
   'moduleLabel', listed.module_label,
   'placementId', listed.placement_id,
   'entryId', listed.entry_id,
   'entryLabel', listed.entry_label,
   'bucket', listed.bucket,
   'createdAt', listed.created_at,
   'state', listed.state,
   'contentFormat', listed.diagnostics->>'contentFormat',
   'publicationEligible', listed.diagnostics->'publicationEligible',
   'publicationCapability', listed.diagnostics->>'publicationCapability',
   'publicationReasons', coalesce(listed.diagnostics->'publicationReasons', '[]'::jsonb)
  ) order by listed.created_at desc, listed.id desc)
  from (
   select d.id, d.module_key, m.label as module_label, s.placement_id,
    s.entry_id, coalesce(u.label, p.label) as entry_label, s.bucket,
    d.created_at, d.state, d.diagnostics
   from mora_private.content_drafts d
   join mora_private.content_draft_scopes s on s.draft_id = d.id
   join public.curriculum_modules m on m.id = d.module_key
   left join public.curriculum_units u on u.id = s.unit_id
   left join public.curriculum_papers p on p.id = s.paper_id
   where d.owner_id = p_actor and d.state = 'validated'
   order by d.created_at desc, d.id desc limit 25
  ) listed
 ), '[]'::jsonb);
end; $$;

create function public.content_owned_drafts(p_actor uuid)
returns jsonb language sql stable security invoker set search_path = '' as $$
 select mora_private.content_owned_drafts(p_actor);
$$;
revoke all on function mora_private.content_owned_drafts(uuid), public.content_owned_drafts(uuid)
 from public, anon, authenticated;
grant execute on function mora_private.content_owned_drafts(uuid), public.content_owned_drafts(uuid)
 to service_role;
commit;
