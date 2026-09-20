-- Additive catalog metadata only: no question, progress, manifest or R2 changes.
begin;

create table public.curriculum_units (
 id text primary key check (id ~ '^[a-z][a-z0-9_-]{0,63}$'),
 module_id text not null references public.curriculum_modules(id),
 unit_key integer not null check (unit_key > 0),
 label text not null check (length(btrim(label)) > 0 and length(label) <= 120),
 status text not null default 'draft' check (status in ('draft','published','archived')),
 sort_order integer not null default 0,
 unique(module_id,unit_key)
);
create table public.curriculum_papers (
 id text primary key check (id ~ '^[a-z][a-z0-9_-]{0,63}$'),
 module_id text not null references public.curriculum_modules(id),
 paper_key text not null check (length(paper_key) between 1 and 120 and paper_key=btrim(paper_key)),
 label text not null check (length(btrim(label)) > 0 and length(label) <= 120),
 status text not null default 'draft' check (status in ('draft','published','archived')),
 sort_order integer not null default 0,
 unique(module_id,paper_key)
);
-- Unique indexes above also cover module lookups. No content-derived seed data.
alter table public.curriculum_units enable row level security;
alter table public.curriculum_papers enable row level security;
revoke all on public.curriculum_units,public.curriculum_papers from public,anon,authenticated;
grant select on public.curriculum_units,public.curriculum_papers to anon,authenticated;
create policy units_read on public.curriculum_units for select to anon,authenticated
 using (mora_private.curriculum_is_admin() or (status='published' and exists
 (select 1 from public.curriculum_modules m where m.id=module_id and m.status='published')));
create policy papers_read on public.curriculum_papers for select to anon,authenticated
 using (mora_private.curriculum_is_admin() or (status='published' and exists
 (select 1 from public.curriculum_modules m where m.id=module_id and m.status='published')));

-- Preserve the existing seven-entity implementation, accessible only internally.
alter function mora_private.curriculum_write(text,text,text,jsonb,bigint) rename to curriculum_write_structure;
revoke all on function mora_private.curriculum_write_structure(text,text,text,jsonb,bigint) from public,anon,authenticated;
create function mora_private.curriculum_write(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint)
returns bigint language plpgsql security definer set search_path='' as $$
declare current_revision bigint; old_row jsonb; next_row jsonb; allowed text[]; key_name text; parent_status text;
begin
 if not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
 if p_entity is null or p_entity not in ('units','papers') then
  return mora_private.curriculum_write_structure(p_entity,p_action,p_id,p_patch,p_revision);
 end if;
 if p_action is null or p_action not in ('create','update','archive') or p_id is null
 or p_id !~ '^[a-z][a-z0-9_-]{0,63}$' or p_patch is null or jsonb_typeof(p_patch)<>'object'
 then raise exception 'INVALID_CATALOG_WRITE'; end if;
 select revision into current_revision from public.curriculum_revision where singleton for update;
 if p_revision is distinct from current_revision then raise exception 'CATALOG_CONFLICT' using errcode='40001'; end if;
 execute format('select to_jsonb(t) from public.%I t where id=$1','curriculum_'||p_entity) into old_row using p_id;
 if p_action='create' and old_row is not null then raise exception 'CATALOG_ID_EXISTS'; end if;
 if p_action<>'create' and old_row is null then raise exception 'CATALOG_NOT_FOUND'; end if;
 if old_row->>'status'='archived' then raise exception 'ARCHIVED_READ_ONLY'; end if;
 key_name:=case when p_entity='units' then 'unit_key' else 'paper_key' end;
 allowed:=array['label','status','sort_order'];
 if p_action='create' then allowed:=allowed||array['module_id',key_name]; end if;
 if exists(select 1 from jsonb_object_keys(p_patch) k where not (k=any(allowed))) then raise exception 'UNKNOWN_OR_IMMUTABLE_FIELD'; end if;
 -- Reject lossy coercion (e.g. fractional unit numbers rounded by record conversion).
 if (p_patch ? 'label' and jsonb_typeof(p_patch->'label')<>'string')
 or (p_patch ? 'status' and jsonb_typeof(p_patch->'status')<>'string')
 or (p_patch ? 'module_id' and jsonb_typeof(p_patch->'module_id')<>'string')
 or (p_patch ? 'paper_key' and jsonb_typeof(p_patch->'paper_key')<>'string')
 or (p_patch ? 'unit_key' and (jsonb_typeof(p_patch->'unit_key')<>'number' or (p_patch->>'unit_key') !~ '^[0-9]+$'))
 or (p_patch ? 'sort_order' and (jsonb_typeof(p_patch->'sort_order')<>'number' or (p_patch->>'sort_order') !~ '^-?[0-9]+$'))
 then raise exception 'INVALID_CATALOG_FIELD_TYPE'; end if;
 next_row:=coalesce(old_row,jsonb_build_object('id',p_id,'status','draft','sort_order',0))||p_patch;
 if p_action='create' and next_row->>'status'<>'draft' then raise exception 'CREATE_AS_DRAFT'; end if;
 if p_action='archive' then next_row:=next_row||'{"status":"archived"}'::jsonb; end if;
 select status into parent_status from public.curriculum_modules where id=next_row->>'module_id';
 if parent_status is null then raise exception 'INVALID_MODULE_PARENT'; end if;
 if p_action<>'archive' and parent_status='archived' then raise exception 'PARENT_ARCHIVED'; end if;
 if next_row->>'status'='published' and parent_status<>'published' then raise exception 'PARENT_NOT_PUBLISHED'; end if;
 if p_entity='units' then
  if p_action='create' then insert into public.curriculum_units select * from jsonb_populate_record(null::public.curriculum_units,next_row);
  else update public.curriculum_units t set (label,status,sort_order)=(select label,status,sort_order from jsonb_populate_record(null::public.curriculum_units,next_row)) where t.id=p_id; end if;
 else
  if p_action='create' then insert into public.curriculum_papers select * from jsonb_populate_record(null::public.curriculum_papers,next_row);
  else update public.curriculum_papers t set (label,status,sort_order)=(select label,status,sort_order from jsonb_populate_record(null::public.curriculum_papers,next_row)) where t.id=p_id; end if;
 end if;
 update public.curriculum_revision set revision=revision+1 where singleton returning revision into current_revision;
 return current_revision;
end $$;
revoke all on function mora_private.curriculum_write(text,text,text,jsonb,bigint) from public,anon,authenticated;
grant execute on function mora_private.curriculum_write(text,text,text,jsonb,bigint) to authenticated;
create or replace function public.curriculum_write(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint)
returns bigint language sql security invoker set search_path='' as $$
 select mora_private.curriculum_write(p_entity,p_action,p_id,p_patch,p_revision)
$$;
revoke all on function public.curriculum_write(text,text,text,jsonb,bigint) from public,anon,authenticated;
grant execute on function public.curriculum_write(text,text,text,jsonb,bigint) to authenticated;

create or replace function public.curriculum_snapshot(p_admin boolean default false) returns jsonb language plpgsql stable security invoker set search_path='' as $$
begin
 if p_admin is null then raise exception 'INVALID_CATALOG_VISIBILITY'; end if;
 if p_admin and not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
 return (
 with di as (select * from public.curriculum_department_identities where p_admin or status='published'),
 si as (select * from public.curriculum_stream_identities where p_admin or (status='published' and department_identity_id in(select id from di))),
 se as (select * from public.curriculum_semesters where p_admin or status='published'),
 de as (select d.*,coalesce(i.label,d.label) as canonical_label from public.curriculum_departments d left join di i on i.id=d.identity_id
 where p_admin or (d.status='published' and d.semester_id in(select id from se) and (d.identity_id is null or i.id is not null))),
 st as (select s.*,coalesce(i.label,s.label) as canonical_label from public.curriculum_streams s left join si i on i.id=s.identity_id
 where p_admin or (s.status='published' and s.department_id in(select id from de) and (s.identity_id is null or i.id is not null))),
 mo as (select * from public.curriculum_modules where p_admin or status='published'),
 pl as (select * from public.curriculum_placements where p_admin or (status='published' and module_id in(select id from mo) and semester_id in(select id from se)
 and (department_id is null or department_id in(select id from de)) and (stream_id is null or stream_id in(select id from st)))),
 un as (select * from public.curriculum_units where p_admin or (status='published' and module_id in(select id from mo))),
 pa as (select * from public.curriculum_papers where p_admin or (status='published' and module_id in(select id from mo)))
 select jsonb_build_object('schemaVersion',1,'identityVersion',1,'contentMetadataVersion',1,'visibility',case when p_admin then 'admin' else 'published' end,'revision',(select revision from public.curriculum_revision),
 'department_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from di c),'[]'::jsonb),
 'stream_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from si c),'[]'::jsonb),
 'semesters',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from se c),'[]'::jsonb),
 'departments',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from de c),'[]'::jsonb),
 'streams',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from st c),'[]'::jsonb),
 'modules',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from mo c),'[]'::jsonb),
 'placements',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from pl c),'[]'::jsonb),
 'units',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from un c),'[]'::jsonb),
 'papers',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from pa c),'[]'::jsonb)));
end $$;
revoke all on function public.curriculum_snapshot(boolean) from public,anon,authenticated;
grant execute on function public.curriculum_snapshot(boolean) to anon,authenticated;
update public.curriculum_revision set revision=revision+1 where singleton;
notify pgrst,'reload schema';
commit;
