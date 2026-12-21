import fs from "node:fs";

function rewritePublicIds(value) {
  if (Array.isArray(value)) return value.map(rewritePublicIds);
  if (value && typeof value === "object") {
    const next = {};
    for (const [key, entry] of Object.entries(value)) {
      if (
        (key === "public_id" || key === "main_image_public_id" || key === "hover_image_public_id" || key === "banner_image_public_id") &&
        typeof entry === "string"
      ) {
        const relative = entry.replace(/^zartash\//, "");
        const urlKey =
          key === "public_id"
            ? "image_url"
            : key === "banner_image_public_id"
              ? "banner_image_url"
              : key.replace("_public_id", "_url");
        const url = typeof value[urlKey] === "string" ? value[urlKey] : null;
        next[key] = url?.startsWith("/uploads/") ? url.replace(/^\/uploads\//, "") : relative;
      } else {
        next[key] = rewritePublicIds(entry);
      }
    }
    return next;
  }
  return value;
}

for (const file of [
  "data/export/catalog.json",
  "data/export/products.json",
  "data/export/product_images.json",
  "data/export/subcategories.json",
]) {
  if (!fs.existsSync(file)) continue;
  const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  fs.writeFileSync(file, JSON.stringify(rewritePublicIds(parsed), null, 2));
}

console.log("rewrote export public_ids");
