-- Stage 3b: Add single-request placement bucket listing (`listAll`) to content_delivery_resolve.
-- Validates the complete 7-table published curriculum chain ONCE per placement and enforces
-- the exact same free-only, published-only, <=100-entry security boundary as `list`.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

create or replace function mora_private.content_delivery_resolve(
  p_placement_id text,
  p_bucket text,
  p_entry_id text,
  p_action text,
  p_version_id uuid,
  p_item_id text
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  head mora_private.content_entry_publication;
  p public.curriculum_placements;
  m public.curriculum_modules;
  upload mora_private.content_uploads;
  entries jsonb;
  all_buckets jsonb;
begin
  if p_action not in ('list', 'listAll', 'head', 'manifest', 'pack', 'asset') then
    raise exception 'DELIVERY_INVALID_INPUT';
  end if;
  if p_action = 'listAll' then
    if p_bucket is not null or p_entry_id is not null or p_version_id is not null or p_item_id is not null then
      raise exception 'DELIVERY_INVALID_INPUT';
    end if;
  elsif p_bucket not in ('pastUnit', 'pastPaper', 'targetNormal', 'targetHard') then
    raise exception 'DELIVERY_INVALID_INPUT';
  end if;

  -- Check the complete published chain, including shared identities. A valid
  -- module alone is not permission to expose a particular placement.
  select * into p from public.curriculum_placements where id = p_placement_id;
  if not found or p.status <> 'published' then
    raise exception 'DELIVERY_NOT_FOUND';
  end if;

  select * into m from public.curriculum_modules where id = p.module_id;
  if not found or m.status <> 'published' or not exists (
    select 1 from public.curriculum_semesters s where s.id = p.semester_id and s.status = 'published'
  ) or (p.department_id is not null and not exists (
    select 1 from public.curriculum_departments d where d.id = p.department_id and d.semester_id = p.semester_id and d.status = 'published'
  )) or (p.stream_id is not null and not exists (
    select 1 from public.curriculum_streams t where t.id = p.stream_id and t.department_id = p.department_id and t.status = 'published'
  )) or exists (
    select 1 from public.curriculum_department_identities i
    join public.curriculum_departments d on d.identity_id = i.id
    where d.id = p.department_id and i.status <> 'published'
  ) or exists (
    select 1 from public.curriculum_stream_identities i
    join public.curriculum_streams t on t.identity_id = i.id
    where t.id = p.stream_id and i.status <> 'published'
  ) or exists (
    select 1 from public.curriculum_department_identities i
    where i.id = m.department_identity_id and i.status <> 'published'
  ) then
    raise exception 'DELIVERY_NOT_FOUND';
  end if;

  if p_action = 'listAll' then
    if (
      select count(*)
      from mora_private.content_entry_publication
      where placement_id = p.id
        and bucket in ('pastUnit', 'pastPaper', 'targetNormal', 'targetHard')
        and delivery_access = 'free'
        and revision > 0
        and active_draft_id is not null
    ) > 100 then
      raise exception 'DELIVERY_LIST_TOO_LARGE';
    end if;

    with valid_entries as (
      select
        e.bucket,
        e.entry_id,
        jsonb_build_object(
          'entryId', e.entry_id,
          'bucket', e.bucket,
          'versionId', e.active_draft_id,
          'revision', e.revision,
          'label', case when e.bucket = 'pastPaper' then paper.label else unit_row.label end
        ) as item
      from mora_private.content_entry_publication e
      left join public.curriculum_units unit_row on unit_row.id = e.entry_id and unit_row.placement_id = e.placement_id
      left join public.curriculum_papers paper on paper.id = e.entry_id and paper.placement_id = e.placement_id
      where e.placement_id = p.id
        and e.bucket in ('pastUnit', 'pastPaper', 'targetNormal', 'targetHard')
        and e.delivery_access = 'free'
        and e.revision > 0
        and e.active_draft_id is not null
        and exists (
          select 1
          from mora_private.content_published_versions v
          join mora_private.content_draft_scopes ds using (draft_id)
          where v.draft_id = e.active_draft_id
            and ds.placement_id = e.placement_id
            and ds.bucket = e.bucket
            and ds.entry_id = e.entry_id
        )
        and (
          (e.bucket = 'pastPaper' and paper.status = 'published')
          or (e.bucket <> 'pastPaper' and unit_row.status = 'published')
        )
    )
    select jsonb_build_object(
      'pastUnit', coalesce((select jsonb_agg(item order by entry_id) from valid_entries where bucket = 'pastUnit'), '[]'::jsonb),
      'pastPaper', coalesce((select jsonb_agg(item order by entry_id) from valid_entries where bucket = 'pastPaper'), '[]'::jsonb),
      'targetNormal', coalesce((select jsonb_agg(item order by entry_id) from valid_entries where bucket = 'targetNormal'), '[]'::jsonb),
      'targetHard', coalesce((select jsonb_agg(item order by entry_id) from valid_entries where bucket = 'targetHard'), '[]'::jsonb)
    ) into all_buckets;

    return jsonb_build_object(
      'placementId', p.id,
      'moduleKey', m.id,
      'buckets', all_buckets
    );
  end if;

  if p_action = 'list' then
    if (
      select count(*)
      from mora_private.content_entry_publication
      where placement_id = p.id
        and bucket = p_bucket
        and delivery_access = 'free'
        and revision > 0
        and active_draft_id is not null
    ) > 100 then
      raise exception 'DELIVERY_LIST_TOO_LARGE';
    end if;

    select coalesce(
      jsonb_agg(
        jsonb_build_object(
          'entryId', e.entry_id,
          'bucket', e.bucket,
          'versionId', e.active_draft_id,
          'revision', e.revision,
          'label', case when e.bucket = 'pastPaper' then paper.label else unit_row.label end
        )
        order by e.bucket, e.entry_id
      ),
      '[]'::jsonb
    ) into entries
    from mora_private.content_entry_publication e
    left join public.curriculum_units unit_row on unit_row.id = e.entry_id and unit_row.placement_id = e.placement_id
    left join public.curriculum_papers paper on paper.id = e.entry_id and paper.placement_id = e.placement_id
    where e.placement_id = p.id
      and e.bucket = p_bucket
      and e.delivery_access = 'free'
      and e.revision > 0
      and e.active_draft_id is not null
      and exists (
        select 1
        from mora_private.content_published_versions v
        join mora_private.content_draft_scopes ds using (draft_id)
        where v.draft_id = e.active_draft_id
          and ds.placement_id = e.placement_id
          and ds.bucket = e.bucket
          and ds.entry_id = e.entry_id
      )
      and (
        (e.bucket = 'pastPaper' and paper.status = 'published')
        or (e.bucket <> 'pastPaper' and unit_row.status = 'published')
      );

    return jsonb_build_object('placementId', p.id, 'moduleKey', m.id, 'entries', entries);
  end if;

  -- Only an active, explicitly free, published entry is remotely available.
  select * into head
  from mora_private.content_entry_publication
  where placement_id = p_placement_id and bucket = p_bucket and entry_id = p_entry_id;

  if not found or head.revision = 0 or head.active_draft_id is null or head.delivery_access <> 'free'
    or not exists (
      select 1
      from mora_private.content_published_versions v
      join mora_private.content_draft_scopes ds using (draft_id)
      where v.draft_id = head.active_draft_id
        and ds.placement_id = p_placement_id
        and ds.bucket = p_bucket
        and ds.entry_id = p_entry_id
    )
    or (p_bucket = 'pastPaper' and not exists (
      select 1 from public.curriculum_papers where id = p_entry_id and placement_id = p.id and status = 'published'
    ))
    or (p_bucket <> 'pastPaper' and not exists (
      select 1 from public.curriculum_units where id = p_entry_id and placement_id = p.id and status = 'published'
    ))
  then
    raise exception 'DELIVERY_NOT_FOUND';
  end if;

  if p_action = 'head' then
    return jsonb_build_object(
      'visibility', 'published',
      'access', 'free',
      'versionId', head.active_draft_id,
      'revision', head.revision,
      'manifestHash', (select manifest_hash from mora_private.content_published_versions where draft_id = head.active_draft_id)
    );
  end if;

  -- For manifest, pack, or asset actions, the requested version must be a valid published version for this entry.
  if not exists (
    select 1
    from mora_private.content_published_versions v
    join mora_private.content_draft_scopes s using (draft_id)
    where s.placement_id = p_placement_id
      and s.bucket = p_bucket
      and s.entry_id = p_entry_id
      and v.draft_id = p_version_id
  ) then
    raise exception 'DELIVERY_UNAUTHORIZED_VERSION';
  end if;

  if p_action = 'manifest' then
    select * into upload
    from mora_private.content_uploads
    where draft_id = p_version_id and kind = 'manifest' and state = 'stored_unvalidated';
  elsif p_action = 'pack' then
    if p_item_id is null or p_item_id !~ '^[A-Za-z0-9_-]{1,120}$' then
      raise exception 'DELIVERY_INVALID_INPUT';
    end if;
    select * into upload
    from mora_private.content_uploads
    where draft_id = p_version_id and kind = 'pack' and filename = (p_item_id || '.json') and state = 'stored_unvalidated';
  elsif p_action = 'asset' then
    if p_item_id is null or p_item_id !~ '^[A-Za-z0-9_-]{1,120}$' then
      raise exception 'DELIVERY_INVALID_INPUT';
    end if;
    select * into upload
    from mora_private.content_uploads
    where draft_id = p_version_id and kind = 'image'
      and filename in (p_item_id || '.png', p_item_id || '.jpg', p_item_id || '.webp')
      and state = 'stored_unvalidated'
    limit 1;
  else
    raise exception 'DELIVERY_INVALID_ACTION';
  end if;

  if not found then
    raise exception 'DELIVERY_NOT_FOUND';
  end if;

  return jsonb_build_object(
    'objectKey', 'drafts/' || p_version_id::text || '/' || upload.id::text,
    'mime', upload.mime,
    'bytes', upload.bytes,
    'sha256', upload.sha256
  );
end;
$$;

revoke all on function mora_private.content_delivery_resolve(text, text, text, text, uuid, text)
  from public, anon, authenticated;
grant execute on function mora_private.content_delivery_resolve(text, text, text, text, uuid, text)
  to service_role;

commit;
