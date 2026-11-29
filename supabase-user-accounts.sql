-- =====================================================================
-- Kalka digital — customer accounts + admin lock-down
-- Run ONCE in Supabase → SQL Editor → New query → Run
-- Project: lzrtgzhqfythmmjhgcph (the same one admin.html uses)
-- =====================================================================

-- ---------------------------------------------------------------------
-- STEP 1 (IMPORTANT, do this before anyone can sign up)
-- Until now ANY logged-in user could edit your site's images/videos/HTML
-- sections. Now that customers can create accounts, only YOU may do that.
-- >>> Replace YOUR_ADMIN_EMAIL_HERE with the email you use to log in to admin.html <<<
-- ---------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;   -- no policies = not readable from the browser

insert into public.admins (user_id)
select id from auth.users where email = 'YOUR_ADMIN_EMAIL_HERE'
on conflict do nothing;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "auth write images"   on public.images;
drop policy if exists "auth write videos"   on public.videos;
drop policy if exists "auth write sections" on public.sections;
drop policy if exists "admin write images"   on public.images;
drop policy if exists "admin write videos"   on public.videos;
drop policy if exists "admin write sections" on public.sections;

create policy "admin write images"   on public.images   for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write videos"   on public.videos   for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write sections" on public.sections for all using (public.is_admin()) with check (public.is_admin());

-- Check: this should return exactly 1 row (you). If it returns 0, the email above was wrong — fix it and re-run STEP 1.
-- select * from public.admins;

-- ---------------------------------------------------------------------
-- STEP 2: customer profiles (each customer can only see/edit their own row)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  phone       text,
  city        text,
  notes       text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
alter table public.profiles enable row level security;

drop policy if exists "own profile read"   on public.profiles;
drop policy if exists "own profile insert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
drop policy if exists "admin read profiles" on public.profiles;

create policy "own profile read"   on public.profiles for select using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- lets YOU see every customer in the Table Editor / admin tools
create policy "admin read profiles" on public.profiles for select using (public.is_admin());

-- Automatically create a profile row whenever someone signs up (email or Google)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'phone'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
