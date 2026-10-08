with new_collection as (
  insert into collections (name, slug)
  values ('Bridal Collection Fall/Winter 2026', 'bridal-fall-winter-2026')
  on conflict (slug) do update
  set name = excluded.name,
      is_active = true
  returning id
)
insert into subcategories (collection_id, name, slug)
select id, 'All', 'all'
from new_collection
on conflict (collection_id, slug) do update
set name = excluded.name,
    is_active = true;
