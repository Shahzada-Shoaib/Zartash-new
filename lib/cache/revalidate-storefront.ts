import { revalidatePath, revalidateTag } from "next/cache";
import {
  STOREFRONT_CATALOG_TAG,
  getStorefrontCollectionPaths,
  getStorefrontListingPaths,
} from "@/lib/cache/storefront";

export function revalidateStorefrontCatalog() {
  revalidateTag(STOREFRONT_CATALOG_TAG, { expire: 0 });
  for (const path of getStorefrontCollectionPaths()) {
    revalidatePath(path);
  }
  for (const path of getStorefrontListingPaths()) {
    revalidatePath(path);
  }
}
