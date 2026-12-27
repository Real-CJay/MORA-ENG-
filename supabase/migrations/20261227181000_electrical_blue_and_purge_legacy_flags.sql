-- Update Electrical Fundamentals curriculum color to light sky blue (#0284c7)
-- and delete all retired legacy / non-published question flags from public.user_flags.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '30s';

do $$
declare
  updated_count integer := 0;
begin
  update public.curriculum_modules
     set color = '#0284c7'
   where id = 'electrical'
     and color is distinct from '#0284c7';
  get diagnostics updated_count = row_count;
  if updated_count > 0 then
    update public.curriculum_revision
       set revision = revision + 1
     where singleton;
  end if;
end $$;

do $$
begin
  if to_regclass('public.user_flags') is not null
     and to_regclass('mora_private.content_published_question_ids') is not null then
    delete from public.user_flags f
     where not exists (
       select 1
         from mora_private.content_published_question_ids p
        where p.id = f.question_id
          and p.module_key = f.subject
     );
  end if;
end $$;

commit;
