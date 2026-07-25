"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { type CollectionOption } from "@/lib/data/catalog";
import { uploadProductImage } from "@/lib/cloudinary/upload";

type SubcategoryCreateSectionProps = {
  collections: CollectionOption[];
  action: (formData: FormData) => Promise<void>;
};
type ApiErrorPayload =
  | { error?: string }
  | {
      error?: {
        code?: string;
        message?: string;
      };
    };

export default function SubcategoryCreateSection({
  collections,
  action,
}: SubcategoryCreateSectionProps) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function deleteSubcategory(subcategoryId: string, subcategoryName: string) {
    if (!window.confirm(`Delete "${subcategoryName}"? This cannot be undone.`)) return;

    try {
      setDeletingId(subcategoryId);
      setMessage(null);
      setError(null);
      const response = await fetch("/api/admin/subcategories", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subcategoryId }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        if (
          "error" in payload &&
          payload.error &&
          typeof payload.error === "object" &&
          typeof payload.error.message === "string"
        ) {
          throw new Error(payload.error.message);
        }
        throw new Error("Subcategory could not be deleted.");
      }

      setMessage(`"${subcategoryName}" deleted.`);
      router.refresh();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error ? deleteError.message : "Subcategory could not be deleted.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function handleBannerUpload(
    file: File,
    collectionSlug: string,
    subcategoryId: string,
    subcategorySlug: string,
  ) {
    try {
      setLoadingId(subcategoryId);
      setMessage(null);
      setError(null);

      const upload = await uploadProductImage(file, {
        slug: subcategorySlug,
        collectionSlug,
        subcategorySlug,
        variant: "banner",
      });

      const response = await fetch("/api/admin/subcategories/banner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subcategoryId,
          bannerImageUrl: upload.secure_url,
          bannerImagePublicId: upload.public_id,
        }),
      });

      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        if (
          "error" in payload &&
          payload.error &&
          typeof payload.error === "object" &&
          typeof payload.error.message === "string"
        ) {
          throw new Error(payload.error.message);
        }
        if ("error" in payload && typeof payload.error === "string") {
          throw new Error(payload.error);
        }
        throw new Error("Failed to save banner image.");
      }

      setMessage("Banner image updated. Refresh page to see latest preview.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Banner upload failed.");
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Add Subcategory</h2>
      <form action={action} className="mt-4 space-y-3">
        <select
          name="collectionId"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
          defaultValue=""
        >
          <option value="" disabled>
            Select collection
          </option>
          {collections.map((collection) => (
            <option key={collection.id} value={collection.id}>
              {collection.name}
            </option>
          ))}
        </select>
        <input
          name="name"
          placeholder="Subcategory name"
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
          Save Subcategory
        </button>
      </form>

      <div className="mt-8 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600">
          Subcategory Banner Images
        </h3>
        {collections.map((collection) => (
          <div key={collection.id} className="rounded-lg border border-zinc-200 p-3">
            <p className="text-sm font-semibold">{collection.name}</p>
            <div className="mt-2 grid gap-3 md:grid-cols-2">
              {collection.subcategories.map((subcategory) => (
                <div key={subcategory.id} className="rounded-md border border-zinc-200 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">{subcategory.name}</p>
                    <button
                      type="button"
                      onClick={() => void deleteSubcategory(subcategory.id, subcategory.name)}
                      disabled={deletingId === subcategory.id}
                      className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      {deletingId === subcategory.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    Current: {subcategory.banner_image_url ? "Set" : "Not set"}
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-2 block w-full text-xs"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      void handleBannerUpload(
                        file,
                        collection.slug,
                        subcategory.id,
                        subcategory.slug,
                      );
                    }}
                  />
                  {loadingId === subcategory.id ? (
                    <p className="mt-1 text-xs text-zinc-500">Uploading...</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {message ? <p className="mt-4 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </section>
  );
}
