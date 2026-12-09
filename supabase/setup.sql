-- Configuração idempotente do catálogo Arte com Pedraria
create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2),
  image_url text,
  category_id uuid references public.categories(id) on delete set null,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products add column if not exists description text;
alter table public.products add column if not exists price numeric(10,2);
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists category_id uuid references public.categories(id) on delete set null;
alter table public.products add column if not exists is_active boolean not null default true;
alter table public.products add column if not exists is_featured boolean not null default false;
alter table public.products add column if not exists sort_order integer not null default 0;
alter table public.products add column if not exists created_at timestamptz not null default now();
alter table public.products add column if not exists updated_at timestamptz not null default now();

alter table public.categories enable row level security;
alter table public.products enable row level security;

drop policy if exists "Categorias públicas para leitura" on public.categories;
create policy "Categorias públicas para leitura" on public.categories
for select to anon, authenticated using (true);

drop policy if exists "Produtos ativos visíveis ao público" on public.products;
create policy "Produtos ativos visíveis ao público" on public.products
for select to anon, authenticated using (is_active = true);

drop policy if exists "Administrador gerencia produtos" on public.products;
create policy "Administrador gerencia produtos" on public.products
for all to authenticated using (true) with check (true);

drop policy if exists "Administrador gerencia categorias" on public.categories;
create policy "Administrador gerencia categorias" on public.categories
for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('produtos', 'produtos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true;

drop policy if exists "Fotos de produtos visíveis publicamente" on storage.objects;
create policy "Fotos de produtos visíveis publicamente" on storage.objects
for select to anon, authenticated using (bucket_id = 'produtos');

drop policy if exists "Administrador envia fotos de produtos" on storage.objects;
create policy "Administrador envia fotos de produtos" on storage.objects
for insert to authenticated with check (bucket_id = 'produtos');

drop policy if exists "Administrador atualiza fotos de produtos" on storage.objects;
create policy "Administrador atualiza fotos de produtos" on storage.objects
for update to authenticated using (bucket_id = 'produtos') with check (bucket_id = 'produtos');

drop policy if exists "Administrador exclui fotos de produtos" on storage.objects;
create policy "Administrador exclui fotos de produtos" on storage.objects
for delete to authenticated using (bucket_id = 'produtos');

insert into public.categories (name, slug) values
('Bolsas','bolsas'),('Pedraria','pedraria'),('Acessórios','acessorios'),('Nécessaires','necessaires'),('Personalizados','personalizados')
on conflict (slug) do nothing;
