-- AttendEase schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  default_required_percentage numeric(5,2) not null default 75
    check (default_required_percentage >= 0 and default_required_percentage <= 100),
  theme text not null default 'dark' check (theme in ('dark','light')),
  notifications_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_name text not null,
  subject_code text not null default '',
  faculty_name text not null default '',
  required_percentage numeric(5,2) not null default 75
    check (required_percentage >= 0 and required_percentage <= 100),
  weekly_classes integer not null default 3 check (weekly_classes >= 0),
  color text not null default '#6366f1',
  icon text not null default 'BookOpen',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('present','absent','cancelled')),
  session_number integer not null default 1 check (session_number > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint attendance_unique_session unique(subject_id, attendance_date, session_number)
);

create index if not exists subjects_user_idx on public.subjects(user_id);
create index if not exists attendance_user_date_idx on public.attendance(user_id, attendance_date desc);
create index if not exists attendance_subject_date_idx on public.attendance(subject_id, attendance_date desc);

alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.attendance enable row level security;

drop policy if exists "profile own select" on public.profiles;
create policy "profile own select" on public.profiles for select using (id = auth.uid());
drop policy if exists "profile own insert" on public.profiles;
create policy "profile own insert" on public.profiles for insert with check (id = auth.uid());
drop policy if exists "profile own update" on public.profiles;
create policy "profile own update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "subjects own access" on public.subjects;
create policy "subjects own access" on public.subjects for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "attendance own access" on public.attendance;
create policy "attendance own access" on public.attendance for all
using (user_id = auth.uid() and exists (
  select 1 from public.subjects s where s.id = subject_id and s.user_id = auth.uid()
))
with check (user_id = auth.uid() and exists (
  select 1 from public.subjects s where s.id = subject_id and s.user_id = auth.uid()
));

-- Create a profile automatically whenever a new auth user registers.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.email,''))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
