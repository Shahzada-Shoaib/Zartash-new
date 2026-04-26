export type UploadVariant = "main" | "hover" | "gallery" | "banner";

type UploadImageResult = {
  secure_url: string;
  public_id: string;
};
type UploadErrorPayload =
  | { error?: string }
  | {
      error?: {
        code?: string;
        message?: string;
      };
    };

type UploadContext = {
  slug: string;
  collectionSlug: string;
  subcategorySlug: string;
  variant: UploadVariant;
};

export async function uploadProductImage(file: File, context: UploadContext) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("slug", context.slug);
  formData.append("collectionSlug", context.collectionSlug);
  formData.append("subcategorySlug", context.subcategorySlug);
  formData.append("variant", context.variant);

  const response = await fetch("/api/cloudinary/upload", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json()) as UploadImageResult | UploadErrorPayload;

  if (!response.ok) {
    if (
      "error" in payload &&
      payload.error &&
      typeof payload.error === "object" &&
      typeof payload.error.message === "string"
    ) {
      throw new Error(payload.error.message);
    }

    if ("error" in payload && typeof payload.error === "string") {
      throw new Error(payload.error);
    }

    throw new Error("Upload failed.");
  }

  return payload as UploadImageResult;
}
