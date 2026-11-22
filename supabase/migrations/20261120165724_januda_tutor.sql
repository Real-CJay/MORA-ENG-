begin;

create table mora_private.januda_settings (
  singleton boolean primary key default true check (singleton),
  revision integer not null default 1,
  settings jsonb not null default '{"models":[],"routes":{"standard":[],"reasoning":[],"diagram":[]},"turnsPerDay":10,"advancedPerDay":1}'
);
insert into mora_private.januda_settings default values;

create table mora_private.januda_overrides (
  question_key text primary key,
  category text not null check (category in ('standard','reasoning','diagram')),
  updated_by uuid not null
);

create table mora_private.januda_turns (
  actor uuid not null,
  id uuid not null,
  started timestamptz not null default clock_timestamp(),
  finished boolean not null default false,
  advanced boolean not null default false,
  primary key(actor,id)
);
create index januda_turns_started on mora_private.januda_turns(started);
create table mora_private.januda_attempts (
  id uuid primary key,
  actor uuid not null,
  turn uuid not null,
  provider text not null,
  model text not null,
  started timestamptz not null,
  tokens integer not null,
  neurons integer not null,
  status text not null default 'pending',
  blocked_until timestamptz
);
create index januda_attempts_started on mora_private.januda_attempts(started);
create index januda_attempts_route on mora_private.januda_attempts(provider,model,started);
create table mora_private.januda_cache (
  key text primary key,
  reply text not null,
  expires timestamptz not null
);
alter table mora_private.januda_settings enable row level security;
alter table mora_private.januda_overrides enable row level security;
alter table mora_private.januda_turns enable row level security;
alter table mora_private.januda_attempts enable row level security;
alter table mora_private.januda_cache enable row level security;
revoke all on mora_private.januda_settings,mora_private.januda_overrides,mora_private.januda_turns,
  mora_private.januda_attempts,mora_private.januda_cache from public,anon,authenticated,service_role;

-- The service-only proxy authenticates the caller and checks admin MFA before
-- administrative operations. Admission is serialised inside Postgres.
create function mora_private.januda_store(p_op text,p jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  now_at timestamptz := clock_timestamp();
  today timestamptz := date_trunc('day',now_at,'UTC');
  actor_id uuid := (p->>'actor')::uuid;
  turn_id uuid := (p->>'turn')::uuid;
  turn_row mora_private.januda_turns%rowtype;
  config mora_private.januda_settings%rowtype;
  provider_name text := p->>'provider';
  model_name text := p->>'model';
  budget jsonb;
  same_model boolean;
  day_start timestamptz;
  minute_start timestamptz;
  day_requests bigint;
  minute_requests bigint;
  day_tokens bigint;
  minute_tokens bigint;
  day_neurons bigint;
  reserve_tokens integer := (p->>'tokens')::integer;
  reserve_neurons integer := (p->>'neurons')::integer;
  counted jsonb;
begin
  case p_op
    when 'config' then
      select * into config from mora_private.januda_settings where singleton;
      return jsonb_build_object('revision',config.revision,'settings',config.settings);
    when 'save' then
      update mora_private.januda_settings set revision=revision+1,settings=p->'settings'
        where singleton and revision=(p->>'revision')::integer returning * into config;
      if not found then return jsonb_build_object('code','STALE_CONFIG'); end if;
      return jsonb_build_object('revision',config.revision,'settings',config.settings);
    when 'override' then
      if p->>'category' is null then
        delete from mora_private.januda_overrides where question_key=p->>'key';
      else
        insert into mora_private.januda_overrides values(p->>'key',p->>'category',actor_id)
          on conflict(question_key) do update set category=excluded.category,updated_by=excluded.updated_by;
      end if;
      return jsonb_build_object('ok',true);
    when 'category' then
      return jsonb_build_object('category',(select category from mora_private.januda_overrides where question_key=p->>'key'));
    when 'usage' then
      select coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb) into counted from (
        select a.provider,a.model,count(*) as requests,
          coalesce(sum(a.tokens),0) as tokens,coalesce(sum(a.neurons),0) as neurons,
          count(*) filter (where a.status in ('failed','cooldown','timeout')) as failures,
          count(*) filter (where a.status='pending') as pending
        from mora_private.januda_attempts a
        where a.started>=((p->'dayStarts'->>a.provider)::timestamptz)
        group by a.provider,a.model order by a.provider,a.model
      ) t;
      return counted;
    when 'get_cache' then
      return jsonb_build_object('text',(select reply from mora_private.januda_cache where key=p->>'key' and expires>now_at));
    when 'put_cache' then
      insert into mora_private.januda_cache values(p->>'key',p->>'text',now_at+interval '7 days')
      on conflict(key) do update set reply=excluded.reply,expires=excluded.expires
        where mora_private.januda_cache.expires<=now_at;
      return jsonb_build_object('ok',true);
    when 'begin' then
      perform pg_advisory_xact_lock(693481700);
      if exists(select 1 from mora_private.januda_turns where actor=actor_id and id=turn_id) then
        return jsonb_build_object('code','DUPLICATE_REQUEST');
      end if;
      if exists(select 1 from mora_private.januda_turns where actor=actor_id and not finished and started>now_at-interval '1 minute') then
        return jsonb_build_object('code','TURN_IN_PROGRESS','retryAfter',5);
      end if;
      if (select count(*) from mora_private.januda_turns where actor=actor_id and started>=today)>=(p->>'limit')::integer then
        return jsonb_build_object('code','STUDENT_LIMIT','retryAfter',ceil(extract(epoch from today+interval '1 day'-now_at)));
      end if;
      delete from mora_private.januda_turns where started<now_at-interval '2 days';
      delete from mora_private.januda_attempts where started<now_at-interval '8 days';
      delete from mora_private.januda_cache where expires<=now_at;
      insert into mora_private.januda_turns(actor,id,started) values(actor_id,turn_id,now_at);
      return jsonb_build_object('ok',true);
    when 'finish_turn' then
      update mora_private.januda_turns set finished=true where actor=actor_id and id=turn_id;
      return jsonb_build_object('ok',true);
    when 'reserve' then
      perform pg_advisory_xact_lock(693481700);
      select * into turn_row from mora_private.januda_turns where actor=actor_id and id=turn_id;
      if not found or turn_row.finished or turn_row.started<=now_at-interval '1 minute' then
        return jsonb_build_object('code','TURN_EXPIRED');
      end if;
      if (select revision from mora_private.januda_settings where singleton)<>(p->>'revision')::integer then
        return jsonb_build_object('code','STALE_CONFIG');
      end if;
      if (select count(*) from mora_private.januda_attempts where actor=actor_id and turn=turn_id)>=2 then
        return jsonb_build_object('code','ATTEMPT_LIMIT');
      end if;
      if (p->>'advanced')::boolean and not turn_row.advanced and
        (select count(*) from mora_private.januda_turns where actor=actor_id and advanced and started>=today)>=(p->>'advancedLimit')::integer then
        return jsonb_build_object('code','ADVANCED_LIMIT');
      end if;
      if exists(select 1 from mora_private.januda_attempts where provider=provider_name and model=model_name
        and started>=now_at-interval '1 day' and blocked_until>now_at) then
        return jsonb_build_object('code','COOLDOWN');
      end if;
      day_start := (p->>'dayStart')::timestamptz;
      minute_start := now_at-interval '1 minute';
      for same_model in select unnest(array[true,false]) loop
        budget := case when same_model then p->'modelLimits' else p->'providerLimits' end;
        select count(*) filter(where started>=day_start),count(*) filter(where started>=minute_start),
          coalesce(sum(tokens) filter(where started>=day_start),0),coalesce(sum(tokens) filter(where started>=minute_start),0),
          coalesce(sum(neurons) filter(where started>=day_start),0)
        into day_requests,minute_requests,day_tokens,minute_tokens,day_neurons
        from mora_private.januda_attempts where provider=provider_name and (not same_model or model=model_name)
          and started>=least(day_start,minute_start);
        if day_requests+1>(budget->>'rpd')::integer or minute_requests+1>(budget->>'rpm')::integer or
           day_tokens+reserve_tokens>(budget->>'tpd')::integer or minute_tokens+reserve_tokens>(budget->>'tpm')::integer or
           day_neurons+reserve_neurons>(budget->>'neurons')::integer then
          return jsonb_build_object('code','ROUTE_LIMIT');
        end if;
      end loop;
      if (p->>'advanced')::boolean then
        update mora_private.januda_turns set advanced=true where actor=actor_id and id=turn_id;
      end if;
      insert into mora_private.januda_attempts(id,actor,turn,provider,model,started,tokens,neurons)
        values((p->>'attempt')::uuid,actor_id,turn_id,provider_name,model_name,now_at,reserve_tokens,reserve_neurons);
      return jsonb_build_object('ok',true);
    when 'settle' then
      update mora_private.januda_attempts set status=p->>'status',
        tokens=coalesce(reserve_tokens,tokens),neurons=coalesce(reserve_neurons,neurons),
        blocked_until=(p->>'blockedUntil')::timestamptz where id=(p->>'attempt')::uuid and status='pending';
      return jsonb_build_object('ok',true);
    else
      raise exception 'UNKNOWN_JANUDA_OPERATION';
  end case;
end;
$$;
revoke all on function mora_private.januda_store(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function mora_private.januda_store(text,jsonb) to service_role;
create function public.januda_store(p_op text,p jsonb) returns jsonb
language sql security invoker set search_path='' as $$select mora_private.januda_store(p_op,p)$$;
revoke all on function public.januda_store(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.januda_store(text,jsonb) to service_role;
commit;
