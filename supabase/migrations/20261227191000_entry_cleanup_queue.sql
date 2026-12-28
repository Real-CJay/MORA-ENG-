-- Only committed deletions may remove R2 objects. A retry never touches live rows.
begin;
create table mora_private.entry_cleanup_queue (
  upload_id uuid primary key, draft_id uuid not null, bytes bigint not null check (bytes >= 0),
  queued_at timestamptz not null default clock_timestamp()
);
alter table mora_private.entry_cleanup_queue enable row level security;
revoke all on mora_private.entry_cleanup_queue from public, anon, authenticated, service_role;
-- Disable the old two-request protocol, including on obsolete Edge deployments.
revoke execute on function public.content_entry_delete(uuid,text,text,text,bigint,boolean),
  mora_private.content_entry_delete(uuid,text,text,text,bigint,boolean) from service_role;

create function public.content_entry_delete_queued(p_actor uuid,p_entity text,p_id text,p_revision bigint,p_force boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare prep jsonb; result jsonb; amount bigint; n integer;
begin
  prep := mora_private.content_entry_delete(p_actor,'prepare',p_entity,p_id,p_revision,p_force);
  if (prep->>'blocked')::boolean then return prep; end if;
  insert into mora_private.entry_cleanup_queue(upload_id,draft_id,bytes)
    select u.id,u.draft_id,u.bytes from mora_private.content_uploads u
      join jsonb_array_elements(prep->'uploads') s on u.id=(s->>'uploadId')::uuid
        and u.draft_id=(s->>'draftId')::uuid;
  get diagnostics n = row_count;
  if n <> (prep->>'uploadCount')::integer then raise exception 'CATALOG_CONFLICT'; end if;
  select coalesce(sum(bytes),0) into amount from mora_private.content_uploads
    where id in (select (s->>'uploadId')::uuid from jsonb_array_elements(prep->'uploads') s);
  -- Retain the R2 budget charge until acknowledged. The existing finish routine subtracts it.
  result := mora_private.content_entry_delete(p_actor,'finish',p_entity,p_id,p_revision,p_force);
  if (result->>'removedUploads')::integer <> n then raise exception 'CATALOG_CONFLICT'; end if;
  update mora_private.content_upload_budget set retained_bytes=retained_bytes+amount where id=true;
  return result;
end $$;

create function public.content_entry_cleanup(p_actor uuid,p_removed uuid[])
returns jsonb language plpgsql security definer set search_path='' as $$
declare freed bigint;
begin
  if not exists(select 1 from public.user_profiles where id=p_actor and is_admin) then
    raise exception 'UPLOAD_ADMIN_REQUIRED';
  end if;
  if cardinality(p_removed)>0 then
    perform 1 from mora_private.content_upload_budget where id=true for update;
    with done as (delete from mora_private.entry_cleanup_queue where upload_id=any(p_removed) returning bytes)
      select coalesce(sum(bytes),0) into freed from done;
    update mora_private.content_upload_budget set retained_bytes=greatest(0,retained_bytes-freed) where id=true;
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object('draftId',draft_id,'uploadId',upload_id))
    from (select draft_id,upload_id from mora_private.entry_cleanup_queue order by queued_at,upload_id limit 4) q),'[]'::jsonb);
end $$;
revoke all on function public.content_entry_delete_queued(uuid,text,text,bigint,boolean),
  public.content_entry_cleanup(uuid,uuid[]) from public,anon,authenticated;
grant execute on function public.content_entry_delete_queued(uuid,text,text,bigint,boolean),
  public.content_entry_cleanup(uuid,uuid[]) to service_role;
notify pgrst, 'reload schema';
commit;
