import { NextResponse } from "next/server";
import { revalidateStorefrontCatalog } from "@/lib/cache/revalidate-storefront";
import { cloudinary } from "@/lib/cloudinary/server";
import {
  archiveProduct,
  createProductWithImages,
  deleteProduct,
  getProductByIdForAdmin,
  getProductsForAdmin,
  updateProductWithImages,
} from "@/lib/data/catalog";

type ProductPayload = {
  subcategory_id: string;
  name: string;
  slug: string;
  description: string | null;
  details_eyebrow?: string | null;
  details_tagline?: string | null;
  status: "draft" | "active" | "archived";
  main_image_url: string;
  hover_image_url: string | null;
  main_image_public_id: string | null;
  hover_image_public_id: string | null;
};

type GalleryPayload = {
  image_url: string;
  public_id: string;
  sort_order: number;
};

type RequestPayload = {
  product: ProductPayload;
  galleryImages: GalleryPayload[];
};

type UpdateRequestPayload = RequestPayload & {
  product: ProductPayload & { id: string };
};

type DeleteRequestPayload = {
  id: string;
  hardDelete?: boolean;
};

export const dynamic = "force-dynamic";

function createErrorResponse(code: string, message: string, status: number) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

function jsonNoStore(payload: unknown) {
  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

function isValidStatus(status: string): status is ProductPayload["status"] {
  return status === "draft" || status === "active" || status === "archived";
}

async function destroyCloudinaryAsset(publicId: string | null) {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { invalidate: true, resource_type: "image" });
  } catch {
    // Ignore cleanup failures to avoid blocking product edits.
  }
}

function trimOrNull(value: string | null | undefined) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed ? trimmed : null;
}

function normalizeProductPayload(product: ProductPayload) {
  return {
    ...product,
    details_eyebrow: trimOrNull(product.details_eyebrow),
    details_tagline: trimOrNull(product.details_tagline),
  };
}

function validateProductInput(product: ProductPayload) {
  if (!product?.subcategory_id || !product?.name || !product?.slug) {
    return createErrorResponse("INVALID_PRODUCT", "Missing required product fields.", 400);
  }
  if (!product.main_image_url || !product.main_image_public_id) {
    return createErrorResponse("MAIN_IMAGE_REQUIRED", "Main image is required.", 400);
  }
  if (!isValidStatus(product.status)) {
    return createErrorResponse("INVALID_STATUS", "Status must be draft, active, or archived.", 400);
  }
  return null;
}

export async function GET() {
  try {
    const products = await getProductsForAdmin();
    return jsonNoStore({ ok: true, products });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Products could not be loaded.";
    return createErrorResponse("PRODUCT_LIST_FAILED", message, 500);
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as RequestPayload;
    const validationError = validateProductInput(payload.product);
    if (validationError) {
      return validationError;
    }

    const productId = await createProductWithImages(
      normalizeProductPayload(payload.product),
      payload.galleryImages ?? [],
    );
    revalidateStorefrontCatalog();
    return jsonNoStore({ ok: true, productId });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Product could not be saved. Please retry.";
    return createErrorResponse("PRODUCT_SAVE_FAILED", message, 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const payload = (await request.json()) as UpdateRequestPayload;
    if (!payload?.product?.id) {
      return createErrorResponse("INVALID_PRODUCT", "Product ID is required.", 400);
    }

    const validationError = validateProductInput(payload.product);
    if (validationError) {
      return validationError;
    }

    const currentProduct = await getProductByIdForAdmin(payload.product.id);
    const normalizedProduct = normalizeProductPayload(payload.product);
    await updateProductWithImages(
      { ...normalizedProduct, id: payload.product.id },
      payload.galleryImages ?? [],
    );

    const nextGalleryPublicIds = new Set((payload.galleryImages ?? []).map((image) => image.public_id));
    const removedGalleryPublicIds = currentProduct.galleryPublicIds.filter(
      (publicId) => !nextGalleryPublicIds.has(publicId),
    );

    await Promise.all([
      payload.product.main_image_public_id !== currentProduct.mainImagePublicId
        ? destroyCloudinaryAsset(currentProduct.mainImagePublicId)
        : Promise.resolve(),
      payload.product.hover_image_public_id !== currentProduct.hoverImagePublicId
        ? destroyCloudinaryAsset(currentProduct.hoverImagePublicId)
        : Promise.resolve(),
      ...removedGalleryPublicIds.map((publicId) => destroyCloudinaryAsset(publicId)),
    ]);
    revalidateStorefrontCatalog();
    return jsonNoStore({ ok: true, productId: payload.product.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Product could not be updated.";
    return createErrorResponse("PRODUCT_UPDATE_FAILED", message, 500);
  }
}

export async function DELETE(request: Request) {
  try {
    const payload = (await request.json()) as DeleteRequestPayload;
    if (!payload?.id) {
      return createErrorResponse("INVALID_PRODUCT", "Product ID is required.", 400);
    }

    if (payload.hardDelete) {
      const currentProduct = await getProductByIdForAdmin(payload.id);
      await Promise.all([
        destroyCloudinaryAsset(currentProduct.mainImagePublicId),
        destroyCloudinaryAsset(currentProduct.hoverImagePublicId),
        ...currentProduct.galleryPublicIds.map((publicId) => destroyCloudinaryAsset(publicId)),
      ]);
      await deleteProduct(payload.id);
      revalidateStorefrontCatalog();
      return jsonNoStore({ ok: true, deleted: true });
    }

    await archiveProduct(payload.id);
    revalidateStorefrontCatalog();
    return jsonNoStore({ ok: true, archived: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Product could not be deleted.";
    return createErrorResponse("PRODUCT_DELETE_FAILED", message, 500);
  }
}
