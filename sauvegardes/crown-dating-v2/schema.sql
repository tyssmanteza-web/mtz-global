-- MTZ GLOBAL CROWN DATING — schema initial
-- Run this in Supabase SQL Editor after configuring the public anon key.
create table if not exists public.dating_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '',
 location text not null default '',
 bio text not null default '',
 adult_confirmed boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.dating_profiles enable row level security;
create policy "Profiles visible to authenticated adults" on public.dating_profiles for select to authenticated using (adult_confirmed = true);
create policy "Members create own profile" on public.dating_profiles for insert to authenticated with check (auth.uid() = id and adult_confirmed = true);
create policy "Members update own profile" on public.dating_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id and adult_confirmed = true);
create table if not exists public.dating_likes (
 id bigint generated always as identity primary key,
 from_user uuid not null references auth.users(id) on delete cascade,
 to_user uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 unique(from_user,to_user), check(from_user <> to_user)
);
alter table public.dating_likes enable row level security;
create policy "Members manage their likes" on public.dating_likes for all to authenticated using(auth.uid()=from_user) with check(auth.uid()=from_user);
create table if not exists public.dating_messages (
 id bigint generated always as identity primary key,
 sender_id uuid not null references auth.users(id) on delete cascade,
 receiver_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(length(body) between 1 and 3000),
 created_at timestamptz not null default now()
);
alter table public.dating_messages enable row level security;
-- Messaging policies must be tightened with a mutual-match check before launch.
-- Do not enable message inserts/selects until the match and subscription rules are implemented server-side.
create table if not exists public.dating_subscriptions (
 user_id uuid primary key references auth.users(id) on delete cascade,
 plan text not null default 'free' check(plan in ('free','premium','vip')),
 status text not null default 'inactive' check(status in ('inactive','active','past_due','cancelled')),
 provider_customer_id text,
 current_period_end timestamptz,
 updated_at timestamptz not null default now()
);
alter table public.dating_subscriptions enable row level security;
create policy "Members read own subscription" on public.dating_subscriptions for select to authenticated using(auth.uid()=user_id);
