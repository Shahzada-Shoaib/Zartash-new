"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminProductRecord, CollectionOption } from "@/lib/data/catalog";
import ProductEditorDrawer from "@/components/admin/products/ProductEditorDrawer";
import {
  emptyProductDraft,
  mapRecordToEditable,
  parseApiError,
  type ApiErrorPayload,
  type EditableProduct,
} from "@/components/admin/products/adminProductUtils";

type DrawerMode = "closed" | "create" | "edit";

type AdminProductsHubProps = {
  collections: CollectionOption[];
  initialProducts: AdminProductRecord[];
  /** Opens the new-product drawer once on mount (e.g. `/admin/products/new`). */
  initialDrawerMode?: "create" | "closed";
};

export default function AdminProductsHub({
  collections,
  initialProducts,
  initialDrawerMode = "closed",
}: AdminProductsHubProps) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [drawerMode, setDrawerMode] = useState<DrawerMode>("closed");
  const [draft, setDraft] = useState<EditableProduct>(() => emptyProductDraft(collections));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [initialCreateOpened, setInitialCreateOpened] = useState(false);
  const [imagePreview, setImagePreview] = useState<{ url: string; alt: string } | null>(null);

  useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);

  useEffect(() => {
    if (initialDrawerMode !== "create" || initialCreateOpened || collections.length === 0) return;
    setDraft(emptyProductDraft(collections));
    setDrawerMode("create");
    setInitialCreateOpened(true);
  }, [initialDrawerMode, initialCreateOpened, collections]);

  useEffect(() => {
    if (drawerMode === "closed" && !imagePreview) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerMode, imagePreview]);

  useEffect(() => {
    if (!imagePreview) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setImagePreview(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [imagePreview]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const searchMatch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.slug.toLowerCase().includes(normalizedSearch) ||
        product.collection_name.toLowerCase().includes(normalizedSearch) ||
        product.subcategory_name.toLowerCase().includes(normalizedSearch);
      return searchMatch;
    });
  }, [products, search]);

  async function refreshProducts() {
    setIsRefreshing(true);
    setListError(null);
    try {
      const response = await fetch("/api/admin/products", { method: "GET" });
      const payload = (await response.json()) as { products?: AdminProductRecord[] } & ApiErrorPayload;
      if (!response.ok || !payload.products) {
        throw new Error(parseApiError(payload, "Could not load products."));
      }
      setProducts(payload.products);
    } catch (error) {
      setListError(error instanceof Error ? error.message : "Could not load products.");
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleAfterSave() {
    await refreshProducts();
    router.refresh();
  }

  function openCreate() {
    setListError(null);
    setDraft(emptyProductDraft(collections));
    setDrawerMode("create");
  }

  function openEdit(product: AdminProductRecord) {
    setListError(null);
    setDraft(mapRecordToEditable(product));
    setDrawerMode("edit");
  }

  async function deleteFromList(product: AdminProductRecord) {
    const confirmed = window.confirm(`Delete "${product.name}" permanently? This cannot be undone.`);
    if (!confirmed) return;
    setListError(null);
    try {
      const response = await fetch("/api/admin/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product.id, hardDelete: true }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        throw new Error(parseApiError(payload, "Could not delete product."));
      }
      await refreshProducts();
      router.refresh();
    } catch (error) {
      setListError(error instanceof Error ? error.message : "Could not delete product.");
    }
  }

  function closeDrawer() {
    setDrawerMode("closed");
  }

  const drawerOpen = drawerMode !== "closed";

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Products</h2>
          <p className="mt-1 max-w-xl text-sm text-zinc-600">
            Browse all products, filter by status, then add or edit in a focused panel—no endless scrolling.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refreshProducts()}
            className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-50"
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing…" : "Refresh"}
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Add product
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, slug, collection…"
          className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>

      {listError ? <p className="mt-3 text-sm text-red-700">{listError}</p> : null}

      <div className="mt-4 overflow-auto rounded-lg border border-zinc-200">
        <table className="min-w-full text-sm">
          <thead className="bg-zinc-50 text-left text-zinc-600">
            <tr>
              <th className="px-3 py-2 font-medium">Image</th>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Slug</th>
              <th className="px-3 py-2 font-medium">Collection</th>
              <th className="px-3 py-2 font-medium">Subcategory</th>
              <th className="px-3 py-2 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {visibleProducts.map((product) => (
              <tr key={product.id} className="border-t border-zinc-100 hover:bg-zinc-50/60">
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() =>
                      setImagePreview({ url: product.main_image_url, alt: product.name })
                    }
                    className="relative block h-12 w-9 cursor-zoom-in overflow-hidden rounded border border-zinc-200 bg-zinc-100"
                    aria-label={`View larger image for ${product.name}`}
                  >
                    <Image src={product.main_image_url} alt={`${product.name} thumbnail`} fill className="object-cover" />
                  </button>
                </td>
                <td className="px-3 py-2 font-medium text-zinc-900">{product.name}</td>
                <td className="px-3 py-2 text-zinc-600">{product.slug}</td>
                <td className="px-3 py-2">{product.collection_name}</td>
                <td className="px-3 py-2">{product.subcategory_name}</td>
                <td className="px-3 py-2 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-800 transition hover:bg-white"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteFromList(product)}
                      className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-700 transition hover:bg-red-50"
                      aria-label={`Delete ${product.name}`}
                      title="Delete product"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {visibleProducts.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-zinc-500">
                  No products match your filters. Try &quot;Add product&quot; or adjust search.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {imagePreview ? (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Product image preview"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/70"
            onClick={() => setImagePreview(null)}
            aria-label="Close image preview"
          />
          <div className="relative z-10 h-[min(85vh,720px)] w-[min(90vw,540px)]">
            <Image
              src={imagePreview.url}
              alt={imagePreview.alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
          <button
            type="button"
            onClick={() => setImagePreview(null)}
            className="absolute right-4 top-4 z-20 rounded-full bg-white/90 px-3 py-1 text-lg leading-none text-zinc-900"
            aria-label="Close image preview"
          >
            ×
          </button>
        </div>
      ) : null}

      <ProductEditorDrawer
        open={drawerOpen}
        mode={drawerMode === "edit" ? "edit" : "create"}
        draft={draft}
        setDraft={setDraft}
        collections={collections}
        onClose={closeDrawer}
        onAfterSave={handleAfterSave}
      />
    </section>
  );
}
