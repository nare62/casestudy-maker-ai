-- Run this SQL in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  topic text not null,
  subject text,
  level text,
  pages integer,
  style text,
  sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.case_studies enable row level security;
create policy "Users can read their own case studies" on public.case_studies for select using (auth.uid() = user_id);
create policy "Users can insert their own case studies" on public.case_studies for insert with check (auth.uid() = user_id);
create policy "Users can update their own case studies" on public.case_studies for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete their own case studies" on public.case_studies for delete using (auth.uid() = user_id);
