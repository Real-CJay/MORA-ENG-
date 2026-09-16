-- Aggregate telemetry only. Preserve existing guest-table policies and records.
begin;
create function mora_private.admin_guest_stats() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.user_profiles where id=auth.uid() and is_admin=true) then
  raise exception 'ADMIN_REQUIRED' using errcode='42501';
 end if;
 return (select jsonb_build_object(
  'total_guests',count(distinct guest_id),
  'active_7d',count(distinct guest_id) filter(where completed_at>=now()-interval '7 days'),
  'active_30d',count(distinct guest_id) filter(where completed_at>=now()-interval '30 days'),
  'total_quizzes',count(*),
  'total_questions',coalesce(sum(total),0),
  'total_correct',coalesce(sum(score),0),
  'converted',count(distinct guest_id) filter(where is_linked and user_id is not null)
 ) from public.guest_quiz_sessions);
end $$;
revoke all on function mora_private.admin_guest_stats() from public,anon,authenticated;
grant execute on function mora_private.admin_guest_stats() to authenticated;
create function public.admin_guest_stats() returns jsonb
language sql stable security invoker set search_path='' as $$select mora_private.admin_guest_stats()$$;
revoke all on function public.admin_guest_stats() from public,anon,authenticated;
grant execute on function public.admin_guest_stats() to authenticated;
notify pgrst,'reload schema';
commit;
