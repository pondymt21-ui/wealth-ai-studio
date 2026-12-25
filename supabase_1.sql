create table if not exists public.profiles(id uuid primary key references auth.users(id),email text,credits int default 10,plan text default 'Free',created_at timestamptz default now());
alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select using(auth.uid()=id);
create policy "own profile insert" on public.profiles for insert with check(auth.uid()=id);
create policy "own profile update" on public.profiles for update using(auth.uid()=id);
insert into public.profiles(id,email) select id,email from auth.users on conflict(id) do nothing;
