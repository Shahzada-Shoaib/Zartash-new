"use server";

import { revalidatePath } from "next/cache";
import { revalidateStorefrontCatalog } from "@/lib/cache/revalidate-storefront";
import { createCollection, createSubcategory } from "@/lib/data/catalog";
import { slugify } from "@/lib/utils/slugify";

export async function createCollectionAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  if (!name) return;

  await createCollection({
    name,
    slug: slugify(slugInput || name),
  });

  revalidatePath("/admin");
  revalidatePath("/admin/collections");
  revalidatePath("/admin/products/new");
  revalidateStorefrontCatalog();
}

export async function createSubcategoryAction(formData: FormData) {
  const collectionId = String(formData.get("collectionId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();

  if (!collectionId || !name) return;

  await createSubcategory({
    collectionId,
    name,
    slug: slugify(slugInput || name),
  });

  revalidatePath("/admin");
  revalidatePath("/admin/collections");
  revalidatePath("/admin/products/new");
  revalidateStorefrontCatalog();
}
