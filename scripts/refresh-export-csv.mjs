import fs from "node:fs";
import path from "node:path";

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

const outDir = path.join("data", "export");
for (const name of ["collections", "subcategories", "products", "product_images"]) {
  const rows = JSON.parse(fs.readFileSync(path.join(outDir, `${name}.json`), "utf8"));
  fs.writeFileSync(path.join(outDir, `${name}.csv`), toCsv(rows));
}

console.log("refreshed export csv files");
