-- ============================================================================
-- Quiz Night — Live Rooms Schema (Supabase Postgres + Realtime)
-- Paste this into: Supabase Dashboard -> SQL Editor -> New query -> Run
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Live quiz rooms
create table if not exists public.rooms (
  code text primary key check (code ~ '^[0-9]{4,6}$'),
  quiz_slug text not null,
  custom_quiz_json jsonb check (
    custom_quiz_json is null or pg_column_size(custom_quiz_json) <= 61440
  ),
  locale text not null default 'da' check (locale in ('da', 'en')),
  henrik_id text not null default 'party',
  status text not null default 'lobby' check (
    status in ('lobby', 'round_intro', 'question', 'reveal', 'round_summary', 'final')
  ),
  round_idx integer not null default 0,
  question_idx integer not null default 0,
  timer_seconds integer not null default 30,
  is_paused boolean not null default false,
  question_started_at timestamptz,
  host_secret text not null,
  created_at timestamptz not null default now()
);

-- 2. Players / teams joined to a room (no login required)
create table if not exists public.room_players (
  id uuid primary key default gen_random_uuid(),
  room_code text not null references public.rooms(code) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 32),
  score integer not null default 0,
  joined_at timestamptz not null default now()
);

create index if not exists room_players_room_code_idx
  on public.room_players (room_code, joined_at);

-- 3. Submitted answers (one per player per question)
create table if not exists public.room_answers (
  id uuid primary key default gen_random_uuid(),
  room_code text not null references public.rooms(code) on delete cascade,
  player_id uuid not null references public.room_players(id) on delete cascade,
  question_id text not null,
  answer_text text not null,
  selected_option_id text,
  selected_boolean boolean,
  numeric_value double precision,
  is_correct boolean,
  points_awarded integer not null default 0,
  submitted_at timestamptz not null default now(),
  unique (room_code, player_id, question_id)
);

create index if not exists room_answers_room_q_idx
  on public.room_answers (room_code, question_id);

-- ============================================================================
-- Row Level Security (MVP open-room access; host mutations verified in app API)
-- NOTE: For strict production hardening later, move host mutations behind
-- Next.js API routes using SUPABASE_SERVICE_ROLE_KEY and lock down write RLS.
-- ============================================================================
alter table public.rooms enable row level security;
alter table public.room_players enable row level security;
alter table public.room_answers enable row level security;

-- Public read/write grants required on newer Supabase projects
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.rooms to anon, authenticated;
grant select, insert, update, delete on public.room_players to anon, authenticated;
grant select, insert, update on public.room_answers to anon, authenticated;

-- Public read access so TV, host, and players sync seamlessly by room code
drop policy if exists "rooms_read" on public.rooms;
create policy "rooms_read" on public.rooms for select using (true);

drop policy if exists "rooms_insert" on public.rooms;
create policy "rooms_insert" on public.rooms for insert with check (true);

drop policy if exists "rooms_update" on public.rooms;
create policy "rooms_update" on public.rooms for update using (true) with check (true);

drop policy if exists "players_read" on public.room_players;
create policy "players_read" on public.room_players for select using (true);

drop policy if exists "players_insert" on public.room_players;
create policy "players_insert" on public.room_players for insert with check (true);

drop policy if exists "players_update" on public.room_players;
create policy "players_update" on public.room_players for update using (true) with check (true);

drop policy if exists "players_delete" on public.room_players;
create policy "players_delete" on public.room_players for delete using (true);

drop policy if exists "answers_read" on public.room_answers;
create policy "answers_read" on public.room_answers for select using (true);

drop policy if exists "answers_insert" on public.room_answers;
create policy "answers_insert" on public.room_answers for insert with check (true);

drop policy if exists "answers_update" on public.room_answers;
create policy "answers_update" on public.room_answers for update using (true) with check (true);

-- ============================================================================
-- Enable Realtime Postgres Changes for all three tables
-- ============================================================================
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'rooms'
  ) then
    alter publication supabase_realtime add table public.rooms;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'room_players'
  ) then
    alter publication supabase_realtime add table public.room_players;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'room_answers'
  ) then
    alter publication supabase_realtime add table public.room_answers;
  end if;
end $$;
