-- Update Electrical Fundamentals curriculum color to light sky blue (#0284c7)
-- Preserve student flags. A delivery registry is not a retirement record.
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

commit;
