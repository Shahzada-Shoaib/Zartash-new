import Link from "next/link";
import AdminSetupError from "@/components/admin/AdminSetupError";
import CollectionCreateSection from "@/components/admin/CollectionCreateSection";
import CollectionsListSection from "@/components/admin/CollectionsListSection";
import SubcategoryCreateSection from "@/components/admin/SubcategoryCreateSection";
import { createCollectionAction, createSubcategoryAction } from "@/app/admin/actions";
import { getCollectionsWithSubcategories } from "@/lib/data/catalog";

export default async function AdminCollectionsPage() {
  let collections;
  try {
    collections = await getCollectionsWithSubcategories();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load collections.";
    return <AdminSetupError message={message} />;
  }

  return (
    <main className="min-h-screen bg-zinc-50 p-6 text-zinc-900 sm:p-10">
      <div className="mx-auto mb-5 w-full max-w-6xl rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm">
        Unified admin page available at{" "}
        <Link href="/admin" className="font-semibold text-zinc-900 underline">
          /admin
        </Link>
        .
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <CollectionCreateSection action={createCollectionAction} />
        <SubcategoryCreateSection collections={collections} action={createSubcategoryAction} />
      </div>
      <div className="mx-auto mt-8 w-full max-w-6xl">
        <CollectionsListSection collections={collections} />
      </div>
    </main>
  );
}
