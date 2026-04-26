"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import type { CollectionOption } from "@/lib/data/catalog";
import { uploadProductImage } from "@/lib/cloudinary/upload";
import { slugify } from "@/lib/utils/slugify";
import {
  type ApiErrorPayload,
  type EditableProduct,
  parseApiError,
} from "@/components/admin/products/adminProductUtils";

type ProductEditorDrawerProps = {
  open: boolean;
  mode: "create" | "edit";
  draft: EditableProduct;
  setDraft: Dispatch<SetStateAction<EditableProduct>>;
  collections: CollectionOption[];
  onClose: () => void;
  onAfterSave: () => Promise<void>;
};

export default function ProductEditorDrawer({
  open,
  mode,
  draft,
  setDraft,
  collections,
  onClose,
  onAfterSave,
}: ProductEditorDrawerProps) {
  const titleId = useId();
  const [isSaving, setIsSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);

  useEffect(() => {
    if (!open) {
      setBanner(null);
      setIsSaving(false);
    }
  }, [open]);

  const selectedCollection = useMemo(
    () =>
      collections.find((collection) =>
        collection.subcategories.some((subcategory) => subcategory.id === draft.subcategory_id),
      ) ?? null,
    [collections, draft.subcategory_id],
  );

  const selectedSubcategory = useMemo(
    () =>
      selectedCollection?.subcategories.find((subcategory) => subcategory.id === draft.subcategory_id) ??
      null,
    [selectedCollection, draft.subcategory_id],
  );

  const resolvedSlug = useMemo(() => slugify(draft.slug || draft.name), [draft.slug, draft.name]);

  function updateGallery(nextGallery: EditableProduct["gallery"]) {
    setDraft((current) => ({
      ...current,
      gallery: nextGallery.map((image, index) => ({ ...image, sort_order: index })),
    }));
  }

  async function handleMainImageChange(event: ChangeEvent<HTMLInputElement>) {
    if (!selectedCollection || !selectedSubcategory) {
      setBanner({ type: "error", text: "Select a collection and subcategory first." });
      return;
    }
    const file = event.target.files?.[0];
    if (!file) return;
    setBanner({ type: "info", text: "Uploading main image…" });
    try {
      const upload = await uploadProductImage(file, {
        slug: resolvedSlug || slugify(draft.name || "product"),
        collectionSlug: selectedCollection.slug,
        subcategorySlug: selectedSubcategory.slug,
        variant: "main",
      });
      setDraft((current) => ({
        ...current,
        main_image_url: upload.secure_url,
        main_image_public_id: upload.public_id,
      }));
      setBanner({ type: "success", text: "Main image uploaded." });
    } catch (uploadError) {
      setBanner({
        type: "error",
        text: uploadError instanceof Error ? uploadError.message : "Main image upload failed.",
      });
    } finally {
      event.target.value = "";
    }
  }

  async function handleHoverImageChange(event: ChangeEvent<HTMLInputElement>) {
    if (!selectedCollection || !selectedSubcategory) {
      setBanner({ type: "error", text: "Select a collection and subcategory first." });
      return;
    }
    const file = event.target.files?.[0];
    if (!file) return;
    setBanner({ type: "info", text: "Uploading hover image…" });
    try {
      const upload = await uploadProductImage(file, {
        slug: resolvedSlug || slugify(draft.name || "product"),
        collectionSlug: selectedCollection.slug,
        subcategorySlug: selectedSubcategory.slug,
        variant: "hover",
      });
      setDraft((current) => ({
        ...current,
        hover_image_url: upload.secure_url,
        hover_image_public_id: upload.public_id,
      }));
      setBanner({ type: "success", text: "Hover image uploaded." });
    } catch (uploadError) {
      setBanner({
        type: "error",
        text: uploadError instanceof Error ? uploadError.message : "Hover image upload failed.",
      });
    } finally {
      event.target.value = "";
    }
  }

  async function handleAddGalleryImages(event: ChangeEvent<HTMLInputElement>) {
    if (!selectedCollection || !selectedSubcategory) {
      setBanner({ type: "error", text: "Select a collection and subcategory first." });
      return;
    }
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setBanner({ type: "info", text: `Uploading ${files.length} gallery image(s)…` });
    try {
      const uploads = await Promise.all(
        files.map((file) =>
          uploadProductImage(file, {
            slug: resolvedSlug || slugify(draft.name || "product"),
            collectionSlug: selectedCollection.slug,
            subcategorySlug: selectedSubcategory.slug,
            variant: "gallery",
          }),
        ),
      );
      setDraft((current) => ({
        ...current,
        gallery: [
          ...current.gallery,
          ...uploads.map((upload, index) => ({
            image_url: upload.secure_url,
            public_id: upload.public_id,
            sort_order: current.gallery.length + index,
          })),
        ],
      }));
      setBanner({ type: "success", text: "Gallery updated." });
    } catch (uploadError) {
      setBanner({
        type: "error",
        text: uploadError instanceof Error ? uploadError.message : "Gallery upload failed.",
      });
    } finally {
      event.target.value = "";
    }
  }

  async function saveCreate() {
    if (!draft.subcategory_id) {
      setBanner({ type: "error", text: "Select a subcategory." });
      return;
    }
    if (!draft.name.trim() || !resolvedSlug) {
      setBanner({ type: "error", text: "Name and slug are required." });
      return;
    }
    if (!draft.main_image_url || !draft.main_image_public_id) {
      setBanner({ type: "error", text: "Upload a main image before saving." });
      return;
    }

    setIsSaving(true);
    setBanner({ type: "info", text: "Saving product…" });
    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: {
            subcategory_id: draft.subcategory_id,
            name: draft.name.trim(),
            slug: resolvedSlug,
            description: draft.description.trim() || null,
            details_eyebrow: draft.details_eyebrow.trim() || null,
            details_tagline: draft.details_tagline.trim() || null,
            status: draft.status,
            main_image_url: draft.main_image_url,
            hover_image_url: draft.hover_image_url || null,
            main_image_public_id: draft.main_image_public_id,
            hover_image_public_id: draft.hover_image_public_id || null,
          },
          galleryImages: draft.gallery.map((image, index) => ({
            image_url: image.image_url,
            public_id: image.public_id,
            sort_order: index,
          })),
        }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        throw new Error(parseApiError(payload, "Product could not be saved."));
      }
      setBanner({ type: "success", text: "Product created." });
      await onAfterSave();
      onClose();
    } catch (saveError) {
      setBanner({
        type: "error",
        text: saveError instanceof Error ? saveError.message : "Save failed.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function saveEdit() {
    if (!draft.id) return;
    setIsSaving(true);
    setBanner({ type: "info", text: "Saving changes…" });
    try {
      const response = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: {
            id: draft.id,
            subcategory_id: draft.subcategory_id,
            name: draft.name.trim(),
            slug: resolvedSlug,
            description: draft.description.trim() || null,
            details_eyebrow: draft.details_eyebrow.trim() || null,
            details_tagline: draft.details_tagline.trim() || null,
            status: draft.status,
            main_image_url: draft.main_image_url,
            hover_image_url: draft.hover_image_url || null,
            main_image_public_id: draft.main_image_public_id,
            hover_image_public_id: draft.hover_image_public_id || null,
          },
          galleryImages: draft.gallery.map((image, index) => ({
            image_url: image.image_url,
            public_id: image.public_id,
            sort_order: index,
          })),
        }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        throw new Error(parseApiError(payload, "Product could not be updated."));
      }
      setBanner({ type: "success", text: "Product updated." });
      await onAfterSave();
      onClose();
    } catch (saveError) {
      setBanner({
        type: "error",
        text: saveError instanceof Error ? saveError.message : "Update failed.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function archiveProduct() {
    if (!draft.id) return;
    setIsSaving(true);
    setBanner({ type: "info", text: "Archiving…" });
    try {
      const response = await fetch("/api/admin/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: draft.id }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        throw new Error(parseApiError(payload, "Could not archive product."));
      }
      setBanner({ type: "success", text: "Product archived." });
      await onAfterSave();
      onClose();
    } catch (archiveError) {
      setBanner({
        type: "error",
        text: archiveError instanceof Error ? archiveError.message : "Archive failed.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  const headerTitle = mode === "create" ? "New product" : `Edit: ${draft.name || "Product"}`;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="product-editor-shell"
          className="fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.button
            type="button"
            aria-label="Close editor"
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              if (!isSaving) onClose();
            }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-0 flex flex-col bg-white shadow-2xl md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-2xl md:border-l md:border-zinc-200"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <header className="flex shrink-0 items-start justify-between gap-3 border-b border-zinc-200 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  {mode === "create" ? "Create" : "Edit"}
                </p>
                <h2 id={titleId} className="truncate text-lg font-semibold text-zinc-900">
                  {headerTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!isSaving) onClose();
                }}
                className="rounded-md border border-zinc-200 px-2.5 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-50"
              >
                Close
              </button>
            </header>

            {banner ? (
              <div
                className={`shrink-0 border-b px-4 py-2 text-sm sm:px-5 ${
                  banner.type === "error"
                    ? "border-red-100 bg-red-50 text-red-800"
                    : banner.type === "success"
                      ? "border-emerald-100 bg-emerald-50 text-emerald-900"
                      : "border-zinc-100 bg-zinc-50 text-zinc-800"
                }`}
              >
                {banner.text}
              </div>
            ) : null}

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={draft.name}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, name: event.target.value }))
                  }
                  placeholder="Product name"
                  className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                />
                <input
                  value={draft.slug}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, slug: event.target.value }))
                  }
                  placeholder="Slug (optional override)"
                  className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                />
                <p className="text-xs text-zinc-500 sm:col-span-2">URL slug: {resolvedSlug || "—"}</p>
                <select
                  value={draft.status}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      status: event.target.value as EditableProduct["status"],
                    }))
                  }
                  className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  value={draft.subcategory_id}
                  onChange={(event) => {
                    const nextSubcategoryId = event.target.value;
                    const collection = collections.find((item) =>
                      item.subcategories.some((subcategory) => subcategory.id === nextSubcategoryId),
                    );
                    const subcategory = collection?.subcategories.find(
                      (item) => item.id === nextSubcategoryId,
                    );
                    setDraft((current) => ({
                      ...current,
                      subcategory_id: nextSubcategoryId,
                      collection_slug: collection?.slug ?? current.collection_slug,
                      subcategory_slug: subcategory?.slug ?? current.subcategory_slug,
                    }));
                  }}
                  className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                >
                  {collections.map((collection) =>
                    collection.subcategories.map((subcategory) => (
                      <option key={subcategory.id} value={subcategory.id}>
                        {collection.name} / {subcategory.name}
                      </option>
                    )),
                  )}
                </select>
              </div>

              <textarea
                value={draft.description}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="Description (shown in the product modal on the storefront)"
                rows={4}
                className="mt-3 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
              />

              <div className="mt-4 space-y-3 rounded-lg border border-zinc-200 bg-zinc-50/50 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
                    Storefront modal
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Text shown when a customer opens this product. Leave fields empty to use the site default for that
                    line.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={draft.details_eyebrow}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, details_eyebrow: event.target.value }))
                    }
                    placeholder="Eyebrow (default: Zartash Couture)"
                    className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    value={draft.details_tagline}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, details_tagline: event.target.value }))
                    }
                    placeholder="Tagline (default: Made to measure)"
                    className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-lg border border-zinc-200 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-600">Main image</p>
                  <div className="relative aspect-[3/4] w-full max-w-[160px] overflow-hidden rounded-md bg-zinc-100">
                    {draft.main_image_url ? (
                      <Image src={draft.main_image_url} alt="Main" fill className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center p-3 text-center text-xs text-zinc-500">
                        Upload a main image (required)
                      </div>
                    )}
                  </div>
                  <input type="file" accept="image/*" onChange={handleMainImageChange} className="text-xs" />
                </div>
                <div className="space-y-2 rounded-lg border border-zinc-200 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-600">Hover image</p>
                  <div className="relative aspect-[3/4] w-full max-w-[160px] overflow-hidden rounded-md bg-zinc-100">
                    {draft.hover_image_url ? (
                      <Image src={draft.hover_image_url} alt="Hover" fill className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                        Optional
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input type="file" accept="image/*" onChange={handleHoverImageChange} className="text-xs" />
                    {draft.hover_image_url ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((current) => ({
                            ...current,
                            hover_image_url: "",
                            hover_image_public_id: "",
                          }))
                        }
                        className="rounded border border-zinc-300 px-2 py-1 text-[11px] text-zinc-700 hover:bg-zinc-100"
                      >
                        Clear hover
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-zinc-200 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-600">Gallery</p>
                  <input type="file" multiple accept="image/*" onChange={handleAddGalleryImages} className="text-xs" />
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {draft.gallery.map((image, index) => (
                    <div key={`${image.public_id}-${index}`} className="space-y-2 rounded border border-zinc-200 p-2">
                      <div className="relative aspect-[3/4] w-full max-w-[140px] overflow-hidden rounded bg-zinc-100">
                        <Image src={image.image_url} alt="" fill className="object-cover" />
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => {
                            const nextGallery = [...draft.gallery];
                            [nextGallery[index - 1], nextGallery[index]] = [
                              nextGallery[index],
                              nextGallery[index - 1],
                            ];
                            updateGallery(nextGallery);
                          }}
                          className="rounded border border-zinc-300 px-2 py-1 text-[11px] hover:bg-zinc-100 disabled:opacity-40"
                        >
                          Up
                        </button>
                        <button
                          type="button"
                          disabled={index === draft.gallery.length - 1}
                          onClick={() => {
                            const nextGallery = [...draft.gallery];
                            [nextGallery[index + 1], nextGallery[index]] = [
                              nextGallery[index],
                              nextGallery[index + 1],
                            ];
                            updateGallery(nextGallery);
                          }}
                          className="rounded border border-zinc-300 px-2 py-1 text-[11px] hover:bg-zinc-100 disabled:opacity-40"
                        >
                          Down
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextGallery = draft.gallery.filter((_, i) => i !== index);
                            updateGallery(nextGallery);
                          }}
                          className="rounded border border-red-200 px-2 py-1 text-[11px] text-red-700 hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {draft.gallery.length === 0 ? (
                    <p className="text-xs text-zinc-500">No gallery images yet.</p>
                  ) : null}
                </div>
              </div>
            </div>

            <footer className="flex shrink-0 flex-wrap gap-2 border-t border-zinc-200 bg-zinc-50/80 px-4 py-3 sm:px-5">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => void (mode === "create" ? saveCreate() : saveEdit())}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-zinc-400"
              >
                {isSaving ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
              </button>
              {mode === "edit" ? (
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void archiveProduct()}
                  className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-800 transition hover:bg-zinc-100 disabled:opacity-50"
                >
                  Archive
                </button>
              ) : null}
            </footer>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
