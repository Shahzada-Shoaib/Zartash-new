export const STOREFRONT_CATALOG_TAG = "storefront-catalog";

export const STOREFRONT_COLLECTIONS = [
  "signature",
  "classic",
  "heritage",
  "florence",
  "rtw",
  "bridal-fall-winter-2026",
] as const;
export const STOREFRONT_SUBCATEGORIES = ["bridal", "formal"] as const;

export function getCollectionTag(collectionSlug: string) {
  return `storefront-collection:${collectionSlug}`;
}

export function getListingTag(collectionSlug: string, subcategorySlug: string) {
  return `storefront-listing:${collectionSlug}:${subcategorySlug}`;
}

export function getStorefrontListingPaths() {
  return STOREFRONT_COLLECTIONS.flatMap((collection) =>
    STOREFRONT_SUBCATEGORIES.map((subcategory) => `/${collection}/${subcategory}`),
  );
}

export function getStorefrontCollectionPaths() {
  return STOREFRONT_COLLECTIONS.map((collection) => `/${collection}`);
}
