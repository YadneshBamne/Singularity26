-- Run in the Supabase SQL editor, then put the URL and publishable key in .env.local.
create table if not exists app_state (id text primary key, state jsonb not null);
create table if not exists tracking (
  session_id text primary key,
  hospital_name text not null,
  status text not null,
  arrives_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table app_state enable row level security;
alter table tracking enable row level security;

-- DEMO ONLY: anyone holding the publishable key can read and write these tables.
-- Before real patient data: require sign-in for app_state and let families read one row by session id through a function.
create policy "demo state" on app_state for all to anon using (true) with check (true);
create policy "demo tracking" on tracking for all to anon using (true) with check (true);

alter publication supabase_realtime add table app_state, tracking;

-- DPDP 2023 minimisation: purge after 24 hours (needs the pg_cron extension, then run once).
-- select cron.schedule('purge', '*/15 * * * *', $$delete from tracking where created_at < now() - interval '24 hours'$$);
