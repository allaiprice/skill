#!/usr/bin/env node
/**
 * Zero-dependency validator for bigejia.v1 open merchant feeds.
 * Usage:
 *   node scripts/validate-bigejia.mjs ./schemas/bigejia.v1.example.json
 *   node scripts/validate-bigejia.mjs https://shop.example.com/bigejia.json
 */
import fs from "node:fs";

const target = process.argv[2];
if (!target) {
  console.error("Usage: node scripts/validate-bigejia.mjs <file-path-or-https-url>");
  process.exit(1);
}

let raw;
if (/^https?:\/\//i.test(target)) {
  const res = await fetch(target, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${target}`);
  raw = await res.text();
} else {
  raw = fs.readFileSync(target, "utf8");
}

const data = JSON.parse(raw);
const errors = [];

if (String(data.format || "").toLowerCase() !== "bigejia.v1") {
  errors.push(`format must equal "bigejia.v1" (got ${JSON.stringify(data.format)})`);
}
if (!data.shopName || typeof data.shopName !== "string") {
  errors.push("shopName is required and must be a non-empty string");
}
if (!Array.isArray(data.items) || data.items.length === 0) {
  errors.push("items must be a non-empty array");
} else {
  data.items.forEach((it, idx) => {
    if (!it || typeof it !== "object") {
      errors.push(`items[${idx}] must be an object`);
      return;
    }
    if (!it.title && !it.name) errors.push(`items[${idx}].title is required`);
    if (!(Number(it.price) > 0)) errors.push(`items[${idx}].price must be > 0`);
    if (it.url && !/^https?:\/\//i.test(String(it.url))) errors.push(`items[${idx}].url must be http(s)`);
  });
}

if (errors.length > 0) {
  console.error(`FAIL (${errors.length} error(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`PASS: ${target} (${data.shopName} · ${data.items.length} valid bigejia.v1 item(s))`);
