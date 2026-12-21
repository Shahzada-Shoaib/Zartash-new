import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const uploadsRoot = path.join(process.cwd(), "public", "uploads");

export function toPublicUploadUrl(relativePath: string) {
  return `/uploads/${relativePath.replace(/^\/+/, "").replace(/\\/g, "/")}`;
}

export function resolveUploadPublicId(publicId: string | null | undefined) {
  if (!publicId) return null;
  return publicId
    .replace(/^\/uploads\//, "")
    .replace(/^zartash\//, "")
    .replace(/\\/g, "/");
}

export async function saveLocalUpload(relativePath: string, buffer: Buffer) {
  const normalized = resolveUploadPublicId(relativePath);
  if (!normalized) {
    throw new Error("Upload path is required.");
  }

  const filePath = path.join(uploadsRoot, normalized);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);
  return {
    public_id: normalized,
    secure_url: toPublicUploadUrl(normalized),
  };
}

export async function deleteLocalUpload(publicId: string | null | undefined) {
  const normalized = resolveUploadPublicId(publicId);
  if (!normalized) return;

  const candidates = path.extname(normalized)
    ? [normalized]
    : [`${normalized}.webp`, `${normalized}.jpg`, `${normalized}.jpeg`, `${normalized}.png`, `${normalized}.avif`, `${normalized}.jxl`];

  await Promise.all(
    candidates.map(async (candidate) => {
      try {
        await unlink(path.join(uploadsRoot, candidate));
      } catch {
        // Ignore missing files so product edits are not blocked.
      }
    }),
  );
}
