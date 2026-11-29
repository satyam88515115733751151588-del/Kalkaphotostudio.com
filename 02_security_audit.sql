-- READ-ONLY checks. Run each block and look at the result. Nothing here changes your data.

-- A) Which tables have row-level security switched ON? Every table below should say true.
select relname as table, relrowsecurity as rls_on
from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'
order by 1;

-- B) Every policy in your project, so you can read who may see what.
select tablename, policyname, cmd, roles, qual as using_clause, with_check
from pg_policies where schemaname = 'public' order by tablename, cmd;

-- C) Things to look for in (B):
--  * bookings, invoices, milestones, profiles: SELECT must be limited to  user_id = auth.uid()  (or id = auth.uid() for profiles), plus the studio admin.
--  * A policy with  using (true)  on those tables means ANY visitor could read everyone's data.
--  * images, videos, sections: public read is fine. offers: members_only rows must not be public.
--  * studio_settings: the UPI ID is meant to be visible to signed-in customers; nothing secret should be stored there.
--  * Only the admin may INSERT/UPDATE/DELETE on invoices, offers, images, videos, sections, studio_settings.

-- D) Quick self-test: sign in on the site as a normal customer, open the browser console and run:
--    await KD.sb.from('bookings').select('*')     -> must list ONLY your own bookings
--    await KD.sb.from('invoices').select('*')     -> must list ONLY invoices shared with you
--    await KD.sb.from('profiles').select('*')     -> must list ONLY your own row
