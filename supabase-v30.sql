-- WEALTH AI STUDIO V30 : รันใน Supabase > SQL Editor > New query > วางทั้งหมด > Run
create table if not exists public.profiles(id uuid primary key,email text,display_name text,created_at timestamptz default now());
create table if not exists public.ad_inquiries(id bigint generated always as identity primary key,shop_name text,contact text,slot text,message text,status text default 'new',created_at timestamptz default now());
alter table public.profiles enable row level security;
alter table public.ad_inquiries enable row level security;
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all using(auth.uid()=id) with check(auth.uid()=id);
drop policy if exists "owner read profiles" on public.profiles;
create policy "owner read profiles" on public.profiles for select using((auth.jwt()->>'email')='pondymt21@gmail.com');
drop policy if exists "anyone send ad inquiry" on public.ad_inquiries;
create policy "anyone send ad inquiry" on public.ad_inquiries for insert with check(true);
drop policy if exists "owner manage ads" on public.ad_inquiries;
create policy "owner manage ads" on public.ad_inquiries for all using((auth.jwt()->>'email')='pondymt21@gmail.com');
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,email,display_name) values(new.id,new.email,new.raw_user_meta_data->>'display_name') on conflict(id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
insert into public.profiles(id,email,display_name) select id,email,raw_user_meta_data->>'display_name' from auth.users on conflict(id) do nothing;
