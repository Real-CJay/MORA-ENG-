-- Correct the local, unapplied content metadata foundation: content belongs to
-- an exact semester/department/stream module placement, not the shared module.
begin;

do $$ begin
 if exists(select 1 from public.curriculum_units) or exists(select 1 from public.curriculum_papers)
 then raise exception 'CONTENT_METADATA_NOT_EMPTY_REVIEW_REQUIRED'; end if;
end $$;

drop policy units_read on public.curriculum_units;
drop policy papers_read on public.curriculum_papers;
alter table public.curriculum_units drop constraint curriculum_units_module_id_unit_key_key;
alter table public.curriculum_units drop constraint curriculum_units_module_id_fkey;
alter table public.curriculum_units drop column module_id;
alter table public.curriculum_units add column placement_id text not null references public.curriculum_placements(id);
alter table public.curriculum_units add unique(placement_id,unit_key);
alter table public.curriculum_papers drop constraint curriculum_papers_module_id_paper_key_key;
alter table public.curriculum_papers drop constraint curriculum_papers_module_id_fkey;
alter table public.curriculum_papers drop column module_id;
alter table public.curriculum_papers add column placement_id text not null references public.curriculum_placements(id);
alter table public.curriculum_papers add unique(placement_id,paper_key);

create policy units_read on public.curriculum_units for select to anon,authenticated
 using (mora_private.curriculum_is_admin() or (status='published' and exists(
  select 1 from public.curriculum_placements p
  join public.curriculum_modules m on m.id=p.module_id and m.status='published'
  join public.curriculum_semesters se on se.id=p.semester_id and se.status='published'
  left join public.curriculum_departments d on d.id=p.department_id
  left join public.curriculum_streams s on s.id=p.stream_id
  left join public.curriculum_department_identities di on di.id=d.identity_id
  left join public.curriculum_stream_identities si on si.id=s.identity_id
  where p.id=placement_id and p.status='published'
   and (p.department_id is null or d.status='published')
   and (p.stream_id is null or s.status='published')
   and (d.identity_id is null or di.status='published')
   and (s.identity_id is null or si.status='published')
 )));
create policy papers_read on public.curriculum_papers for select to anon,authenticated
 using (mora_private.curriculum_is_admin() or (status='published' and exists(
  select 1 from public.curriculum_placements p
  join public.curriculum_modules m on m.id=p.module_id and m.status='published'
  join public.curriculum_semesters se on se.id=p.semester_id and se.status='published'
  left join public.curriculum_departments d on d.id=p.department_id
  left join public.curriculum_streams s on s.id=p.stream_id
  left join public.curriculum_department_identities di on di.id=d.identity_id
  left join public.curriculum_stream_identities si on si.id=s.identity_id
  where p.id=placement_id and p.status='published'
   and (p.department_id is null or d.status='published')
   and (p.stream_id is null or s.status='published')
   and (d.identity_id is null or di.status='published')
   and (s.identity_id is null or si.status='published')
 )));

create or replace function mora_private.curriculum_write(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint)
returns bigint language plpgsql security definer set search_path='' as $$
declare current_revision bigint; old_row jsonb; next_row jsonb; allowed text[]; key_name text; placement_row public.curriculum_placements;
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
 if p_action='create' then allowed:=allowed||array['placement_id',key_name]; end if;
 if exists(select 1 from jsonb_object_keys(p_patch) k where not (k=any(allowed))) then raise exception 'UNKNOWN_OR_IMMUTABLE_FIELD'; end if;
 if (p_patch ? 'label' and jsonb_typeof(p_patch->'label')<>'string')
 or (p_patch ? 'status' and jsonb_typeof(p_patch->'status')<>'string')
 or (p_patch ? 'placement_id' and jsonb_typeof(p_patch->'placement_id')<>'string')
 or (p_patch ? 'paper_key' and jsonb_typeof(p_patch->'paper_key')<>'string')
 or (p_patch ? 'unit_key' and (jsonb_typeof(p_patch->'unit_key')<>'number' or (p_patch->>'unit_key') !~ '^[0-9]+$'))
 or (p_patch ? 'sort_order' and (jsonb_typeof(p_patch->'sort_order')<>'number' or (p_patch->>'sort_order') !~ '^-?[0-9]+$'))
 then raise exception 'INVALID_CATALOG_FIELD_TYPE'; end if;
 next_row:=coalesce(old_row,jsonb_build_object('id',p_id,'status','draft','sort_order',0))||p_patch;
 if p_action='create' and next_row->>'status'<>'draft' then raise exception 'CREATE_AS_DRAFT'; end if;
 if p_action='archive' then next_row:=next_row||'{"status":"archived"}'::jsonb; end if;
 select * into placement_row from public.curriculum_placements where id=next_row->>'placement_id';
 if placement_row.id is null then raise exception 'INVALID_PLACEMENT_PARENT'; end if;
 if p_action<>'archive' and (placement_row.status='archived'
  or exists(select 1 from public.curriculum_modules where id=placement_row.module_id and status='archived')
  or exists(select 1 from public.curriculum_semesters where id=placement_row.semester_id and status='archived')
  or (placement_row.department_id is not null and exists(select 1 from public.curriculum_departments where id=placement_row.department_id and status='archived'))
  or (placement_row.stream_id is not null and exists(select 1 from public.curriculum_streams where id=placement_row.stream_id and status='archived')))
 then raise exception 'PARENT_ARCHIVED'; end if;
 if next_row->>'status'='published' and (placement_row.status<>'published'
  or not exists(select 1 from public.curriculum_modules where id=placement_row.module_id and status='published')
  or not exists(select 1 from public.curriculum_semesters where id=placement_row.semester_id and status='published')
  or (placement_row.department_id is not null and not exists(select 1 from public.curriculum_departments where id=placement_row.department_id and status='published'))
  or (placement_row.stream_id is not null and not exists(select 1 from public.curriculum_streams where id=placement_row.stream_id and status='published')))
 then raise exception 'PARENT_NOT_PUBLISHED'; end if;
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

create or replace function public.curriculum_snapshot(p_admin boolean default false) returns jsonb language plpgsql stable security invoker set search_path='' as $$
begin
 if p_admin is null then raise exception 'INVALID_CATALOG_VISIBILITY'; end if;
 if p_admin and not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
 return (
 with di as (select * from public.curriculum_department_identities where p_admin or status='published'),
 si as (select * from public.curriculum_stream_identities where p_admin or (status='published' and department_identity_id in(select id from di))),
 se as (select * from public.curriculum_semesters where p_admin or status='published'),
 de as (select d.*,coalesce(i.label,d.label) as canonical_label from public.curriculum_departments d left join di i on i.id=d.identity_id where p_admin or (d.status='published' and d.semester_id in(select id from se) and (d.identity_id is null or i.id is not null))),
 st as (select s.*,coalesce(i.label,s.label) as canonical_label from public.curriculum_streams s left join si i on i.id=s.identity_id where p_admin or (s.status='published' and s.department_id in(select id from de) and (s.identity_id is null or i.id is not null))),
 mo as (select * from public.curriculum_modules where p_admin or status='published'),
 pl as (select * from public.curriculum_placements where p_admin or (status='published' and module_id in(select id from mo) and semester_id in(select id from se) and (department_id is null or department_id in(select id from de)) and (stream_id is null or stream_id in(select id from st)))),
 un as (select * from public.curriculum_units where p_admin or (status='published' and placement_id in(select id from pl))),
 pa as (select * from public.curriculum_papers where p_admin or (status='published' and placement_id in(select id from pl)))
 select jsonb_build_object('schemaVersion',1,'identityVersion',1,'contentMetadataVersion',2,'visibility',case when p_admin then 'admin' else 'published' end,'revision',(select revision from public.curriculum_revision),
 'department_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from di c),'[]'::jsonb),'stream_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from si c),'[]'::jsonb),
 'semesters',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from se c),'[]'::jsonb),'departments',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from de c),'[]'::jsonb),
 'streams',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from st c),'[]'::jsonb),'modules',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from mo c),'[]'::jsonb),
 'placements',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from pl c),'[]'::jsonb),'units',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from un c),'[]'::jsonb),'papers',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from pa c),'[]'::jsonb)));
end $$;

update public.curriculum_revision set revision=revision+1 where singleton;
notify pgrst,'reload schema';
commit;
