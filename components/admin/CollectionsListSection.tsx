import { type CollectionOption } from "@/lib/data/catalog";

type CollectionsListSectionProps = {
  collections: CollectionOption[];
};

export default function CollectionsListSection({ collections }: CollectionsListSectionProps) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Collections</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {collections.map((collection) => (
          <article key={collection.id} className="rounded-lg border border-zinc-200 p-4">
            <p className="text-sm font-semibold uppercase text-zinc-500">{collection.slug}</p>
            <h3 className="mt-1 text-lg font-semibold">{collection.name}</h3>
            <ul className="mt-3 space-y-1 text-sm text-zinc-700">
              {collection.subcategories.map((subcategory) => (
                <li key={subcategory.id}>- {subcategory.name}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
