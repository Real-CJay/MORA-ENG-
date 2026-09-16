-- Stage 12.3.b: private upload reservations only; no publish or progress writes.
begin;
create table mora_private.content_upload_budget (
 id boolean primary key default true check(id),
 retained_bytes bigint not null default 0 check(retained_bytes >= 0),
 day_start date not null default (now() at time zone 'UTC')::date,
 day_bytes bigint not null default 0 check(day_bytes >= 0),
 minute_start timestamptz not null default now(),
 requests integer not null default 0 check(requests >= 0)
);
insert into mora_private.content_upload_budget(id) values(true);
create table mora_private.content_drafts (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null,
 operation_id uuid not null,
 module_key text not null references public.curriculum_modules(id),
 created_at timestamptz not null default now(),
 state text not null default 'draft' check(state='draft'),
 unique(owner_id,operation_id)
);
create index content_drafts_module on mora_private.content_drafts(module_key);
create table mora_private.content_uploads (
 id uuid primary key default gen_random_uuid(),
 draft_id uuid not null references mora_private.content_drafts(id),
 owner_id uuid not null,
 operation_id uuid not null,
 kind text not null check(kind in ('image','pack')),
 filename text not null check(filename ~ '^[A-Za-z0-9][A-Za-z0-9_.-]{0,119}$'),
 mime text not null check(mime in ('image/png','image/jpeg','image/webp','application/json')),
 bytes integer not null check(bytes between 1 and 2097152),
 sha256 text not null check(sha256 ~ '^[0-9a-f]{64}$'),
 state text not null default 'reserved' check(state in ('reserved','stored_unvalidated')),
 created_at timestamptz not null default now(),
 stored_at timestamptz,
 unique(owner_id,operation_id)
);
create index content_uploads_draft on mora_private.content_uploads(draft_id);
alter table mora_private.content_upload_budget enable row level security;
alter table mora_private.content_drafts enable row level security;
alter table mora_private.content_uploads enable row level security;
revoke all on mora_private.content_upload_budget,mora_private.content_drafts,mora_private.content_uploads from public,anon,authenticated,service_role;

-- Service-only wrapper: the Edge Function verifies the user token; SQL checks
-- the current protected admin flag. Clients cannot attest storage or hashes.
create function mora_private.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
 budget mora_private.content_upload_budget;
 draft mora_private.content_drafts;
 slot mora_private.content_uploads;
 allowed text[];
 nbytes bigint;
 ncount bigint;
 utc_today date := (clock_timestamp() at time zone 'UTC')::date;
begin
 if p_actor is null or not exists(select 1 from public.user_profiles where id=p_actor and is_admin=true) then
  raise exception 'UPLOAD_ADMIN_REQUIRED';
 end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' or pg_column_size(p_payload)>262144 then raise exception 'UPLOAD_INVALID_INPUT'; end if;
 case p_action
  when 'begin' then allowed:=array['operationId','moduleKey'];
  when 'reserve' then allowed:=array['operationId','draftId','kind','filename','mime','bytes','sha256'];
  when 'status' then allowed:=array['draftId'];
  when 'slot' then allowed:=array['uploadId'];
  when 'stored' then allowed:=array['uploadId','bytes','sha256'];
  else raise exception 'UPLOAD_INVALID_ACTION';
 end case;
 if exists(select 1 from jsonb_object_keys(p_payload) k where not k=any(allowed))
  or not p_payload ?& allowed
  or exists(select 1 from jsonb_each(p_payload) e where jsonb_typeof(e.value) is distinct from case when e.key='bytes' then 'number' else 'string' end)
  then raise exception 'UPLOAD_INVALID_INPUT'; end if;
 -- Serialize only short metadata transactions. No network requests under lock.
 select * into budget from mora_private.content_upload_budget where id=true for update;
 if not found then raise exception 'UPLOAD_BUDGET_UNAVAILABLE'; end if;
 if budget.minute_start <= clock_timestamp()-interval '1 minute' then
  budget.minute_start:=clock_timestamp(); budget.requests:=0;
 end if;
 if budget.requests>=60 then return jsonb_build_object('error','UPLOAD_RATE_LIMIT'); end if;
 update mora_private.content_upload_budget set minute_start=budget.minute_start,requests=budget.requests+1 where id=true;

 if p_action='begin' then
  if not exists(select 1 from public.curriculum_modules where id=p_payload->>'moduleKey' and status<>'archived') then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;
  if jsonb_typeof(p_payload->'operationId')<>'string' or jsonb_typeof(p_payload->'moduleKey')<>'string' then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  select * into draft from mora_private.content_drafts where owner_id=p_actor and operation_id=(p_payload->>'operationId')::uuid;
  if found then
   if draft.module_key<>p_payload->>'moduleKey' then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
  else
   if not exists(select 1 from public.curriculum_modules where id=p_payload->>'moduleKey' and status<>'archived') then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;
   if (select count(*) from mora_private.content_drafts)>=1000 then raise exception 'UPLOAD_DRAFT_LIMIT'; end if;
   insert into mora_private.content_drafts(owner_id,operation_id,module_key)
    values(p_actor,(p_payload->>'operationId')::uuid,p_payload->>'moduleKey') returning * into draft;
  end if;
  return jsonb_build_object('draftId',draft.id,'moduleKey',draft.module_key,'state',draft.state);
 end if;

 if p_action in ('slot','stored') then
  select * into slot from mora_private.content_uploads where id=(p_payload->>'uploadId')::uuid and owner_id=p_actor;
  if not found then raise exception 'UPLOAD_NOT_FOUND'; end if;
  select * into draft from mora_private.content_drafts where id=slot.draft_id and owner_id=p_actor;
 else
  select * into draft from mora_private.content_drafts where id=(p_payload->>'draftId')::uuid and owner_id=p_actor;
 end if;
 if draft.id is null then raise exception 'UPLOAD_NOT_FOUND'; end if;
 if not exists(select 1 from public.curriculum_modules where id=draft.module_key and status<>'archived') then raise exception 'UPLOAD_MODULE_UNAVAILABLE'; end if;

 if p_action='status' then
  return jsonb_build_object('draftId',draft.id,'moduleKey',draft.module_key,'state',draft.state,
   'uploads',coalesce((select jsonb_agg(jsonb_build_object('uploadId',u.id,'operationId',u.operation_id,'kind',u.kind,'filename',u.filename,'mime',u.mime,'bytes',u.bytes,'sha256',u.sha256,'state',u.state) order by u.created_at,u.id)
     from mora_private.content_uploads u where u.draft_id=draft.id),'[]'::jsonb));
 end if;
 if p_action='reserve' then
  if jsonb_typeof(p_payload->'bytes')<>'number' or (p_payload->>'bytes')!~'^[0-9]+$'
    or (p_payload->>'bytes')::bigint not between 1 and 2097152
    or p_payload->>'sha256'!~'^[0-9a-f]{64}$'
    or p_payload->>'filename'!~'^[A-Za-z0-9][A-Za-z0-9_.-]{0,119}$'
    or jsonb_typeof(p_payload->'sha256')<>'string' or jsonb_typeof(p_payload->'filename')<>'string'
    or jsonb_typeof(p_payload->'operationId')<>'string' then raise exception 'UPLOAD_INVALID_INPUT'; end if;
  if not ((p_payload->>'kind'='pack' and p_payload->>'mime'='application/json' and lower(p_payload->>'filename') like '%.json')
    or (p_payload->>'kind'='image' and ((p_payload->>'mime'='image/png' and lower(p_payload->>'filename') like '%.png')
    or (p_payload->>'mime'='image/webp' and lower(p_payload->>'filename') like '%.webp')
    or (p_payload->>'mime'='image/jpeg' and lower(p_payload->>'filename') ~ '\.jpe?g$')))) then raise exception 'UPLOAD_FILE_TYPE'; end if;
  select * into slot from mora_private.content_uploads where owner_id=p_actor and operation_id=(p_payload->>'operationId')::uuid;
  if found then
   if slot.draft_id<>draft.id or slot.kind<>p_payload->>'kind' or slot.filename<>p_payload->>'filename'
    or slot.mime<>p_payload->>'mime' or slot.bytes<>(p_payload->>'bytes')::integer or slot.sha256<>p_payload->>'sha256' then raise exception 'UPLOAD_OPERATION_CONFLICT'; end if;
  else
   select coalesce(sum(bytes),0),count(*) filter(where kind=p_payload->>'kind') into nbytes,ncount
    from mora_private.content_uploads where draft_id=draft.id;
   if nbytes+(p_payload->>'bytes')::integer>104857600 or ncount >= (case when p_payload->>'kind'='image' then 200 else 20 end) then raise exception 'UPLOAD_VERSION_LIMIT'; end if;
   if budget.day_start<>utc_today then budget.day_bytes:=0; end if;
   if budget.retained_bytes+(p_payload->>'bytes')::integer>1073741824 or budget.day_bytes+(p_payload->>'bytes')::integer>104857600 then raise exception 'UPLOAD_BYTE_BUDGET'; end if;
   insert into mora_private.content_uploads(draft_id,owner_id,operation_id,kind,filename,mime,bytes,sha256)
    values(draft.id,p_actor,(p_payload->>'operationId')::uuid,p_payload->>'kind',p_payload->>'filename',p_payload->>'mime',(p_payload->>'bytes')::integer,p_payload->>'sha256') returning * into slot;
   update mora_private.content_upload_budget set retained_bytes=retained_bytes+slot.bytes,day_bytes=budget.day_bytes+slot.bytes,day_start=utc_today where id=true;
  end if;
 elsif p_action='stored' then
  if jsonb_typeof(p_payload->'bytes')<>'number' or p_payload->>'sha256' is distinct from slot.sha256
    or (p_payload->>'bytes')::numeric is distinct from slot.bytes::numeric then raise exception 'UPLOAD_INTEGRITY'; end if;
  update mora_private.content_uploads set state='stored_unvalidated',stored_at=coalesce(stored_at,now()) where id=slot.id returning * into slot;
 end if;
 return jsonb_build_object('uploadId',slot.id,'draftId',draft.id,'moduleKey',draft.module_key,'kind',slot.kind,'filename',slot.filename,
  'mime',slot.mime,'bytes',slot.bytes,'sha256',slot.sha256,'state',slot.state,
  'objectKey','drafts/'||draft.id::text||'/'||slot.id::text);
end;
$$;
revoke all on function mora_private.content_upload_manage(uuid,text,jsonb) from public,anon,authenticated;
grant usage on schema mora_private to service_role;
grant execute on function mora_private.content_upload_manage(uuid,text,jsonb) to service_role;
create function public.content_upload_manage(p_actor uuid,p_action text,p_payload jsonb)
returns jsonb language sql security invoker set search_path = '' as $$
 select mora_private.content_upload_manage(p_actor,p_action,p_payload);
$$;
revoke all on function public.content_upload_manage(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.content_upload_manage(uuid,text,jsonb) to service_role;
commit;
