import { NextResponse } from "next/server";
import { cloudinary } from "@/lib/cloudinary/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type UploadErrorCode =
  | "FILE_REQUIRED"
  | "INVALID_VARIANT"
  | "UPLOAD_FAILED";

function createErrorResponse(code: UploadErrorCode, message: string, status: number) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

function getSafeSlug(rawValue: string) {
  return rawValue
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const slug = String(formData.get("slug") ?? "");
    const collectionSlug = String(formData.get("collectionSlug") ?? "");
    const subcategorySlug = String(formData.get("subcategorySlug") ?? "");
    const variant = String(formData.get("variant") ?? "main");

    if (!(file instanceof File)) {
      return createErrorResponse("FILE_REQUIRED", "Image file is required.", 400);
    }

    if (variant !== "main" && variant !== "hover" && variant !== "gallery" && variant !== "banner") {
      return createErrorResponse(
        "INVALID_VARIANT",
        "Variant must be main, hover, gallery, or banner.",
        400,
      );
    }

    const safeSlug = getSafeSlug(slug) || `product-${Date.now()}`;
    const safeCollectionSlug = getSafeSlug(collectionSlug) || "uncategorized";
    const safeSubcategorySlug = getSafeSlug(subcategorySlug) || "general";
    const arrayBuffer = await file.arrayBuffer();
    const uploadBuffer = Buffer.from(arrayBuffer);
    const basePath = `zartash/${safeCollectionSlug}/${safeSubcategorySlug}/${safeSlug}`;
    const bannerPath = `zartash/${safeCollectionSlug}/${safeSubcategorySlug}/banner`;

    const folder =
      variant === "gallery"
        ? `${basePath}/gallery`
        : variant === "banner"
          ? bannerPath
          : `${basePath}/${variant}`;
    const publicId =
      variant === "gallery"
        ? `${safeSlug}-gallery-${Date.now()}`
        : variant === "banner"
          ? `${safeSubcategorySlug}-banner`
          : `${safeSlug}-${variant}`;

    const uploaded = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const upload = cloudinary.uploader.upload_stream(
          {
            folder,
            public_id: publicId,
            resource_type: "auto",
            overwrite: variant !== "gallery",
          },
          (error, result) => {
            if (error || !result) {
              reject(error ?? new Error("Cloudinary upload failed. Please retry in a moment."));
              return;
            }
            resolve({
              secure_url: result.secure_url,
              public_id: result.public_id,
            });
          },
        );
        upload.end(uploadBuffer);
      },
    );

    return NextResponse.json(uploaded, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Cloud upload failed. Please retry in a moment.";
    return createErrorResponse("UPLOAD_FAILED", message, 500);
  }
}
