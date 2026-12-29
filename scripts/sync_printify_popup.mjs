#!/usr/bin/env node
/**
 * Syncs all live products from https://skid-wear.printify.me/ into live-products.json.
 * - Pulls product title, description, canonical URL, and ALL Printify mockup image URLs.
 * - Links each live product to any matching local SkidWear catalog item (for category,
 *   accent color, and automatic local fallback images if Printify images fail to load).
 * - Zero external npm dependencies (uses built-in Node 20+ fetch).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STORE_URL = (process.env.PRINTIFY_STORE_URL || "https://skid-wear.printify.me").replace(/\/+$/, "");
const CATALOG_PATH = path.join(ROOT, "catalog.js");
const OUT_PATH = path.join(ROOT, "live-products.json");

function decodeHtml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x27;/g, "'")
    .replace(/\\u0026/g, "&")
    .trim();
}

function tokenize(str = "") {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !["the", "and", "for", "with", "tee", "shirt", "tshirt", "poster", "print", "art", "skid", "wear", "skidwear"].includes(w));
}

function loadLocalCatalog() {
  if (!fs.existsSync(CATALOG_PATH)) return [];
  const src = fs.readFileSync(CATALOG_PATH, "utf8");
  // Extract BLUEPRINT_CATALOG safely via Function sandbox
  const fakeWin = {};
  try {
    const fn = new Function("window", src);
    fn(fakeWin);
    return Array.isArray(fakeWin.BLUEPRINT_CATALOG) ? fakeWin.BLUEPRINT_CATALOG : [];
  } catch (err) {
    console.warn("Could not parse local catalog.js:", err.message);
    return [];
  }
}

function matchLocalItem(title, urlSlug, localCatalog) {
  const targetTokens = new Set([...tokenize(title), ...tokenize(urlSlug)]);
  if (targetTokens.size === 0) return null;

  let best = null;
  let bestScore = 0;

  for (const item of localCatalog) {
    const itemTokens = new Set([
      ...tokenize(item.title),
      ...tokenize(item.slug.replace(/^(new_|orig_|slang_)/, "")),
      ...tokenize(item.series || "")
    ]);
    let hits = 0;
    for (const t of targetTokens) {
      if (itemTokens.has(t)) hits++;
    }
    const score = hits / Math.max(2, Math.min(targetTokens.size, itemTokens.size));
    if (hits >= 2 && score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore >= 0.45 ? best : null;
}

function inferCategory(title = "") {
  const t = title.toLowerCase();
  if (/mech|robot|optimus|megatron|voltron|ed-?209|soundwave|starscream|hangar/.test(t)) return "Mechs & Robots";
  if (/batmobile|kitt|car|van|truck|drift|stuttgart|porsche|scooter|racer|4x4|concorde|mach|thunderhawk|switchblade/.test(t)) return "Vehicles";
  if (/vhs|betamax|cassette|walkman|boombox|turntable|vinyl|synth|reel|808|jazz|arcade|pager|floppy|retro|camera/.test(t)) return "Retro Tech & Music";
  if (/ninja|turtle|leonardo|donatello|michelangelo|raphael|chainsaw|axe|knife|freddy|jason/.test(t)) return "Film & Cult Classics";
  if (/tokyo|ramen|vending|shibuya|koi|kanagawa|maneki|daruma|kyoto|matcha|izakaya|gyoza|anime|train/.test(t)) return "Japanese & Anime";
  if (/dog|cat|alsatian|poodle|siamese|bulldog|retriever|dachshund|corgi|collie|maine coon|shorthair/.test(t)) return "Dogs & Cats";
  if (/voyager|apollo|space|eclipse|seti|heliocentric|geometric|bauhaus|orbit|zurich|modular/.test(t)) return "Design & Space";
  if (/skate|cricket|basketball|football|rugby|alpine|camp|surf|monstera|compass|moka|sardine|croissant/.test(t)) return "Sports, Outdoor & Cafe";
  return "Art, Wit & Slang";
}

function detectFormat(title = "", url = "") {
  const s = `${title} ${url}`.toLowerCase();
  if (/\b(poster|wall art|framed|canvas|a4|a3|a1)\b/.test(s)) return "poster";
  return "tee";
}

function formatCameraLabel(url) {
  const m = url.match(/camera_label=([^&]+)/i);
  if (!m) return "Product View";
  const raw = decodeURIComponent(m[1]).toLowerCase();
  const map = {
    "front": "Front",
    "front-2": "Front View",
    "back": "Back",
    "back-2": "Back Print",
    "person-1": "On Model",
    "person-2": "On Model 2",
    "person-3": "On Model 3",
    "context-1": "Lifestyle",
    "context-2": "Lifestyle 2",
    "front-collar-closeup": "Collar Detail",
    "size-chart": "Size Chart"
  };
  if (map[raw]) return map[raw];
  return raw
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractPrintifyImages(html) {
  const rawMatches = html.match(/https:\/\/images-api\.printify\.com\/mockup\/[^\s"'<>\\]+/g) || [];
  const byKey = new Map();

  for (const raw of rawMatches) {
    const cleaned = decodeHtml(raw).replace(/[&?]s=\d+/g, "");
    const keyMatch = cleaned.match(/^(https:\/\/images-api\.printify\.com\/mockup\/[^?]+)(?:\?(.*))?$/);
    if (!keyMatch) continue;
    const base = keyMatch[1];
    const query = keyMatch[2] || "";
    const camMatch = query.match(/camera_label=([^&]+)/);
    const revMatch = query.match(/revision=(\d+)/);
    const key = `${base}|${camMatch ? camMatch[1] : ""}`;
    const rev = revMatch ? Number(revMatch[1]) : 0;

    const existing = byKey.get(key);
    if (!existing || rev >= existing.rev) {
      byKey.set(key, {
        url: cleaned,
        label: formatCameraLabel(cleaned),
        cam: camMatch ? camMatch[1].toLowerCase() : "",
        rev
      });
    }
  }

  // Sort: primary product shots first, collar/detail next, size-chart last
  const priority = (cam) => {
    if (cam.includes("size-chart")) return 90;
    if (cam.includes("collar") || cam.includes("closeup")) return 50;
    if (cam.startsWith("back") || cam.startsWith("front") || cam.startsWith("person")) return 10;
    return 30;
  };

  return Array.from(byKey.values())
    .sort((a, b) => priority(a.cam) - priority(b.cam))
    .map(({ url, label }) => ({ url, label }));
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "SkidWear-Catalog-Sync/1.0 (+https://github.com/nubeluk/PODWebsite)"
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.text();
}

async function discoverProductIds() {
  const ids = new Set();
  for (let page = 1; page <= 10; page++) {
    const pageUrl = page === 1 ? `${STORE_URL}/` : `${STORE_URL}/?page=${page}`;
    let html;
    try {
      html = await fetchText(pageUrl);
    } catch (err) {
      if (page === 1) throw err;
      break;
    }
    const matches = html.matchAll(/\/product\/(\d+)/g);
    let foundOnPage = 0;
    for (const m of matches) {
      if (!ids.has(m[1])) {
        ids.add(m[1]);
        foundOnPage++;
      }
    }
    if (foundOnPage === 0) break;
  }
  return Array.from(ids);
}

async function fetchProductDetails(id, localCatalog) {
  const url = `${STORE_URL}/product/${id}`;
  const html = await fetchText(url);

  const ogTitle = html.match(/property="og:title"\s+content="([^"]+)"/i)?.[1]
    || html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s*\|\s*Skid-?Wear.*$/i, "")
    || `SkidWear Product #${id}`;
  const ogDesc = html.match(/property="og:description"\s+content="([^"]+)"/i)?.[1] || "";
  const ogUrl = html.match(/property="og:url"\s+content="([^"]+)"/i)?.[1] || url;

  const title = decodeHtml(ogTitle);
  const description = decodeHtml(ogDesc);
  const canonicalUrl = decodeHtml(ogUrl);
  const urlSlug = canonicalUrl.split("/").pop() || "";
  const format = detectFormat(title, canonicalUrl);
  const printifyImages = extractPrintifyImages(html);

  const matched = matchLocalItem(title, urlSlug, localCatalog);

  return {
    id,
    slug: matched ? matched.slug : `printify_${id}`,
    fallbackSlug: matched ? matched.slug : null,
    title,
    category: matched ? matched.category : inferCategory(title),
    dwg: matched ? matched.dwg : `SW-${id.slice(-4)}`,
    series: matched ? matched.series : (format === "poster" ? "Archival Gallery Poster" : "SkidWear Print Edition"),
    accentHex: matched ? matched.accentHex : "#D94B1E",
    accentName: matched ? matched.accentName : "Signature Ink",
    placement: matched?.placement || "back",
    format,
    description: description || (matched ? matched.description : "Printed to order on heavyweight cotton and archival matte paper."),
    printifyUrl: format === "tee" ? canonicalUrl : "",
    printifyPosterUrl: format === "poster" ? canonicalUrl : "",
    printifyImages
  };
}

async function main() {
  const localCatalog = loadLocalCatalog();
  console.log(`Scanning ${STORE_URL}/ ...`);
  const ids = await discoverProductIds();
  console.log(`Found ${ids.length} live product(s): ${ids.join(", ") || "(none)"}`);

  const products = [];
  for (const id of ids) {
    try {
      const prod = await fetchProductDetails(id, localCatalog);
      products.push(prod);
      console.log(`  [${prod.format}] ${prod.title} -> ${prod.printifyImages.length} Printify image(s), fallback=${prod.fallbackSlug || "none"}`);
    } catch (err) {
      console.error(`  Failed to sync product ${id}:`, err.message);
    }
  }

  const payload = {
    storeUrl: `${STORE_URL}/`,
    syncedAt: new Date().toISOString(),
    count: products.length,
    products
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`Wrote ${OUT_PATH} (${products.length} live products).`);
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
