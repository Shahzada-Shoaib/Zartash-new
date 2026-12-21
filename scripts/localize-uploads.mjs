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

function walkFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(fullPath, files);
    else files.push(fullPath);
  }
  return files;
}

function toPosix(value) {
  return value.split(path.sep).join("/");
}

async function convertJxlFiles(uploadsRoot) {
  const jxlFiles = walkFiles(uploadsRoot).filter((file) => file.toLowerCase().endsWith(".jxl"));
  for (const jxlPath of jxlFiles) {
    const relative = toPosix(path.relative(uploadsRoot, jxlPath));
    const webpPath = jxlPath.replace(/\.jxl$/i, ".webp");
    if (fs.existsSync(webpPath)) continue;

    const url = `https://res.cloudinary.com/dwxmsnaog/image/upload/f_webp,q_auto/zartash/${relative}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to convert ${relative}: ${response.status}`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(webpPath, buffer);
    console.log(`converted ${relative} -> ${relative.replace(/\.jxl$/i, ".webp")}`);
  }
}

function cloudinaryToLocalUrl(url) {
  if (!url) return url;
  const marker = "/zartash/";
  const index = url.indexOf(marker);
  if (index === -1) return url;
  let relative = url.slice(index + marker.length).split("?")[0];
  if (relative.toLowerCase().endsWith(".jxl")) {
    relative = relative.replace(/\.jxl$/i, ".webp");
  }
  return `/uploads/${relative}`;
}

function publicIdFromUrl(url) {
  if (!url) return url;
  return url.replace(/^\/uploads\//, "");
}

function rewriteExportFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const original = fs.readFileSync(filePath, "utf8");
  const rewritten = original.replace(
    /https:\/\/res\.cloudinary\.com\/[^/"']+\/image\/upload\/(?:v\d+\/)?zartash\/([^"'\\\s]+)/g,
    (_match, relative) => {
      const localRelative = relative.toLowerCase().endsWith(".jxl")
        ? relative.replace(/\.jxl$/i, ".webp")
        : relative;
      return `/uploads/${localRelative}`;
    },
  );
  fs.writeFileSync(filePath, rewritten);
}

const env = loadEnv(".env.local");
const rootUploads = path.join("uploads");
const publicUploads = path.join("public", "uploads");
const uploadsRoot = fs.existsSync(publicUploads) ? publicUploads : rootUploads;

if (!fs.existsSync(uploadsRoot)) {
  throw new Error("uploads folder not found");
}

await convertJxlFiles(uploadsRoot);

if (uploadsRoot === rootUploads) {
  fs.mkdirSync("public", { recursive: true });
  fs.renameSync(rootUploads, publicUploads);
}

const client = new pg.Client({ connectionString: env.DATABASE_URL });
await client.connect();

const products = (await client.query("select id, main_image_url, hover_image_url from products")).rows;
for (const product of products) {
  const mainUrl = cloudinaryToLocalUrl(product.main_image_url);
  const hoverUrl = cloudinaryToLocalUrl(product.hover_image_url);
  await client.query(
    `update products
     set main_image_url = $1,
         hover_image_url = $2,
         main_image_public_id = $3,
         hover_image_public_id = $4
     where id = $5`,
    [mainUrl, hoverUrl, publicIdFromUrl(mainUrl), publicIdFromUrl(hoverUrl), product.id],
  );
}

const gallery = (await client.query("select id, image_url from product_images")).rows;
for (const image of gallery) {
  const imageUrl = cloudinaryToLocalUrl(image.image_url);
  await client.query(
    "update product_images set image_url = $1, public_id = $2 where id = $3",
    [imageUrl, publicIdFromUrl(imageUrl), image.id],
  );
}

const banners = (await client.query("select id, banner_image_url from subcategories where banner_image_url is not null")).rows;
for (const banner of banners) {
  const bannerUrl = cloudinaryToLocalUrl(banner.banner_image_url);
  await client.query(
    "update subcategories set banner_image_url = $1, banner_image_public_id = $2 where id = $3",
    [bannerUrl, publicIdFromUrl(bannerUrl), banner.id],
  );
}

const remaining = await client.query(`
  select
    (select count(*) from products where main_image_url like 'https://res.cloudinary.com/%' or hover_image_url like 'https://res.cloudinary.com/%') as products,
    (select count(*) from product_images where image_url like 'https://res.cloudinary.com/%') as gallery
`);
await client.end();

for (const file of [
  "data/export/catalog.json",
  "data/export/products.json",
  "data/export/product_images.json",
  "data/export/products.csv",
  "data/export/product_images.csv",
  "data/export/subcategories.json",
  "data/export/subcategories.csv",
]) {
  rewriteExportFile(file);
}

console.log(JSON.stringify({ remainingCloudinary: remaining.rows[0] }, null, 2));
