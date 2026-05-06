import { NextResponse } from "next/server";
import { getProductModalDetails } from "@/lib/data/catalog";

type Params = {
  collectionSlug: string;
  subcategorySlug: string;
  productSlug: string;
};

export const dynamic = "force-static";
export const revalidate = 300;

function createErrorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: { message } },
    {
      status,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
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
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load product details.";
    return createErrorResponse(message, 500);
  }
}
