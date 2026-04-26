type CollectionCreateSectionProps = {
  action: (formData: FormData) => Promise<void>;
};

export default function CollectionCreateSection({ action }: CollectionCreateSectionProps) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Add Collection</h2>
      <form action={action} className="mt-4 space-y-3">
        <input
          name="name"
          placeholder="Collection name"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
        />
        <input
          name="slug"
          placeholder="Optional slug (auto from name if blank)"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
        >
          Save Collection
        </button>
      </form>
    </section>
  );
}
