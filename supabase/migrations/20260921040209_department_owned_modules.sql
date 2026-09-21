begin;

alter table public.curriculum_modules
 add column department_identity_id text references public.curriculum_department_identities(id);
create index curriculum_modules_department_identity_idx
 on public.curriculum_modules(department_identity_id) where department_identity_id is not null;

alter function mora_private.curriculum_write_structure(text,text,text,jsonb,bigint)
 rename to curriculum_write_structure_v1;
revoke all on function mora_private.curriculum_write_structure_v1(text,text,text,jsonb,bigint)
 from public,anon,authenticated;

create function mora_private.curriculum_write_structure(p_entity text,p_action text,p_id text,p_patch jsonb,p_revision bigint)
returns bigint language plpgsql security definer set search_path='' as $$
declare next_revision bigint; owner_id text; placement public.curriculum_placements; dep public.curriculum_departments; module_patch jsonb; placement_patch jsonb; placement_id text;
begin
 if not mora_private.curriculum_is_admin() then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;

 if p_entity='module_placements' then
  if p_action<>'create' or p_patch is null or jsonb_typeof(p_patch)<>'object'
   or exists(select 1 from jsonb_object_keys(p_patch) k where k not in
    ('placement_id','label','description','sort_order','status','semester_id','department_id','stream_id','department_identity_id'))
  then raise exception 'INVALID_CATALOG_WRITE'; end if;
  placement_id:=p_patch->>'placement_id';owner_id:=p_patch->>'department_identity_id';
  if placement_id is null or owner_id is null or p_patch->>'department_id' is null
   or coalesce(p_patch->>'status','draft')<>'draft' then raise exception 'INVALID_DEPARTMENT_MODULE'; end if;
  select * into dep from public.curriculum_departments where id=p_patch->>'department_id';
  if dep.id is null or dep.semester_id<>p_patch->>'semester_id' or dep.identity_id is distinct from owner_id
   then raise exception 'INVALID_DEPARTMENT_MODULE'; end if;
  if not exists(select 1 from public.curriculum_department_identities where id=owner_id and status<>'archived')
   then raise exception 'INVALID_DEPARTMENT_MODULE'; end if;
  if p_patch->>'stream_id' is not null and not exists(select 1 from public.curriculum_streams where id=p_patch->>'stream_id' and department_id=dep.id)
   then raise exception 'INVALID_STREAM_PARENT'; end if;
  module_patch:=p_patch-array['placement_id','semester_id','department_id','stream_id','department_identity_id'];
  next_revision:=mora_private.curriculum_write_structure_v1('modules','create',p_id,module_patch,p_revision);
  update public.curriculum_modules set department_identity_id=owner_id where id=p_id;
  placement_patch:=jsonb_build_object('module_id',p_id,'semester_id',p_patch->>'semester_id','department_id',p_patch->>'department_id',
   'stream_id',p_patch->'stream_id','status','draft','sort_order',coalesce(p_patch->'sort_order','0'::jsonb));
  return mora_private.curriculum_write_structure_v1('placements','create',placement_id,placement_patch,next_revision);
 end if;

 if p_entity='modules' and p_action='create' and p_patch ? 'department_identity_id' then
  owner_id:=p_patch->>'department_identity_id';
  if not exists(select 1 from public.curriculum_department_identities where id=owner_id and status<>'archived')
   then raise exception 'INVALID_DEPARTMENT_MODULE'; end if;
  if p_patch->>'status'='published' and not exists(select 1 from public.curriculum_department_identities where id=owner_id and status='published')
   then raise exception 'PARENT_NOT_PUBLISHED'; end if;
  next_revision:=mora_private.curriculum_write_structure_v1(p_entity,p_action,p_id,p_patch-'department_identity_id',p_revision);
  update public.curriculum_modules set department_identity_id=owner_id where id=p_id;
  return next_revision;
 end if;

 if p_entity='modules' and p_action='update' and p_patch->>'status'='published' then
  select department_identity_id into owner_id from public.curriculum_modules where id=p_id;
  if owner_id is not null and not exists(select 1 from public.curriculum_department_identities where id=owner_id and status='published')
   then raise exception 'PARENT_NOT_PUBLISHED'; end if;
 end if;

 if p_entity='placements' then
  if p_action='create' then
   select department_identity_id into owner_id from public.curriculum_modules where id=p_patch->>'module_id';
   dep.id:=p_patch->>'department_id';
  else
   select * into placement from public.curriculum_placements where id=p_id;
   select department_identity_id into owner_id from public.curriculum_modules where id=placement.module_id;
   dep.id:=placement.department_id;
  end if;
  if owner_id is not null and (dep.id is null or not exists(select 1 from public.curriculum_departments where id=dep.id and identity_id=owner_id))
   then raise exception 'DEPARTMENT_MODULE_SCOPE_MISMATCH'; end if;
 end if;

 return mora_private.curriculum_write_structure_v1(p_entity,p_action,p_id,p_patch,p_revision);
end $$;
revoke all on function mora_private.curriculum_write_structure(text,text,text,jsonb,bigint) from public,anon,authenticated;

drop policy published_read on public.curriculum_modules;
create policy published_read on public.curriculum_modules for select to anon,authenticated using(
 mora_private.curriculum_is_admin() or (status='published' and
  (department_identity_id is null or exists(select 1 from public.curriculum_department_identities i where i.id=department_identity_id and i.status='published'))));
drop policy published_read on public.curriculum_placements;
create policy published_read on public.curriculum_placements for select to anon,authenticated using(
 mora_private.curriculum_is_admin() or (status='published'
  and exists(select 1 from public.curriculum_modules m where m.id=module_id and m.status='published'
   and (m.department_identity_id is null or exists(select 1 from public.curriculum_departments d where d.id=department_id and d.identity_id=m.department_identity_id)))
  and exists(select 1 from public.curriculum_semesters se where se.id=semester_id and se.status='published')
  and (department_id is null or exists(select 1 from public.curriculum_departments d left join public.curriculum_department_identities di on di.id=d.identity_id where d.id=department_id and d.status='published' and (d.identity_id is null or di.status='published')))
  and (stream_id is null or exists(select 1 from public.curriculum_streams s left join public.curriculum_stream_identities si on si.id=s.identity_id where s.id=stream_id and s.status='published' and (s.identity_id is null or si.status='published')))));

update public.curriculum_revision set revision=revision+1 where singleton;
notify pgrst,'reload schema';
commit;
