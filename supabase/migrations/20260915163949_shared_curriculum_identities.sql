-- Stage 12.2. Additive identities; no automatic mapping or progress changes.
begin;
create table public.curriculum_department_identities(
 id text primary key check(id ~ '^[a-z][a-z0-9_-]{0,63}$'),
 label text not null check(length(btrim(label)) between 1 and 160),
 status text not null default 'draft' check(status in ('draft','published','archived')),
 sort_order integer not null default 0);
create table public.curriculum_stream_identities(
 id text primary key check(id ~ '^[a-z][a-z0-9_-]{0,63}$'),
 label text not null check(length(btrim(label)) between 1 and 160),
 status text not null default 'draft' check(status in ('draft','published','archived')),
 sort_order integer not null default 0,
 department_identity_id text not null references public.curriculum_department_identities(id));
create index curriculum_stream_identity_parent on public.curriculum_stream_identities(department_identity_id);
create unique index curriculum_department_identity_label on public.curriculum_department_identities(lower(btrim(label)));
create unique index curriculum_stream_identity_label on public.curriculum_stream_identities(department_identity_id,lower(btrim(label)));
alter table public.curriculum_departments add column identity_id text references public.curriculum_department_identities(id);
alter table public.curriculum_streams add column identity_id text references public.curriculum_stream_identities(id);
create unique index curriculum_department_identity_semester on public.curriculum_departments(identity_id,semester_id) where identity_id is not null;
create unique index curriculum_stream_identity_department on public.curriculum_streams(identity_id,department_id) where identity_id is not null;
alter table public.curriculum_department_identities enable row level security;
alter table public.curriculum_stream_identities enable row level security;
revoke all on public.curriculum_department_identities,public.curriculum_stream_identities from public,anon,authenticated;
grant select on public.curriculum_department_identities,public.curriculum_stream_identities to anon,authenticated;
create policy published_read on public.curriculum_department_identities for select to anon,authenticated using(status='published' or (select mora_private.curriculum_is_admin()));
create policy published_read on public.curriculum_stream_identities for select to anon,authenticated using((status='published' and exists(select 1 from public.curriculum_department_identities i where i.id=department_identity_id and i.status='published')) or (select mora_private.curriculum_is_admin()));
-- These restrictive policies also protect direct table reads.
create policy identity_read on public.curriculum_departments as restrictive for select to anon,authenticated using(
 (select mora_private.curriculum_is_admin()) or identity_id is null or exists(select 1 from public.curriculum_department_identities i where i.id=identity_id and i.status='published'));
create policy identity_read on public.curriculum_streams as restrictive for select to anon,authenticated using(
 (select mora_private.curriculum_is_admin()) or ((identity_id is null or exists(select 1 from public.curriculum_stream_identities i where i.id=identity_id and i.status='published'))
 and exists(select 1 from public.curriculum_departments d where d.id=department_id)));

create or replace function mora_private.curriculum_write(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint) returns bigint
language plpgsql security definer set search_path='' as $$
declare current_revision bigint; old_row jsonb; next_row jsonb; allowed text[]; target text; identity_row jsonb;
begin
 if not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
 if p_entity is null or p_entity not in ('semesters','departments','streams','modules','placements','department_identities','stream_identities') or p_action is null or p_action not in ('create','update','archive') or p_id is null or p_id !~ '^[a-z][a-z0-9_-]{0,63}$' or jsonb_typeof(p_patch) is distinct from 'object' then raise exception 'INVALID_CATALOG_WRITE'; end if;
 select revision into current_revision from public.curriculum_revision where singleton for update;
 if p_revision is distinct from current_revision then raise exception 'CATALOG_CONFLICT' using errcode='40001'; end if;
 target:='curriculum_'||p_entity;
 execute format('select to_jsonb(c) from public.%I c where id=$1',target) into old_row using p_id;
 if p_action='create' and old_row is not null then raise exception 'CATALOG_ID_EXISTS'; end if;
 if p_action<>'create' and old_row is null then raise exception 'CATALOG_NOT_FOUND'; end if;
 if old_row->>'status'='archived' then raise exception 'ARCHIVED_READ_ONLY'; end if;
 if p_action<>'create' and (
  (p_patch ? 'semester_id' and p_patch->>'semester_id' is distinct from old_row->>'semester_id') or
  (p_patch ? 'department_id' and p_patch->>'department_id' is distinct from old_row->>'department_id') or
  (p_patch ? 'department_identity_id' and p_patch->>'department_identity_id' is distinct from old_row->>'department_identity_id') or
  (p_patch ? 'stream_id' and p_patch->>'stream_id' is distinct from old_row->>'stream_id') or
  (p_patch ? 'module_id' and p_patch->>'module_id' is distinct from old_row->>'module_id') or
  (p_patch ? 'kind' and p_patch->>'kind' is distinct from old_row->>'kind') or
  (old_row->>'identity_id' is not null and p_patch ? 'identity_id' and p_patch->>'identity_id' is distinct from old_row->>'identity_id')
 ) then raise exception 'IMMUTABLE_PARENT_OR_IDENTITY'; end if;
 case p_entity
 when 'department_identities' then allowed:=array['label','status','sort_order']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0}'::jsonb);
 when 'stream_identities' then allowed:=array['label','status','sort_order','department_identity_id']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0}'::jsonb);
 when 'semesters' then allowed:=array['label','status','sort_order','kind']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0,"kind":"common"}'::jsonb);
 when 'departments' then allowed:=array['label','status','sort_order','semester_id','identity_id']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0}'::jsonb);
 when 'streams' then allowed:=array['label','status','sort_order','department_id','identity_id']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0}'::jsonb);
 when 'modules' then allowed:=array['label','status','sort_order','description','color','icon','content_kind']; next_row:=coalesce(old_row,'{"label":"","status":"draft","sort_order":0,"description":"","color":"#6c8bef","icon":"book","content_kind":"none"}'::jsonb);
 when 'placements' then allowed:=array['module_id','semester_id','department_id','stream_id','status','sort_order']; next_row:=coalesce(old_row,'{"department_id":null,"stream_id":null,"status":"draft","sort_order":0}'::jsonb);
 end case;
 if exists(select 1 from jsonb_object_keys(p_patch) k where not (k=any(allowed))) then raise exception 'UNKNOWN_OR_IMMUTABLE_FIELD'; end if;
 next_row:=next_row||p_patch||jsonb_build_object('id',p_id);
 if p_entity in ('departments','streams') then
  if (p_action='create' or p_patch ? 'identity_id') and next_row->>'identity_id' is null then raise exception 'IDENTITY_REQUIRED'; end if;
  if next_row->>'identity_id' is not null then
   execute format('select to_jsonb(i) from public.%I i where id=$1','curriculum_'||case when p_entity='departments' then 'department_identities' else 'stream_identities' end)
    into identity_row using next_row->>'identity_id';
   if identity_row is null or (identity_row->>'status'='archived' and (p_action='create' or p_patch ? 'identity_id')) then raise exception 'INVALID_IDENTITY'; end if;
   if p_entity='streams' and not exists(select 1 from public.curriculum_departments d where d.id=next_row->>'department_id' and d.identity_id=identity_row->>'department_identity_id') then raise exception 'STREAM_IDENTITY_PARENT_MISMATCH'; end if;
   if p_patch ? 'label' and p_patch->>'label' is distinct from identity_row->>'label' then raise exception 'EDIT_SHARED_IDENTITY_LABEL'; end if;
   next_row:=next_row||jsonb_build_object('label',identity_row->>'label');
  end if;
 end if;
 if p_action='archive' then next_row:=next_row||'{"status":"archived"}'::jsonb; end if;
 if p_entity='departments' and not exists(select 1 from public.curriculum_semesters where id=next_row->>'semester_id' and kind='departmental') then raise exception 'INVALID_DEPARTMENT_PARENT'; end if;
 if p_entity='semesters' and next_row->>'kind'='common' and exists(select 1 from public.curriculum_departments where semester_id=p_id) then raise exception 'SEMESTER_HAS_DEPARTMENTS'; end if;
 if next_row->>'status'='published' then
  if p_entity in ('departments','streams') and next_row->>'identity_id' is not null and identity_row->>'status'<>'published' then raise exception 'IDENTITY_NOT_PUBLISHED'; end if;
  if p_entity='stream_identities' and not exists(select 1 from public.curriculum_department_identities where id=next_row->>'department_identity_id' and status='published') then raise exception 'PARENT_NOT_PUBLISHED'; end if;
  if p_entity in ('departments','placements') and not exists(select 1 from public.curriculum_semesters where id=next_row->>'semester_id' and status='published') then raise exception 'PARENT_NOT_PUBLISHED'; end if;
  if p_entity='streams' and not exists(select 1 from public.curriculum_departments d join public.curriculum_semesters s on s.id=d.semester_id where d.id=next_row->>'department_id' and d.status='published' and s.status='published') then raise exception 'PARENT_NOT_PUBLISHED'; end if;
  if p_entity in ('streams','placements') and next_row->>'department_id' is not null and exists(
 select 1 from public.curriculum_departments d join public.curriculum_department_identities i on i.id=d.identity_id
 where d.id=next_row->>'department_id' and i.status<>'published') then raise exception 'IDENTITY_NOT_PUBLISHED'; end if;
 if p_entity='placements' and next_row->>'stream_id' is not null and exists(
 select 1 from public.curriculum_streams s join public.curriculum_stream_identities i on i.id=s.identity_id
 where s.id=next_row->>'stream_id' and i.status<>'published') then raise exception 'IDENTITY_NOT_PUBLISHED'; end if;
 if p_entity='placements' then
   if not exists(select 1 from public.curriculum_modules where id=next_row->>'module_id' and status='published') then raise exception 'MODULE_NOT_PUBLISHED'; end if;
   if next_row->>'department_id' is not null and not exists(select 1 from public.curriculum_departments where id=next_row->>'department_id' and status='published') then raise exception 'PARENT_NOT_PUBLISHED'; end if;
   if next_row->>'stream_id' is not null and not exists(select 1 from public.curriculum_streams where id=next_row->>'stream_id' and status='published') then raise exception 'PARENT_NOT_PUBLISHED'; end if;
  end if;
 end if;
 case p_entity
 when 'department_identities' then
 if p_action='create' then insert into public.curriculum_department_identities select * from jsonb_populate_record(null::public.curriculum_department_identities,next_row);
 else update public.curriculum_department_identities t set (label,status,sort_order)=(select label,status,sort_order from jsonb_populate_record(null::public.curriculum_department_identities,next_row)) where t.id=p_id; end if;
 when 'stream_identities' then
 if p_action='create' then insert into public.curriculum_stream_identities select * from jsonb_populate_record(null::public.curriculum_stream_identities,next_row);
 else update public.curriculum_stream_identities t set (label,status,sort_order)=(select label,status,sort_order from jsonb_populate_record(null::public.curriculum_stream_identities,next_row)) where t.id=p_id; end if;
 when 'semesters' then
 if p_action='create' then insert into public.curriculum_semesters select * from jsonb_populate_record(null::public.curriculum_semesters,next_row);
 else update public.curriculum_semesters t set (label,status,sort_order,kind)=(select label,status,sort_order,kind from jsonb_populate_record(null::public.curriculum_semesters,next_row)) where t.id=p_id; end if;
 when 'departments' then
 if p_action='create' then insert into public.curriculum_departments select * from jsonb_populate_record(null::public.curriculum_departments,next_row);
 else update public.curriculum_departments t set (label,status,sort_order,semester_id,identity_id)=(select label,status,sort_order,semester_id,identity_id from jsonb_populate_record(null::public.curriculum_departments,next_row)) where t.id=p_id; end if;
 when 'streams' then
 if p_action='create' then insert into public.curriculum_streams select * from jsonb_populate_record(null::public.curriculum_streams,next_row);
 else update public.curriculum_streams t set (label,status,sort_order,department_id,identity_id)=(select label,status,sort_order,department_id,identity_id from jsonb_populate_record(null::public.curriculum_streams,next_row)) where t.id=p_id; end if;
 when 'modules' then
 if p_action='create' then insert into public.curriculum_modules select * from jsonb_populate_record(null::public.curriculum_modules,next_row);
 else update public.curriculum_modules t set (label,status,sort_order,description,color,icon,content_kind)=(select label,status,sort_order,description,color,icon,content_kind from jsonb_populate_record(null::public.curriculum_modules,next_row)) where t.id=p_id; end if;
 when 'placements' then
 if p_action='create' then insert into public.curriculum_placements select * from jsonb_populate_record(null::public.curriculum_placements,next_row);
 else update public.curriculum_placements t set (module_id,semester_id,department_id,stream_id,status,sort_order)=(select module_id,semester_id,department_id,stream_id,status,sort_order from jsonb_populate_record(null::public.curriculum_placements,next_row)) where t.id=p_id; end if;
 end case;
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
 de as (select d.*,coalesce(i.label,d.label) as canonical_label from public.curriculum_departments d left join di i on i.id=d.identity_id
 where p_admin or (d.status='published' and d.semester_id in(select id from se) and (d.identity_id is null or i.id is not null))),
 st as (select s.*,coalesce(i.label,s.label) as canonical_label from public.curriculum_streams s left join si i on i.id=s.identity_id
 where p_admin or (s.status='published' and s.department_id in(select id from de) and (s.identity_id is null or i.id is not null))),
 mo as (select * from public.curriculum_modules where p_admin or status='published'),
 pl as (select * from public.curriculum_placements where p_admin or (status='published' and module_id in(select id from mo) and semester_id in(select id from se)
 and (department_id is null or department_id in(select id from de)) and (stream_id is null or stream_id in(select id from st))))
 select jsonb_build_object('schemaVersion',1,'identityVersion',1,'visibility',case when p_admin then 'admin' else 'published' end,'revision',(select revision from public.curriculum_revision),
 'department_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from di c),'[]'::jsonb),
 'stream_identities',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from si c),'[]'::jsonb),
 'semesters',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from se c),'[]'::jsonb),
 'departments',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from de c),'[]'::jsonb),
 'streams',coalesce((select jsonb_agg((to_jsonb(c)-'canonical_label')||jsonb_build_object('label',canonical_label) order by sort_order,id) from st c),'[]'::jsonb),
 'modules',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from mo c),'[]'::jsonb),
 'placements',coalesce((select jsonb_agg(to_jsonb(c) order by sort_order,id) from pl c),'[]'::jsonb)));
end $$;
-- Old clients retain the schema-v1 surface. New admin controls require identityVersion=1.
update public.curriculum_revision set revision=revision+1 where singleton;
notify pgrst,'reload schema';
commit;
