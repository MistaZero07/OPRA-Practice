create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.exam_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  session_key text not null,
  mode text not null check (mode in ('practice', 'exam', 'subject', 'mistakes')),
  exam_set integer,
  title text not null,
  current_index integer not null default 0,
  question_ids text[] not null default '{}',
  answers jsonb not null default '{}'::jsonb,
  flags text[] not null default '{}',
  bookmarks text[] not null default '{}',
  notes jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  time_remaining_seconds integer,
  unique (user_id, session_key)
);

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  session_key text not null,
  exam_set integer,
  mode text not null,
  score integer not null,
  total integer not null,
  unanswered integer not null default 0,
  time_used_seconds integer not null default 0,
  answers jsonb not null,
  breakdown jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.exam_progress enable row level security;
alter table public.exam_attempts enable row level security;

create policy "profiles are readable by owner"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

create policy "profiles are insertable by owner"
on public.profiles for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "profiles are updateable by owner"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "progress is readable by owner"
on public.exam_progress for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "progress is insertable by owner"
on public.exam_progress for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "progress is updateable by owner"
on public.exam_progress for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "progress is deleteable by owner"
on public.exam_progress for delete
to authenticated
using ((select auth.uid()) = user_id);

create policy "attempts are readable by owner"
on public.exam_attempts for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "attempts are insertable by owner"
on public.exam_attempts for insert
to authenticated
with check ((select auth.uid()) = user_id);
