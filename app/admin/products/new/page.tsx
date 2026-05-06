import Link from "next/link";
import AdminSetupError from "@/components/admin/AdminSetupError";
import AdminProductsHub from "@/components/admin/products/AdminProductsHub";
import { getCollectionsWithSubcategories, getProductsForAdmin } from "@/lib/data/catalog";

export default async function AdminNewProductPage() {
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
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-5 rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700">
          Full admin dashboard:{" "}
          <Link href="/admin" className="font-semibold text-zinc-900 underline">
            /admin
          </Link>
          . This page opens the new product editor automatically.
        </div>
        <AdminProductsHub
          collections={collections}
          initialProducts={products}
          initialDrawerMode="create"
        />
      </div>
    </main>
  );
}
