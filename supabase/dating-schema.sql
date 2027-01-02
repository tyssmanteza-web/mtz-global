-- MTZ GLOBAL CROWN DATING — schema initiale
-- À exécuter dans Supabase > SQL Editor, après vérification du projet.
create extension if not exists pgcrypto;

create table if not exists public.dating_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 50),
  location text not null default '' check (char_length(location) <= 100),
  bio text not null default '' check (char_length(bio) <= 500),
  adult_confirmed boolean not null default false,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.dating_likes (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references auth.users(id) on delete cascade,
  to_user uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint dating_likes_not_self check (from_user <> to_user),
  constraint dating_likes_unique unique (from_user, to_user)
);

create table if not exists public.dating_matches (
  id uuid primary key default gen_random_uuid(),
  user_one uuid not null references auth.users(id) on delete cascade,
  user_two uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint dating_matches_distinct check (user_one <> user_two),
  constraint dating_matches_ordered check (user_one < user_two),
  constraint dating_matches_unique unique (user_one, user_two)
);

create table if not exists public.dating_messages (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.dating_matches(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.dating_blocks (
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  constraint dating_blocks_not_self check (blocker_id <> blocked_id)
);

create table if not exists public.dating_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (char_length(trim(reason)) between 3 and 1000),
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now(),
  constraint dating_reports_not_self check (reporter_id <> reported_user_id)
);

create index if not exists dating_profiles_visible_idx on public.dating_profiles (is_visible, updated_at desc);
create index if not exists dating_messages_match_created_idx on public.dating_messages (match_id, created_at);
create index if not exists dating_likes_to_user_idx on public.dating_likes (to_user);

alter table public.dating_profiles enable row level security;
alter table public.dating_likes enable row level security;
alter table public.dating_matches enable row level security;
alter table public.dating_messages enable row level security;
alter table public.dating_blocks enable row level security;
alter table public.dating_reports enable row level security;

drop policy if exists "Visible adult profiles can be viewed" on public.dating_profiles;
create policy "Visible adult profiles can be viewed" on public.dating_profiles
for select to authenticated using (is_visible = true and adult_confirmed = true);

drop policy if exists "Members insert own profile" on public.dating_profiles;
create policy "Members insert own profile" on public.dating_profiles
for insert to authenticated with check (id = auth.uid() and adult_confirmed = true);

drop policy if exists "Members update own profile" on public.dating_profiles;
create policy "Members update own profile" on public.dating_profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "Members delete own profile" on public.dating_profiles;
create policy "Members delete own profile" on public.dating_profiles
for delete to authenticated using (id = auth.uid());

drop policy if exists "Users can read likes they sent or received" on public.dating_likes;
create policy "Users can read likes they sent or received" on public.dating_likes
for select to authenticated using (from_user = auth.uid() or to_user = auth.uid());

drop policy if exists "Users can send own likes" on public.dating_likes;
create policy "Users can send own likes" on public.dating_likes
for insert to authenticated with check (from_user = auth.uid() and to_user <> auth.uid());

drop policy if exists "Users can remove own likes" on public.dating_likes;
create policy "Users can remove own likes" on public.dating_likes
for delete to authenticated using (from_user = auth.uid());

drop policy if exists "Match participants can view matches" on public.dating_matches;
create policy "Match participants can view matches" on public.dating_matches
for select to authenticated using (auth.uid() = user_one or auth.uid() = user_two);

drop policy if exists "Match participants can read messages" on public.dating_messages;
create policy "Match participants can read messages" on public.dating_messages
for select to authenticated using (
  exists (select 1 from public.dating_matches m
    where m.id = match_id and (m.user_one = auth.uid() or m.user_two = auth.uid()))
);

drop policy if exists "Match participants can send messages" on public.dating_messages;
create policy "Match participants can send messages" on public.dating_messages
for insert to authenticated with check (
  sender_id = auth.uid() and exists (
    select 1 from public.dating_matches m
    where m.id = match_id and (m.user_one = auth.uid() or m.user_two = auth.uid())
  )
);

drop policy if exists "Users manage blocks they create" on public.dating_blocks;
create policy "Users manage blocks they create" on public.dating_blocks
for all to authenticated using (blocker_id = auth.uid())
with check (blocker_id = auth.uid() and blocked_id <> auth.uid());

drop policy if exists "Users can submit reports" on public.dating_reports;
create policy "Users can submit reports" on public.dating_reports
for insert to authenticated with check (reporter_id = auth.uid() and reported_user_id <> auth.uid());

drop policy if exists "Users can view own reports" on public.dating_reports;
create policy "Users can view own reports" on public.dating_reports
for select to authenticated using (reporter_id = auth.uid());

create or replace function public.create_dating_match_on_mutual_like()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare a uuid; declare b uuid;
begin
  if exists (
    select 1 from public.dating_likes l
    where l.from_user = new.to_user and l.to_user = new.from_user
  ) then
    a := least(new.from_user, new.to_user);
    b := greatest(new.from_user, new.to_user);
    insert into public.dating_matches(user_one, user_two)
    values (a, b) on conflict (user_one, user_two) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists dating_mutual_like_match on public.dating_likes;
create trigger dating_mutual_like_match
after insert on public.dating_likes
for each row execute function public.create_dating_match_on_mutual_like();

-- Le profil est créé automatiquement à l'inscription. Le consentement 18+ doit
-- être vérifié par un processus de modération/âge réel avant ouverture publique.
create or replace function public.create_dating_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.dating_profiles(id, adult_confirmed, display_name)
  values (new.id, coalesce((new.raw_user_meta_data->>'adult_confirmed')::boolean, false), '');
  return new;
end;
$$;

drop trigger if exists dating_profile_after_signup on auth.users;
create trigger dating_profile_after_signup
after insert on auth.users
for each row execute function public.create_dating_profile_for_new_user();

grant select, insert, update, delete on public.dating_profiles to authenticated;
grant select, insert, delete on public.dating_likes to authenticated;
grant select on public.dating_matches to authenticated;
grant select, insert on public.dating_messages to authenticated;
grant select, insert, delete on public.dating_blocks to authenticated;
grant select, insert on public.dating_reports to authenticated;
