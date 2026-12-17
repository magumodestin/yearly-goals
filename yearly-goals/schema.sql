-- Run this in Supabase: SQL Editor -> New query -> Run

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  year int not null,
  text text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.goals enable row level security;

create policy "Users read own goals"
  on public.goals for select using (auth.uid() = user_id);

create policy "Users insert own goals"
  on public.goals for insert with check (auth.uid() = user_id);

create policy "Users update own goals"
  on public.goals for update using (auth.uid() = user_id);

create policy "Users delete own goals"
  on public.goals for delete using (auth.uid() = user_id);
