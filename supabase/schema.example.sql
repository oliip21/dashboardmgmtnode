-- Contoh skema portofolio. Jangan jalankan pada project operasional.
-- Data dan nama tabel berikut ditujukan untuk demonstrasi dengan data sintetis.
create table if not exists public.demo_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'viewer'))
);

create table if not exists public.demo_nodes (
  id text primary key,
  site text not null,
  code text not null,
  name text not null,
  service_type text not null check (service_type in ('HFC', 'FTTH', 'CORPORATE')),
  status text not null default 'AKTIF' check (status in ('AKTIF', 'GANGGUAN', 'DISMANTLE')),
  updated_at timestamptz not null default now()
);

create or replace function public.demo_current_role()
returns text language sql stable security definer set search_path = '' as $$
  select role from public.demo_profiles where user_id = (select auth.uid())
$$;
revoke all on function public.demo_current_role() from public;
grant execute on function public.demo_current_role() to authenticated;

alter table public.demo_profiles enable row level security;
alter table public.demo_nodes enable row level security;
revoke all on public.demo_profiles, public.demo_nodes from anon;
grant select on public.demo_profiles to authenticated;
grant select, insert, update, delete on public.demo_nodes to authenticated;

create policy "demo_profiles_read_self" on public.demo_profiles
  for select to authenticated using (user_id = (select auth.uid()));
create policy "demo_nodes_read_authenticated" on public.demo_nodes
  for select to authenticated using ((select public.demo_current_role()) in ('admin','editor','viewer'));
create policy "demo_nodes_insert_editors" on public.demo_nodes
  for insert to authenticated with check ((select public.demo_current_role()) in ('admin','editor'));
create policy "demo_nodes_update_editors" on public.demo_nodes
  for update to authenticated
  using ((select public.demo_current_role()) in ('admin','editor'))
  with check ((select public.demo_current_role()) in ('admin','editor'));
create policy "demo_nodes_delete_admin" on public.demo_nodes
  for delete to authenticated using ((select public.demo_current_role()) = 'admin');

-- Role hanya boleh diberikan melalui prosedur administrasi tepercaya.
-- Jangan memberi pengguna biasa UPDATE pada kolom role.
