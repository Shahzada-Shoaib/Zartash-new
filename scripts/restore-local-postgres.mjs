import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return {};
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

function quoteIdent(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

async function insertRows(client, table, rows) {
  if (!rows.length) return;
  const columns = Object.keys(rows[0]);
  const columnSql = columns.map(quoteIdent).join(", ");

  for (const row of rows) {
    const values = columns.map((column) => row[column]);
    const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
    await client.query(
      `insert into ${quoteIdent(table)} (${columnSql}) values (${placeholders})
       on conflict do nothing`,
      values,
    );
  }
}

const env = { ...loadEnv(".env.local"), ...process.env };
const databaseUrl = env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Missing DATABASE_URL");
}

const catalogPath = path.join("data", "export", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const schemaSql = fs.readFileSync(path.join("postgres", "schema.sql"), "utf8");

const adminUrl = new URL(databaseUrl);
const dbName = adminUrl.pathname.replace(/^\//, "");
adminUrl.pathname = "/postgres";

const admin = new pg.Client({ connectionString: adminUrl.toString() });
await admin.connect();
const existing = await admin.query("select 1 from pg_database where datname = $1", [dbName]);
if (existing.rowCount === 0) {
  await admin.query(`create database ${quoteIdent(dbName)}`);
  console.log(`created database ${dbName}`);
} else {
  console.log(`database ${dbName} already exists`);
}
await admin.end();

const client = new pg.Client({ connectionString: databaseUrl });
await client.connect();
await client.query(schemaSql);
await client.query("truncate table product_images, products, subcategories, collections, health_check restart identity cascade");

await insertRows(client, "collections", catalog.collections);
await insertRows(client, "subcategories", catalog.subcategories);
await insertRows(client, "products", catalog.products);
await insertRows(client, "product_images", catalog.product_images);
await insertRows(client, "health_check", catalog.health_check);

const counts = await client.query(`
  select
    (select count(*) from collections) as collections,
    (select count(*) from subcategories) as subcategories,
    (select count(*) from products) as products,
    (select count(*) from product_images) as product_images,
    (select count(*) from health_check) as health_check
`);
console.log(JSON.stringify(counts.rows[0]));
await client.end();
