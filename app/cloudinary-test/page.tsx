"use client";

import { FormEvent, useMemo, useState } from "react";
import { uploadProductImage } from "@/lib/cloudinary/upload";

type UploadResult = {
  variant: "main" | "hover";
  secure_url: string;
  public_id: string;
};

export default function CloudinaryTestPage() {
  const [collectionSlug, setCollectionSlug] = useState("signature");
  const [subcategorySlug, setSubcategorySlug] = useState("bridal");
  const [slug, setSlug] = useState("console-test-product");
  const [mainFile, setMainFile] = useState<File | null>(null);
  const [hoverFile, setHoverFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [results, setResults] = useState<UploadResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const canUpload = useMemo(() => {
    return Boolean(slug.trim() && (mainFile || hoverFile) && !isUploading);
  }, [slug, mainFile, hoverFile, isUploading]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setResults([]);

    if (!slug.trim()) {
      setError("Slug is required.");
      return;
    }

    if (!mainFile && !hoverFile) {
      setError("Select at least one image.");
      return;
    }

    try {
      setIsUploading(true);
      const nextResults: UploadResult[] = [];

      if (mainFile) {
        const main = await uploadProductImage(mainFile, {
          slug,
          collectionSlug,
          subcategorySlug,
          variant: "main",
        });
        nextResults.push({ variant: "main", ...main });
      }

      if (hoverFile) {
        const hover = await uploadProductImage(hoverFile, {
          slug,
          collectionSlug,
          subcategorySlug,
          variant: "hover",
        });
        nextResults.push({ variant: "hover", ...hover });
      }

      setResults(nextResults);
    } catch (uploadError) {
      const message =
        uploadError instanceof Error ? uploadError.message : "Upload request failed.";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-50 p-6 text-zinc-900 sm:p-10">
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Cloudinary Upload Test</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Use this page to test secure uploads from your app route.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Collection Slug</span>
            <input
              type="text"
              value={collectionSlug}
              onChange={(event) => setCollectionSlug(event.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none ring-zinc-800 focus:ring-2"
              placeholder="signature"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Subcategory Slug</span>
            <input
              type="text"
              value={subcategorySlug}
              onChange={(event) => setSubcategorySlug(event.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none ring-zinc-800 focus:ring-2"
              placeholder="bridal"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Product Slug</span>
            <input
              type="text"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none ring-zinc-800 focus:ring-2"
              placeholder="emerald-bridal"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Main Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setMainFile(event.target.files?.[0] ?? null)}
              className="block w-full text-sm"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Hover Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setHoverFile(event.target.files?.[0] ?? null)}
              className="block w-full text-sm"
            />
          </label>

          <button
            type="submit"
            disabled={!canUpload}
            className="inline-flex items-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {isUploading ? "Uploading..." : "Upload"}
          </button>
        </form>

        {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

        {results.length > 0 ? (
          <div className="mt-6 space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">Results</h2>
            {results.map((item) => (
              <div key={item.variant} className="rounded-md border border-zinc-200 bg-zinc-50 p-3">
                <p className="text-xs font-semibold uppercase text-zinc-700">{item.variant} image</p>
                <p className="mt-1 break-all text-xs text-zinc-800">
                  <strong>public_id:</strong> {item.public_id}
                </p>
                <a
                  href={item.secure_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block break-all text-xs text-blue-700 underline"
                >
                  {item.secure_url}
                </a>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </main>
  );
}
