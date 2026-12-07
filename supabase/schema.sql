-- Jalankan sekali di Supabase SQL Editor untuk project:
-- https://supabase.com/dashboard/project/tvbcglsaiapbzowyjxqa/sql/new
--
-- Tabel menyimpan satu state itinerary (JSON) untuk trip ini.
-- Akses dibatasi ke satu trip id; publishable/anon key tidak bisa DDL.

create table if not exists public.trip_state (
  id text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.trip_state enable row level security;

drop policy if exists "trip_state_select" on public.trip_state;
drop policy if exists "trip_state_insert" on public.trip_state;
drop policy if exists "trip_state_update" on public.trip_state;

create policy "trip_state_select"
  on public.trip_state
  for select
  to anon
  using (id = 'jogja-2026-40edd33b');

create policy "trip_state_insert"
  on public.trip_state
  for insert
  to anon
  with check (id = 'jogja-2026-40edd33b');

create policy "trip_state_update"
  on public.trip_state
  for update
  to anon
  using (id = 'jogja-2026-40edd33b')
  with check (id = 'jogja-2026-40edd33b');

grant select, insert, update on public.trip_state to anon;

create or replace function public.touch_trip_state()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trip_state_touch on public.trip_state;
create trigger trip_state_touch
before update on public.trip_state
for each row execute function public.touch_trip_state();