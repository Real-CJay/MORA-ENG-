-- Stage 12.4.c foundation. Preserve historical reservations; mark only
-- demonstrably private-only legacy rows, then protect every published identity.
-- This migration does not enable V2 publication.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';
-- Classify and backfill one stable snapshot; validation and publication writers
-- cannot race the installation of the new publication trigger.
lock table mora_private.content_drafts, mora_private.content_published_versions,
 public.curriculum_question_ids in share row exclusive mode;

create table mora_private.content_legacy_private_question_ids (
 id text primary key references public.curriculum_question_ids(id) on delete restrict,
 module_key text not null references public.curriculum_modules(id),
 scored_hash text not null check(scored_hash ~ '^[0-9a-f]{64}$'),
 marked_at timestamptz not null default now()
);
create table mora_private.content_published_question_ids (
 id text primary key check(id ~ '^[A-Za-z0-9_-]{1,120}$'),
 module_key text not null references public.curriculum_modules(id),
 scored_hash text not null check(scored_hash ~ '^[0-9a-f]{64}$'),
 first_published_draft uuid not null references mora_private.content_drafts(id),
 first_published_at timestamptz not null default now()
);
alter table mora_private.content_legacy_private_question_ids enable row level security;
alter table mora_private.content_published_question_ids enable row level security;
revoke all on mora_private.content_legacy_private_question_ids,
 mora_private.content_published_question_ids from public,anon,authenticated,service_role;

-- Old private V2 drafts used to reserve IDs before the preview-only fix. A row
-- is exempt from that old reservation only when no publishable draft, published
-- version or legacy progress claims it. The row itself is never changed.
with private_ids as (
 select item.value->>'id' id,min(d.module_key) module_key,
   count(distinct d.module_key) module_count
 from mora_private.content_drafts d
 cross join lateral jsonb_array_elements(coalesce(d.diagnostics->'identities','[]'::jsonb)) item
 where d.state='validated' and d.diagnostics->'publicationEligible'='false'::jsonb
   and d.diagnostics->>'validationVersion'='2'
 group by item.value->>'id'
), publishable_ids as (
 select distinct item.value->>'id' id
 from mora_private.content_drafts d
 cross join lateral jsonb_array_elements(coalesce(d.diagnostics->'identities','[]'::jsonb)) item
 where d.state='validated' and not (
   d.diagnostics->'publicationEligible'='false'::jsonb
   and d.diagnostics->>'validationVersion'='2')
), published_ids as (
 select distinct item.value->>'id' id
 from mora_private.content_published_versions v
 join mora_private.content_drafts d on d.id=v.draft_id
 cross join lateral jsonb_array_elements(coalesce(d.diagnostics->'identities','[]'::jsonb)) item
)
insert into mora_private.content_legacy_private_question_ids(id,module_key,scored_hash)
select q.id,q.module_key,q.scored_hash
from public.curriculum_question_ids q
join private_ids p on p.id=q.id and p.module_key=q.module_key and p.module_count=1
left join publishable_ids a on a.id=q.id
left join published_ids v on v.id=q.id
where a.id is null and v.id is null and q.scored_hash ~ '^[0-9a-f]{64}$'
 and not exists(select 1 from public.answer_history h where h.question_id=q.id)
 and not exists(select 1 from public.question_performance h where h.question_id=q.id);

-- If structured progress already exists in a target database, do not classify
-- any of its IDs as private-only. Abort instead of silently weakening history.
do $$ declare has_history boolean;
begin
 if to_regclass('public.v2_answer_history') is not null then
  execute 'select exists(select 1 from mora_private.content_legacy_private_question_ids l join public.v2_answer_history h on h.question_id=l.id)'
   into has_history;
  if has_history then raise exception 'PRIVATE_ID_HAS_HISTORY'; end if;
 end if;
end $$;

-- Backfill every previously published version before installing the trigger.
-- Any conflicting scored identity makes the migration fail atomically.
do $$
declare item record; existing mora_private.content_published_question_ids;
begin
 if exists(
  select 1 from mora_private.content_published_versions v
  join mora_private.content_drafts d on d.id=v.draft_id
  where d.state<>'validated' or d.module_key<>v.module_key
   or d.manifest_hash is distinct from v.manifest_hash
   or jsonb_typeof(d.diagnostics->'identities') is distinct from 'array'
   or jsonb_array_length(d.diagnostics->'identities')=0
 ) then raise exception 'PUBLISHED_ID_BACKFILL_INVALID'; end if;
 for item in
  select v.draft_id,d.module_key,x.value->>'id' id,
    x.value->>'scoredHash' scored_hash
  from mora_private.content_published_versions v
  join mora_private.content_drafts d on d.id=v.draft_id
  cross join lateral jsonb_array_elements(coalesce(d.diagnostics->'identities','[]'::jsonb)) x
  order by x.value->>'id',v.draft_id
 loop
  if item.id is null or item.id !~ '^[A-Za-z0-9_-]{1,120}$'
   or item.scored_hash is null or item.scored_hash !~ '^[0-9a-f]{64}$'
   then raise exception 'PUBLISHED_ID_BACKFILL_INVALID'; end if;
  if exists(select 1 from public.curriculum_question_ids q where q.id=item.id
    and (q.module_key<>item.module_key or q.scored_hash is distinct from item.scored_hash))
   then raise exception 'PUBLISHED_ID_BACKFILL_CONFLICT'; end if;
  insert into mora_private.content_published_question_ids
   (id,module_key,scored_hash,first_published_draft)
   values(item.id,item.module_key,item.scored_hash,item.draft_id)
   on conflict(id) do nothing;
  select * into existing from mora_private.content_published_question_ids where id=item.id;
  if existing.module_key<>item.module_key or existing.scored_hash<>item.scored_hash
   then raise exception 'PUBLISHED_ID_BACKFILL_CONFLICT'; end if;
 end loop;
end $$;

create function mora_private.claim_published_question_ids()
returns trigger language plpgsql security definer set search_path='' as $$
declare d mora_private.content_drafts; item jsonb;
 old_row public.curriculum_question_ids;
 legacy mora_private.content_legacy_private_question_ids;
 protected mora_private.content_published_question_ids;
begin
 select * into d from mora_private.content_drafts where id=new.draft_id;
 if not found or d.module_key<>new.module_key or d.manifest_hash<>new.manifest_hash
  or d.state<>'validated' or d.diagnostics->'publicationEligible' is distinct from 'true'::jsonb
  or d.diagnostics->>'validationVersion' is distinct from '2'
  or jsonb_typeof(d.diagnostics->'identities') is distinct from 'array'
  then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 if jsonb_array_length(d.diagnostics->'identities') not between 1 and 5000
  then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 if exists(select 1 from jsonb_array_elements(d.diagnostics->'identities') x
   group by x.value->>'id' having count(*)>1)
  then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
 for item in select value from jsonb_array_elements(d.diagnostics->'identities')
   order by value->>'id' loop
  if item->>'id' is null or item->>'id' !~ '^[A-Za-z0-9_-]{1,120}$'
   or item->>'scoredHash' is null or item->>'scoredHash' !~ '^[0-9a-f]{64}$'
   then raise exception 'PUBLICATION_NOT_VALIDATED'; end if;
  select * into old_row from public.curriculum_question_ids
   where id=item->>'id' for update;
  if found and (old_row.module_key<>d.module_key
   or old_row.scored_hash is distinct from item->>'scoredHash') then
   select * into legacy from mora_private.content_legacy_private_question_ids
    where id=old_row.id;
   if not found or legacy.module_key<>d.module_key
    or legacy.module_key<>old_row.module_key
    or legacy.scored_hash is distinct from old_row.scored_hash
    then raise exception 'UPLOAD_QUESTION_ID_CONFLICT'; end if;
  end if;
  insert into mora_private.content_published_question_ids
   (id,module_key,scored_hash,first_published_draft)
   values(item->>'id',d.module_key,item->>'scoredHash',new.draft_id)
   on conflict(id) do nothing;
  select * into protected from mora_private.content_published_question_ids
   where id=item->>'id' for update;
  if protected.module_key<>d.module_key
   or protected.scored_hash is distinct from item->>'scoredHash'
   then raise exception 'UPLOAD_QUESTION_ID_CONFLICT'; end if;
 end loop;
 return new;
end $$;
revoke all on function mora_private.claim_published_question_ids()
 from public,anon,authenticated,service_role;
create trigger claim_published_question_ids
 after insert on mora_private.content_published_versions
 for each row execute function mora_private.claim_published_question_ids();
commit;
