-- Attempt review reads immutable receipts. Only the latest-answer projection
-- skips blanks, including offline replays that arrive before an earlier answer.
begin;
create function mora_private.has_v2_answer(v jsonb)
returns boolean language sql immutable set search_path = '' as $$
  select case jsonb_typeof(v)
    when 'string' then (v #>> '{}') ~ '[^[:space:]]'
    when 'array' then exists (
      select 1 from jsonb_array_elements(v) as item(value)
      where jsonb_typeof(value) = 'object' or (value #>> '{}') ~ '[^[:space:]]'
    )
    else false end
$$;
revoke all on function mora_private.has_v2_answer(jsonb) from public, anon, authenticated;

create function mora_private.keep_v2_answer()
returns trigger language plpgsql set search_path = '' as $$
begin
  if mora_private.has_v2_answer(new.response->'value') then return new; end if;
  return null;
end $$;
revoke all on function mora_private.keep_v2_answer() from public, anon, authenticated;
create trigger v2_mastery_nonblank before insert or update on public.v2_answer_history
  for each row execute function mora_private.keep_v2_answer();

-- Repair previously overwritten rows only when a receipt for this exact
-- owner, module, content version and question still exists.
with prior as (
  select distinct on (h.user_id,h.module_key,h.content_version_id,h.question_id)
    h.user_id,h.module_key,h.content_version_id,h.question_id,
    r.operation->'payload' as p,(r.operation->>'occurredAt')::timestamptz as ts
  from public.v2_answer_history h
  join mora_private.progress_receipts r on r.user_id=h.user_id
    and r.operation->>'type'='v2_answer'
    and r.operation->'payload'->>'moduleKey'=h.module_key
    and r.operation->'payload'->>'contentVersionId'=h.content_version_id
    and r.operation->'payload'->>'questionId'=h.question_id
  where not mora_private.has_v2_answer(h.response->'value')
    and mora_private.has_v2_answer(r.operation->'payload'->'response'->'value')
  order by h.user_id,h.module_key,h.content_version_id,h.question_id,ts desc,r.operation_id desc
)
update public.v2_answer_history h set answer_mode=p->'response'->>'mode',
  response=p->'response',self_assessment=p->>'selfAssessment',answered_at=ts
from prior where (h.user_id,h.module_key,h.content_version_id,h.question_id)=
  (prior.user_id,prior.module_key,prior.content_version_id,prior.question_id)
  and not mora_private.has_v2_answer(h.response->'value');
commit;
