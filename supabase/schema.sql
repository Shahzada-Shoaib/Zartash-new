create extension if not exists pgcrypto;

create table if not exists collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists subcategories (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references collections(id) on delete cascade,
  name text not null,
  slug text not null,
  banner_image_url text,
  banner_image_public_id text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (collection_id, slug)
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  subcategory_id uuid not null references subcategories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  details_eyebrow text,
  details_tagline text,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  main_image_url text not null,
  hover_image_url text,
  main_image_public_id text,
  hover_image_public_id text,
  created_at timestamptz not null default now()
);

create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  public_id text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_subcategories_collection on subcategories(collection_id);
create index if not exists idx_products_subcategory on products(subcategory_id);
create index if not exists idx_products_status on products(status);
create index if not exists idx_product_images_product on product_images(product_id);
