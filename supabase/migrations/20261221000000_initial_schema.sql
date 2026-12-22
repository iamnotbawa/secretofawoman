create extension if not exists pgcrypto;
create type staff_role as enum ('OWNER','ADMINISTRATOR','PRODUCT_MANAGER','ORDER_MANAGER','CUSTOMER_SUPPORT');
create type order_status as enum ('pending','contacted','confirmed','processing','ready_for_dispatch','shipped','delivered','cancelled');

create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text, email text, phone text, role staff_role, active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.staff_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, role staff_role not null, created_at timestamptz not null default now(), unique(user_id));
create table public.role_permissions (id uuid primary key default gen_random_uuid(), role staff_role not null, permission text not null, unique(role,permission));
create table public.categories (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique, active boolean not null default true, created_at timestamptz not null default now());
create table public.products (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, description text, price_kobo bigint, sale_price_kobo bigint, category_id uuid references public.categories(id), sku text unique, stock_quantity integer not null default 0 check(stock_quantity>=0), low_stock_threshold integer not null default 5 check(low_stock_threshold>=0), ingredients text, usage_instructions text, precautions text, is_featured boolean not null default false, published boolean not null default false, review_required boolean not null default true, created_by uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now(), constraint valid_sale_price check(sale_price_kobo is null or (price_kobo is null or sale_price_kobo <= price_kobo)));
create table public.product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, storage_path text not null, alt_text text, is_primary boolean not null default false, sort_order integer not null default 0, created_at timestamptz not null default now());
create table public.customers (id uuid primary key default gen_random_uuid(), user_id uuid unique references auth.users(id) on delete set null, full_name text not null, email text, phone text not null, created_at timestamptz not null default now());
create table public.customer_addresses (id uuid primary key default gen_random_uuid(), customer_id uuid not null references public.customers(id) on delete cascade, label text, state text not null, city text not null, full_address text not null, instructions text, is_default boolean not null default false, created_at timestamptz not null default now());
create table public.orders (id uuid primary key default gen_random_uuid(), order_reference text not null unique, customer_id uuid references public.customers(id), customer_name text not null, customer_phone text not null, customer_email text, delivery_state text not null, delivery_city text not null, delivery_address text not null, delivery_instructions text, subtotal_kobo bigint not null check(subtotal_kobo>=0), delivery_fee_kobo bigint, total_kobo bigint not null check(total_kobo>=0), status order_status not null default 'pending', paid boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, product_id uuid references public.products(id), product_name text not null, unit_price_kobo bigint not null check(unit_price_kobo>=0), quantity integer not null check(quantity>0));
create table public.inventory_transactions (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id), quantity_change integer not null, reason text not null, order_id uuid references public.orders(id), staff_id uuid references public.profiles(id), created_at timestamptz not null default now());
create table public.activity_logs (id bigint generated always as identity primary key, staff_id uuid references public.profiles(id), action text not null, record_type text, record_id text, metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now());
create table public.store_settings (key text primary key, value jsonb not null, updated_by uuid references public.profiles(id), updated_at timestamptz not null default now());

create index on public.products(category_id); create index on public.products(published); create index on public.orders(status); create index on public.orders(created_at desc); create index on public.order_items(order_id); create index on public.inventory_transactions(product_id); create index on public.activity_logs(created_at desc);

insert into public.role_permissions(role,permission) values
('OWNER','*'),('ADMINISTRATOR','products.manage'),('ADMINISTRATOR','orders.manage'),('ADMINISTRATOR','inventory.manage'),('ADMINISTRATOR','customers.manage'),('PRODUCT_MANAGER','products.manage'),('PRODUCT_MANAGER','inventory.manage'),('PRODUCT_MANAGER','categories.manage'),('ORDER_MANAGER','orders.manage'),('CUSTOMER_SUPPORT','customers.view'),('CUSTOMER_SUPPORT','orders.view');

alter table public.profiles enable row level security; alter table public.staff_roles enable row level security; alter table public.role_permissions enable row level security; alter table public.categories enable row level security; alter table public.products enable row level security; alter table public.product_images enable row level security; alter table public.customers enable row level security; alter table public.customer_addresses enable row level security; alter table public.orders enable row level security; alter table public.order_items enable row level security; alter table public.inventory_transactions enable row level security; alter table public.activity_logs enable row level security; alter table public.store_settings enable row level security;

create or replace function public.has_role(allowed text[]) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from staff_roles sr join profiles p on p.id=sr.user_id where sr.user_id=auth.uid() and p.active and sr.role::text=any(allowed));$$;
create or replace function public.is_owner() returns boolean language sql stable security definer set search_path=public as $$select public.has_role(array['OWNER']);$$;

create policy "published products public" on public.products for select using(published=true); create policy "staff read products" on public.products for select using(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER','ORDER_MANAGER','CUSTOMER_SUPPORT']));
create policy "product managers write" on public.products for all using(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));
create policy "published categories public" on public.categories for select using(active=true); create policy "staff categories" on public.categories for all using(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));
create policy "public images" on public.product_images for select using(exists(select 1 from public.products p where p.id=product_id and p.published=true)); create policy "staff images" on public.product_images for all using(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));
create policy "staff orders" on public.orders for all using(public.has_role(array['OWNER','ADMINISTRATOR','ORDER_MANAGER','CUSTOMER_SUPPORT'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','ORDER_MANAGER']));
create policy "staff order items" on public.order_items for all using(public.has_role(array['OWNER','ADMINISTRATOR','ORDER_MANAGER','CUSTOMER_SUPPORT'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','ORDER_MANAGER']));
create policy "profiles read self" on public.profiles for select using(id=auth.uid()); create policy "owner read profiles" on public.profiles for select using(public.is_owner()); create policy "owner manage profiles" on public.profiles for all using(public.is_owner()) with check(public.is_owner());
create policy "owner staff roles" on public.staff_roles for all using(public.is_owner()) with check(public.is_owner()); create policy "owner permissions" on public.role_permissions for select using(public.is_owner());
create policy "staff inventory" on public.inventory_transactions for all using(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER'])) with check(public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));
create policy "owner logs" on public.activity_logs for select using(public.is_owner()); create policy "staff settings" on public.store_settings for all using(public.is_owner()) with check(public.is_owner());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "public read product images" on storage.objects for select using(bucket_id='product-images');
create policy "staff upload product images" on storage.objects for insert with check(bucket_id='product-images' and public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));
create policy "staff delete product images" on storage.objects for delete using(bucket_id='product-images' and public.has_role(array['OWNER','ADMINISTRATOR','PRODUCT_MANAGER']));

insert into public.categories(name,slug) values ('Herbal Wellness','herbal-wellness'),('Herbal Preparations','herbal-preparations') on conflict do nothing;
insert into public.products(name,slug,description,price_kobo,category_id,stock_quantity,published,review_required)
select v.name,v.slug,v.description,v.price_kobo,c.id,0,false,true
from (values
('Secret Flame','secret-flame','Verified ingredients and usage information are pending review.',1500000),
('Sirrin Mu Mata','sirrin-mu-mata','Verified ingredients and usage information are pending review.',500000),
('Royal Roots','royal-roots','Verified ingredients and usage information are pending review.',1000000),
('Herbal Chicken','herbal-chicken','Verified preparation and ingredient information is pending review.',2000000),
('N’Ima','nima','Verified ingredients and usage information are pending review.',1500000),
('Back to Virgin','back-to-virgin','Verified ingredients and usage information are pending review.',1500000),
('Ruwan Tabaje','ruwan-tabaje','Price and verified product information are pending review.',null)
) as v(name,slug,description,price_kobo)
cross join lateral (select id from public.categories where slug=case when v.slug='herbal-chicken' then 'herbal-preparations' else 'herbal-wellness' end limit 1) c
on conflict(slug) do nothing;
