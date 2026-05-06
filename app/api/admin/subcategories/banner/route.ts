import { NextResponse } from "next/server";
import { revalidateStorefrontCatalog } from "@/lib/cache/revalidate-storefront";
import { updateSubcategoryBanner } from "@/lib/data/catalog";

type RequestPayload = {
  subcategoryId: string;
  bannerImageUrl: string;
  bannerImagePublicId: string;
};

function createErrorResponse(code: string, message: string, status: number) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as RequestPayload;
    if (!payload.subcategoryId || !payload.bannerImageUrl || !payload.bannerImagePublicId) {
      return createErrorResponse("INVALID_BANNER_PAYLOAD", "Missing banner payload.", 400);
    }

    await updateSubcategoryBanner({
      subcategoryId: payload.subcategoryId,
      bannerImageUrl: payload.bannerImageUrl,
      bannerImagePublicId: payload.bannerImagePublicId,
    });
    revalidateStorefrontCatalog();

    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update subcategory banner.";
    return createErrorResponse("BANNER_SAVE_FAILED", message, 500);
  }
}
