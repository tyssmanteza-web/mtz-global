-- MTZ GLOBAL CROWN DATING — durcissement sécurité (à exécuter dans Supabase SQL Editor)
-- À appliquer après dating/schema.sql. Relire et tester sur un projet Supabase de test avant production.
-- Cette migration protège les échanges par match réciproque et bloque les conversations en cas de blocage.

create table if not exists public.dating_blocks (
  id bigint generated always as identity primary key,
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
alter table public.dating_blocks enable row level security;
drop policy if exists "Members read own blocks" on public.dating_blocks;
create policy "Members read own blocks" on public.dating_blocks
  for select to authenticated using (auth.uid() = blocker_id);
drop policy if exists "Members create own blocks" on public.dating_blocks;
create policy "Members create own blocks" on public.dating_blocks
  for insert to authenticated with check (auth.uid() = blocker_id);
drop policy if exists "Members remove own blocks" on public.dating_blocks;
create policy "Members remove own blocks" on public.dating_blocks
  for delete to authenticated using (auth.uid() = blocker_id);

create table if not exists public.dating_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (length(reason) between 3 and 80),
  details text not null default '' check (length(details) <= 2000),
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now(),
  check (reporter_id <> reported_id)
);
alter table public.dating_reports enable row level security;
drop policy if exists "Members submit own reports" on public.dating_reports;
create policy "Members submit own reports" on public.dating_reports
  for insert to authenticated with check (auth.uid() = reporter_id);
drop policy if exists "Members read own reports" on public.dating_reports;
create policy "Members read own reports" on public.dating_reports
  for select to authenticated using (auth.uid() = reporter_id);
-- Aucun droit public de lecture/écriture pour les signalements. La modération se fait via un rôle admin sécurisé.

create or replace function public.has_mutual_dating_match(user_a uuid, user_b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select auth.uid() in (user_a, user_b)
  and exists (
    select 1 from public.dating_likes l1
    where l1.from_user = user_a and l1.to_user = user_b
  )
  and exists (
    select 1 from public.dating_likes l2
    where l2.from_user = user_b and l2.to_user = user_a
  )
  and not exists (
    select 1 from public.dating_blocks b
    where (b.blocker_id = user_a and b.blocked_id = user_b)
       or (b.blocker_id = user_b and b.blocked_id = user_a)
  );
$$;
revoke all on function public.has_mutual_dating_match(uuid, uuid) from public;
grant execute on function public.has_mutual_dating_match(uuid, uuid) to authenticated;

-- Les membres ne peuvent consulter/envoyer des messages que dans un match réciproque non bloqué.
drop policy if exists "Messages visible to matched participants" on public.dating_messages;
create policy "Messages visible to matched participants" on public.dating_messages
  for select to authenticated
  using (
    auth.uid() in (sender_id, receiver_id)
    and public.has_mutual_dating_match(sender_id, receiver_id)
  );
drop policy if exists "Matched members send messages" on public.dating_messages;
create policy "Matched members send messages" on public.dating_messages
  for insert to authenticated
  with check (
    auth.uid() = sender_id
    and auth.uid() <> receiver_id
    and length(trim(body)) between 1 and 3000
    and public.has_mutual_dating_match(sender_id, receiver_id)
  );
drop policy if exists "Members update own messages" on public.dating_messages;
drop policy if exists "Members delete own messages" on public.dating_messages;
-- Pas de modification/suppression côté client : conserver l'historique pour la modération.
revoke all on public.dating_messages from anon;
grant select, insert on public.dating_messages to authenticated;

-- Index utiles pour les recherches de likes, messages et signalements.
create index if not exists dating_likes_to_user_idx on public.dating_likes(to_user);
create index if not exists dating_messages_conversation_idx on public.dating_messages(sender_id, receiver_id, created_at);
create index if not exists dating_reports_status_created_idx on public.dating_reports(status, created_at);
