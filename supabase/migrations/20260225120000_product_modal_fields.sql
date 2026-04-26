-- Storefront product modal copy (managed from admin).
alter table products add column if not exists details_eyebrow text;
alter table products add column if not exists details_tagline text;
