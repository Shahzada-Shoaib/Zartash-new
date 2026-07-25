import { NextResponse } from "next/server";
import { revalidateStorefrontCatalog } from "@/lib/cache/revalidate-storefront";
import { cloudinary } from "@/lib/cloudinary/server";
import { deleteEmptySubcategory } from "@/lib/data/catalog";

type DeletePayload = {
  subcategoryId?: string;
};

function errorResponse(code: string, message: string, status: number) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

export const dynamic = "force-dynamic";

export async function DELETE(request: Request) {
  try {
    const payload = (await request.json()) as DeletePayload;
    if (!payload.subcategoryId) {
      return errorResponse("INVALID_SUBCATEGORY", "Subcategory ID is required.", 400);
    }

    const bannerPublicId = await deleteEmptySubcategory(payload.subcategoryId);
    if (bannerPublicId) {
      try {
        await cloudinary.uploader.destroy(bannerPublicId, {
          resource_type: "image",
          invalidate: true,
        });
      } catch {
        // The database deletion succeeded; an old banner must not block it.
      }
    }

    revalidateStorefrontCatalog();
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Subcategory could not be deleted.";
    const status = message.includes("products before deleting") ? 409 : 500;
    return errorResponse("SUBCATEGORY_DELETE_FAILED", message, status);
  }
}
