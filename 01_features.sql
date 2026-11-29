-- Kalka digital: new features. Run once in Supabase -> SQL Editor. Safe to re-run.

-- 0) WHO IS THE STUDIO ADMIN?  >>> EDIT the email list below <<<
create or replace function public.is_studio_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((auth.jwt() ->> 'email') = any (array['kalkastd@gmail.com']), false);
$$;

-- 1) Delivery photos (private to the customer who owns the booking)
create table if not exists public.delivery_photos (
  id          uuid primary key default gen_random_uuid(),
  booking_id  text not null,
  user_id     uuid,
  url         text not null,
  public_id   text,
  created_at  timestamptz not null default now()
);
create index if not exists delivery_photos_booking_idx on public.delivery_photos (booking_id);
alter table public.delivery_photos enable row level security;
drop policy if exists "dp_select" on public.delivery_photos;
drop policy if exists "dp_admin_write" on public.delivery_photos;
create policy "dp_select" on public.delivery_photos for select using (user_id = auth.uid() or public.is_studio_admin());
create policy "dp_admin_write" on public.delivery_photos for all using (public.is_studio_admin()) with check (public.is_studio_admin());

-- 2) Favourites (each customer only sees and edits their own)
create table if not exists public.photo_favs (
  user_id    uuid not null default auth.uid(),
  photo_id   uuid not null references public.delivery_photos(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, photo_id)
);
alter table public.photo_favs enable row level security;
drop policy if exists "pf_own" on public.photo_favs;
create policy "pf_own" on public.photo_favs for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.delivery_photos p where p.id = photo_id and p.user_id = auth.uid()));

-- 3) Push notification subscriptions (one row per device)
create table if not exists public.push_subscriptions (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid(),
  endpoint   text not null unique,
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
drop policy if exists "ps_own" on public.push_subscriptions;
create policy "ps_own" on public.push_subscriptions for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 4) Log of automatic WhatsApp reminders (stops duplicates). Only the server writes here.
create table if not exists public.reminder_log (
  kind     text not null,
  ref_id   text not null,
  period   text not null,
  sent_at  timestamptz not null default now(),
  primary key (kind, ref_id, period)
);
alter table public.reminder_log enable row level security;  -- no policies: only the service role can use it
