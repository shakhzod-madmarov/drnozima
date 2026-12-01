/**
 * Notify Yandex & Bing IndexNow endpoints about updated URLs after deployment.
 * Requires https://drnozima.uz/f4a8c2e19b074d6a83c51f0e92d4a7b8.txt to be live.
 */
import { SITE_ORIGIN, LANGS, ROUTES, localizePath } from "./site-config.mjs";

const INDEXNOW_KEY = "f4a8c2e19b074d6a83c51f0e92d4a7b8";
const HOST = new URL(SITE_ORIGIN).hostname;
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;

const withTrailingSlash = (p) => (p.endsWith("/") ? p : `${p}/`);
const urlList = ROUTES.filter((r) => r.sitemap !== false).flatMap((r) =>
  LANGS.map((l) => `${SITE_ORIGIN}${withTrailingSlash(localizePath(r.path, l))}`)
);

const body = JSON.stringify({
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
});

const endpoints = [
  "https://yandex.com/indexnow",
  "https://api.indexnow.org/indexnow",
];

for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
    });
    console.log(`[indexnow] ${endpoint} -> HTTP ${res.status} (${urlList.length} URLs)`);
  } catch (err) {
    console.warn(`[indexnow] ${endpoint} skipped: ${err.message}`);
  }
}
