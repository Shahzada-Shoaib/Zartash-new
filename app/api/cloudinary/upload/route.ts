import { NextResponse } from "next/server";
import { saveLocalUpload } from "@/lib/uploads/local";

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

function getFileExtension(file: File) {
  const fromName = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (fromName && /^[a-z0-9]+$/.test(fromName)) return fromName === "jpeg" ? "jpg" : fromName;
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/avif") return "avif";
  return "jpg";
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
    const extension = getFileExtension(file);
    const arrayBuffer = await file.arrayBuffer();
    const uploadBuffer = Buffer.from(arrayBuffer);
    const basePath = `${safeCollectionSlug}/${safeSubcategorySlug}/${safeSlug}`;

    const relativePath =
      variant === "gallery"
        ? `${basePath}/gallery/${safeSlug}-gallery-${Date.now()}.${extension}`
        : variant === "banner"
          ? `${safeCollectionSlug}/${safeSubcategorySlug}/banner/${safeSubcategorySlug}-banner.${extension}`
          : `${basePath}/${variant}/${safeSlug}-${variant}.${extension}`;

    const uploaded = await saveLocalUpload(relativePath, uploadBuffer);

    return NextResponse.json(uploaded, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image upload failed. Please retry in a moment.";
    return createErrorResponse("UPLOAD_FAILED", message, 500);
  }
}
