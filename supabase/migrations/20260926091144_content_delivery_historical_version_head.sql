-- A previously published version remains verifiable while its entry and
-- complete curriculum chain are still published and explicitly free.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

create function mora_private.content_delivery_version_head(
  p_placement_id text, p_bucket text, p_entry_id text, p_version_id uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  manifest_pointer jsonb;
  verified_hash text;
  current_revision bigint;
begin
  if p_version_id is null then raise exception 'DELIVERY_INVALID_INPUT'; end if;
  -- The existing resolver checks every ancestor, entry status, free access,
  -- publication ownership and existence of the immutable manifest upload.
  manifest_pointer := mora_private.content_delivery_resolve(
    p_placement_id,p_bucket,p_entry_id,'manifest',p_version_id,null);
  if manifest_pointer is null then raise exception 'DELIVERY_NOT_FOUND'; end if;
  select v.manifest_hash into verified_hash
    from mora_private.content_published_versions v
    join public.curriculum_placements p on p.id=p_placement_id and p.module_id=v.module_key
    where v.draft_id=p_version_id;
  select e.revision into current_revision
    from mora_private.content_entry_publication e
    where e.placement_id=p_placement_id and e.bucket=p_bucket and e.entry_id=p_entry_id;
  if verified_hash is null or current_revision is null then
    raise exception 'DELIVERY_NOT_FOUND';
  end if;
  return jsonb_build_object('visibility','published','access','free',
    'versionId',p_version_id,'revision',current_revision,'manifestHash',verified_hash);
end $$;
revoke all on function mora_private.content_delivery_version_head(text,text,text,uuid)
  from public,anon,authenticated;
grant execute on function mora_private.content_delivery_version_head(text,text,text,uuid)
  to service_role;

create or replace function public.content_delivery_resolve(
  p_placement_id text, p_bucket text, p_entry_id text, p_action text,
  p_version_id uuid, p_item_id text)
returns jsonb language plpgsql stable security invoker set search_path = '' as $$
begin
  if p_action='version' then
    return mora_private.content_delivery_version_head(
      p_placement_id,p_bucket,p_entry_id,p_version_id);
  end if;
  if p_action in ('manifest','pack','asset') then
    -- The same exact-version authorization also guards direct byte requests.
    perform mora_private.content_delivery_version_head(
      p_placement_id,p_bucket,p_entry_id,p_version_id);
  end if;
  return mora_private.content_delivery_resolve(
    p_placement_id,p_bucket,p_entry_id,p_action,p_version_id,p_item_id);
end;
$$;
revoke all on function public.content_delivery_resolve(text,text,text,text,uuid,text)
  from public,anon,authenticated;
grant execute on function public.content_delivery_resolve(text,text,text,text,uuid,text)
  to service_role;
commit;
