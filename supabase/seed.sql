insert into collections (name, slug)
values
  ('Signature', 'signature'),
  ('Classic', 'classic'),
  ('Heritage', 'heritage'),
  ('Florence', 'florence')
on conflict (slug) do update
set name = excluded.name;

insert into subcategories (collection_id, name, slug)
select c.id, x.name, x.slug
from collections c
cross join (
  values ('Bridal', 'bridal'), ('Formal', 'formal')
) as x(name, slug)
on conflict (collection_id, slug) do update
set name = excluded.name;
