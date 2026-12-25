create table if not exists public.orders(id uuid primary key default gen_random_uuid(),user_id uuid,email text,plan text,amount int,credits int,status text default 'pending',created_at timestamptz default now());
alter table public.orders enable row level security;
create policy "own orders insert" on public.orders for insert with check(auth.uid()=user_id);
create policy "own orders read" on public.orders for select using(auth.uid()=user_id);
