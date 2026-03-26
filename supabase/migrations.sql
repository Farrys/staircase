create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email varchar(255) not null unique,
  full_name varchar(255) not null,
  phone varchar(20),
  role varchar(20) not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id),
  status varchar(50) not null default 'new'
    check (status in ('new','processing','confirmed','production','ready','installed','completed','cancelled')),
  full_name varchar(255) not null,
  phone varchar(20) not null,
  address text not null,
  notes text,
  admin_comment text,
  total_price numeric(12,2) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_params (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  material varchar(50) not null check (material in ('wood','metal','glass')),
  steps_count smallint not null check (steps_count between 5 and 30),
  lighting boolean not null default false,
  smart_light boolean not null default false,
  extended_warranty boolean not null default false,
  base_price numeric(12,2) not null
);

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  from_status varchar(50) check (from_status in ('new','processing','confirmed','production','ready','installed','completed','cancelled')),
  to_status varchar(50) not null check (to_status in ('new','processing','confirmed','production','ready','installed','completed','cancelled')),
  comment text,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id),
  author_name varchar(255) not null,
  rating smallint not null check (rating between 1 and 5),
  text text not null,
  status varchar(20) not null default 'pending'
    check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null,
  email varchar(255) not null,
  phone varchar(20),
  text text not null,
  is_processed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title varchar(255) not null,
  description text,
  category varchar(50) not null check (category in ('wood','metal','glass')),
  image_url text not null,
  price numeric(12,2),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null,
  description text,
  price_from numeric(12,2),
  is_active boolean not null default true
);

create or replace function public.set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end; $$ language plpgsql;

create or replace function public.handle_new_user() returns trigger as $$
begin
  insert into public.users (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), 'client')
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.users.full_name);
  return new;
end; $$ language plpgsql security definer;

create or replace function public.handle_new_order_history() returns trigger as $$
begin
  insert into public.order_status_history (order_id, from_status, to_status, created_by)
  values (new.id, null, new.status, auth.uid());
  return new;
end; $$ language plpgsql security definer;

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at before update on public.orders for each row execute procedure public.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

drop trigger if exists trg_orders_initial_history on public.orders;
create trigger trg_orders_initial_history after insert on public.orders for each row execute procedure public.handle_new_order_history();

alter table public.users enable row level security;
alter table public.orders enable row level security;
alter table public.order_params enable row level security;
alter table public.order_status_history enable row level security;
alter table public.reviews enable row level security;
alter table public.messages enable row level security;
alter table public.gallery enable row level security;
alter table public.services enable row level security;

create or replace function public.is_admin() returns boolean language sql stable as $$
  select exists (select 1 from public.users where id = auth.uid() and role = 'admin');
$$;

drop policy if exists users_select on public.users;
drop policy if exists users_update on public.users;
drop policy if exists users_insert on public.users;
create policy users_select on public.users for select using (id = auth.uid() or public.is_admin());
create policy users_update on public.users for update using (id = auth.uid() or public.is_admin());
create policy users_insert on public.users for insert with check (id = auth.uid() or public.is_admin());

drop policy if exists orders_select on public.orders;
drop policy if exists orders_insert on public.orders;
drop policy if exists orders_update on public.orders;
create policy orders_select on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy orders_insert on public.orders for insert with check (user_id = auth.uid() or public.is_admin());
create policy orders_update on public.orders for update using (public.is_admin());

drop policy if exists order_params_select on public.order_params;
drop policy if exists order_params_insert on public.order_params;
drop policy if exists order_params_update on public.order_params;
create policy order_params_select on public.order_params for select using (
  exists (
    select 1 from public.orders
    where orders.id = order_params.order_id and (orders.user_id = auth.uid() or public.is_admin())
  )
);
create policy order_params_insert on public.order_params for insert with check (
  exists (
    select 1 from public.orders
    where orders.id = order_params.order_id and (orders.user_id = auth.uid() or public.is_admin())
  )
);
create policy order_params_update on public.order_params for update using (public.is_admin());

drop policy if exists order_history_select on public.order_status_history;
drop policy if exists order_history_insert on public.order_status_history;
create policy order_history_select on public.order_status_history for select using (
  exists (
    select 1 from public.orders
    where orders.id = order_status_history.order_id and (orders.user_id = auth.uid() or public.is_admin())
  )
);
create policy order_history_insert on public.order_status_history for insert with check (public.is_admin() or auth.uid() is not null);

drop policy if exists reviews_select on public.reviews;
drop policy if exists reviews_insert on public.reviews;
drop policy if exists reviews_update on public.reviews;
create policy reviews_select on public.reviews for select using (status = 'approved' or user_id = auth.uid() or public.is_admin());
create policy reviews_insert on public.reviews for insert with check (user_id = auth.uid());
create policy reviews_update on public.reviews for update using (public.is_admin());

drop policy if exists messages_admin_select on public.messages;
drop policy if exists messages_admin_update on public.messages;
create policy messages_admin_select on public.messages for select using (public.is_admin());
create policy messages_admin_update on public.messages for update using (public.is_admin());

drop policy if exists gallery_read_all on public.gallery;
drop policy if exists gallery_write_admin on public.gallery;
create policy gallery_read_all on public.gallery for select using (true);
create policy gallery_write_admin on public.gallery for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists services_read_all on public.services;
drop policy if exists services_write_admin on public.services;
create policy services_read_all on public.services for select using (true);
create policy services_write_admin on public.services for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

drop policy if exists gallery_storage_read on storage.objects;
drop policy if exists gallery_storage_write on storage.objects;
create policy gallery_storage_read on storage.objects for select using (bucket_id = 'gallery');
create policy gallery_storage_write on storage.objects for all using (bucket_id = 'gallery' and public.is_admin()) with check (bucket_id = 'gallery' and public.is_admin());
