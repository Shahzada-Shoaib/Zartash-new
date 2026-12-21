import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function loadEnv(filePath) {
  return Object.fromEntries(
    fs
      .readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
      }),
  );
}

function cloudinaryToRelative(url) {
  if (!url) return null;
  const marker = "/zartash/";
  const index = url.indexOf(marker);
  if (index === -1) return null;
  return url.slice(index + marker.length).split("?")[0];
}

const env = loadEnv(".env.local");
const uploadsRoot = fs.existsSync(path.join("public", "uploads"))
  ? path.join("public", "uploads")
  : "uploads";

const client = new pg.Client({ connectionString: env.DATABASE_URL });
await client.connect();

const products = (await client.query("select id, slug, main_image_url, hover_image_url from products")).rows;
const gallery = (await client.query("select id, image_url from product_images")).rows;
await client.end();

const missing = [];
const found = [];

function check(kind, id, url) {
  const relative = cloudinaryToRelative(url);
  if (!relative) {
    missing.push({ kind, id, url, reason: "unmapped-url" });
    return;
  }
  const filePath = path.join(uploadsRoot, relative);
  if (fs.existsSync(filePath)) {
    found.push({ kind, id, relative });
  } else {
    missing.push({ kind, id, url, relative, reason: "missing-file" });
  }
}

for (const product of products) {
  check("main", product.slug, product.main_image_url);
  check("hover", product.slug, product.hover_image_url);
}
for (const image of gallery) {
  check("gallery", image.id, image.image_url);
}

console.log(JSON.stringify({
  uploadsRoot,
  found: found.length,
  missing: missing.length,
  missingItems: missing,
}, null, 2));
