import type { AdminProductRecord, CollectionOption } from "@/lib/data/catalog";

export type ProductStatus = "draft" | "active" | "archived";

export type GalleryItem = {
  id?: string;
  image_url: string;
  public_id: string;
  sort_order: number;
};

export type EditableProduct = {
  id: string;
  subcategory_id: string;
  name: string;
  slug: string;
  description: string;
  details_eyebrow: string;
  details_tagline: string;
  status: ProductStatus;
  main_image_url: string;
  hover_image_url: string;
  main_image_public_id: string;
  hover_image_public_id: string;
  collection_slug: string;
  subcategory_slug: string;
  gallery: GalleryItem[];
};

export type ApiErrorPayload =
  | { error?: string }
  | {
      error?: {
        code?: string;
        message?: string;
      };
    };

export function parseApiError(payload: ApiErrorPayload, fallback: string) {
  if (
    "error" in payload &&
    payload.error &&
    typeof payload.error === "object" &&
    typeof payload.error.message === "string"
  ) {
    return payload.error.message;
  }
  if ("error" in payload && typeof payload.error === "string") {
    return payload.error;
  }
  return fallback;
}

export function getStatusClasses(status: ProductStatus) {
  if (status === "active") return "bg-emerald-100 text-emerald-700";
  if (status === "draft") return "bg-amber-100 text-amber-700";
  return "bg-zinc-200 text-zinc-700";
}

export function mapRecordToEditable(product: AdminProductRecord): EditableProduct {
  return {
    id: product.id,
    subcategory_id: product.subcategory_id,
    name: product.name,
    slug: product.slug,
    description: product.description ?? "",
    details_eyebrow: product.details_eyebrow ?? "",
    details_tagline: product.details_tagline ?? "",
    status: product.status,
    main_image_url: product.main_image_url,
    hover_image_url: product.hover_image_url ?? "",
    main_image_public_id: product.main_image_public_id ?? "",
    hover_image_public_id: product.hover_image_public_id ?? "",
    collection_slug: product.collection_slug,
    subcategory_slug: product.subcategory_slug,
    gallery: product.gallery
      .map((image) => ({
        id: image.id,
        image_url: image.image_url,
        public_id: image.public_id,
        sort_order: image.sort_order,
      }))
      .sort((a, b) => a.sort_order - b.sort_order),
  };
}

export function emptyProductDraft(collections: CollectionOption[]): EditableProduct {
  const firstCollection = collections[0];
  const firstSub = firstCollection?.subcategories[0];
  return {
    id: "",
    subcategory_id: firstSub?.id ?? "",
    name: "",
    slug: "",
    description: "",
    details_eyebrow: "",
    details_tagline: "",
    status: "active",
    main_image_url: "",
    hover_image_url: "",
    main_image_public_id: "",
    hover_image_public_id: "",
    collection_slug: firstCollection?.slug ?? "",
    subcategory_slug: firstSub?.slug ?? "",
    gallery: [],
  };
}
