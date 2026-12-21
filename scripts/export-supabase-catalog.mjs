import fs from "node:fs";
import path from "node:path";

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

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  return `${[cols.join(","), ...rows.map((row) => cols.map((col) => csvEscape(row[col])).join(","))].join("\n")}\n`;
}

async function fetchAll(baseUrl, key, table) {
  const rows = [];
  let from = 0;
  const page = 1000;

  while (true) {
    const response = await fetch(`${baseUrl}/rest/v1/${table}?select=*&order=created_at.asc`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Range: `${from}-${from + page - 1}`,
      },
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`${table} ${response.status} ${text}`);
    }
    const batch = JSON.parse(text);
    rows.push(...batch);
    if (batch.length < page) return rows;
    from += page;
  }
}

const env = loadEnv(".env.local");
const baseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const outDir = path.join("data", "export");

if (!baseUrl || !key) {
  throw new Error("Missing Supabase credentials in .env.local");
}

fs.mkdirSync(outDir, { recursive: true });

const collections = await fetchAll(baseUrl, key, "collections");
const subcategories = await fetchAll(baseUrl, key, "subcategories");
const products = await fetchAll(baseUrl, key, "products");
const productImages = await fetchAll(baseUrl, key, "product_images");
const healthCheck = await fetchAll(baseUrl, key, "health_check");

const nested = collections.map((collection) => ({
  ...collection,
  subcategories: subcategories
    .filter((subcategory) => subcategory.collection_id === collection.id)
    .map((subcategory) => ({
      ...subcategory,
      products: products
        .filter((product) => product.subcategory_id === subcategory.id)
        .map((product) => ({
          ...product,
          gallery: productImages
            .filter((image) => image.product_id === product.id)
            .sort((a, b) => a.sort_order - b.sort_order),
        })),
    })),
}));

const catalog = {
  exported_at: new Date().toISOString(),
  source: "supabase",
  counts: {
    collections: collections.length,
    subcategories: subcategories.length,
    products: products.length,
    product_images: productImages.length,
    health_check: healthCheck.length,
  },
  collections,
  subcategories,
  products,
  product_images: productImages,
  health_check: healthCheck,
  nested,
};

fs.writeFileSync(path.join(outDir, "catalog.json"), JSON.stringify(catalog, null, 2));
fs.writeFileSync(path.join(outDir, "collections.json"), JSON.stringify(collections, null, 2));
fs.writeFileSync(path.join(outDir, "subcategories.json"), JSON.stringify(subcategories, null, 2));
fs.writeFileSync(path.join(outDir, "products.json"), JSON.stringify(products, null, 2));
fs.writeFileSync(path.join(outDir, "product_images.json"), JSON.stringify(productImages, null, 2));
fs.writeFileSync(path.join(outDir, "collections.csv"), toCsv(collections));
fs.writeFileSync(path.join(outDir, "subcategories.csv"), toCsv(subcategories));
fs.writeFileSync(path.join(outDir, "products.csv"), toCsv(products));
fs.writeFileSync(path.join(outDir, "product_images.csv"), toCsv(productImages));

console.log(JSON.stringify(catalog.counts));
