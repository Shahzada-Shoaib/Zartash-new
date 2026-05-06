import AdminDashboardShell from "@/components/admin/AdminDashboardShell";
import AdminSetupError from "@/components/admin/AdminSetupError";
import AdminProductsHub from "@/components/admin/products/AdminProductsHub";
import CollectionCreateSection from "@/components/admin/CollectionCreateSection";
import CollectionsListSection from "@/components/admin/CollectionsListSection";
import SubcategoryCreateSection from "@/components/admin/SubcategoryCreateSection";
import { createCollectionAction, createSubcategoryAction } from "@/app/admin/actions";
import { getCollectionsWithSubcategories, getProductsForAdmin } from "@/lib/data/catalog";

export default async function AdminPage() {
  let collections;
  let products;
  try {
    [collections, products] = await Promise.all([
      getCollectionsWithSubcategories(),
      getProductsForAdmin(),
    ]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load admin data.";
    return <AdminSetupError message={message} />;
  }

  return (
    <main className="min-h-screen bg-zinc-50 p-6 text-zinc-900 sm:p-10">
      <AdminDashboardShell
        collectionsContent={
          <>
            <CollectionCreateSection action={createCollectionAction} />
            <CollectionsListSection collections={collections} />
          </>
        }
        subcategoriesContent={
          <>
            <SubcategoryCreateSection
              collections={collections}
              action={createSubcategoryAction}
            />
            <CollectionsListSection collections={collections} />
          </>
        }
        productsContent={<AdminProductsHub collections={collections} initialProducts={products} />}
      />
    </main>
  );
}
