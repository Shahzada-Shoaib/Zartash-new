import { NextResponse } from "next/server";
import { getProductModalDetails } from "@/lib/data/catalog";

type Params = {
  collectionSlug: string;
  subcategorySlug: string;
  productSlug: string;
};

export const dynamic = "force-dynamic";

function createErrorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: { message } },
    {
      status,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<Params> },
) {
  try {
    const { collectionSlug, subcategorySlug, productSlug } = await params;
    const product = await getProductModalDetails(
      collectionSlug,
      subcategorySlug,
      productSlug,
    );
    if (!product) {
      return createErrorResponse("Product not found.", 404);
    }
    return NextResponse.json(
      { ok: true, product },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load product details.";
    return createErrorResponse(message, 500);
  }
}
