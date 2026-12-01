import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "..", "dist");

const SKIP_SEO_HEAD = new Set([
  "404.html",
  "googleb979fac4e1511b48.html",
  "yandex_e0a702c2c82584d0.html",
  "business-card.html",
  "qr-stand.html",
]);

let schemaCount = 0;
let htmlCount = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.endsWith(".html")) continue;
    htmlCount++;

    const html = fs.readFileSync(full, "utf8");
    const rel = path.relative(distDir, full);

    const ldRegex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
    let match;
    while ((match = ldRegex.exec(html)) !== null) {
      try {
        JSON.parse(match[1]);
        schemaCount++;
      } catch (err) {
        console.error(`[validate-jsonld] Invalid JSON-LD in ${rel}: ${err.message}`);
        process.exit(1);
      }
    }

    if (SKIP_SEO_HEAD.has(entry)) continue;

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const metaTitleMatch = html.match(/<meta\s+name="title"\s+content="([^"]*)"/i);
    const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);

    if (!titleMatch?.[1]?.trim()) {
      console.error(`[validate-seo] Missing <title> in ${rel}`);
      process.exit(1);
    }
    if (metaTitleMatch && metaTitleMatch[1] !== titleMatch[1]) {
      console.error(`[validate-seo] Mismatched <meta name="title"> vs <title> in ${rel}`);
      process.exit(1);
    }
    if (kwMatch && kwMatch[1].length > 900) {
      console.error(`[validate-seo] Oversized keywords (${kwMatch[1].length} chars) in ${rel}`);
      process.exit(1);
    }
  }
}

walk(distDir);
console.log(
  `[validate-seo] OK: verified ${schemaCount} JSON-LD blocks & SEO head integrity across ${htmlCount} HTML files.`
);
