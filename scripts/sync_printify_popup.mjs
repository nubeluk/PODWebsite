#!/usr/bin/env node
/**
 * Syncs all live products from https://checkout.skidwear.co.uk/ into live-products.json.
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
const STORE_URL = (process.env.PRINTIFY_STORE_URL || "https://checkout.skidwear.co.uk").replace(/\/+$/, "");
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
  const personMatch = raw.match(/^person[-_](\d+)/);
  if (personMatch) return personMatch[1] === "1" ? "On Model" : `On Model ${personMatch[1]}`;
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
  const canonicalUrl = decodeHtml(ogUrl).replace(/^https?:\/\/skid-wear\.printify\.me/i, STORE_URL);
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

  // Also regenerate sitemap.xml and llms.txt so Search Engines & AI crawlers stay 100% synced
  const SITE_BASE = (process.env.SITE_BASE_URL || "https://nubeluk.github.io/PODWebsite").replace(/\/+$/, "");
  const today = new Date().toISOString().slice(0, 10);

  const staticUrls = [
    { loc: `${SITE_BASE}/`, changefreq: "daily", priority: "1.0" },
    { loc: `${SITE_BASE}/tshirts.html`, changefreq: "daily", priority: "0.9" },
    { loc: `${SITE_BASE}/posters.html`, changefreq: "daily", priority: "0.9" },
    ...products.map((p) => ({
      loc: `${SITE_BASE}/product.html?slug=${encodeURIComponent(p.slug)}`,
      changefreq: "weekly",
      priority: "0.8"
    })),
    { loc: `${SITE_BASE}/privacy.html`, changefreq: "monthly", priority: "0.3" },
    { loc: `${SITE_BASE}/cookies.html`, changefreq: "monthly", priority: "0.3" }
  ];

  const sitemapXml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...staticUrls.map((u) => [
      `  <url>`,
      `    <loc>${u.loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${u.changefreq}</changefreq>`,
      `    <priority>${u.priority}</priority>`,
      `  </url>`
    ].join("\n")),
    `</urlset>`,
    ""
  ].join("\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

  const llmsLines = [
    `# SKIDWEAR | Independent Artistic Graphic T-Shirts & Gallery Posters`,
    ``,
    `> SKIDWEAR is an independent UK streetwear and print studio creating bold, artistic back-print graphic T-shirts, classical pop-art wit designs, retro technical blueprints, Japanese woodblock & anime prints, and archival A4, A3 & A1 matte wall posters, printed to order with tracked worldwide delivery.`,
    ``,
    `## Key Pages`,
    `- [Home](${SITE_BASE}/): Storefront overview, featured artistic T-shirts, gallery posters, and customer reviews.`,
    `- [All Graphic T-Shirts](${SITE_BASE}/tshirts.html): Heavyweight 100% cotton unisex graphic T-shirts (sizes S–3XL) featuring bold back prints and minimalist left-chest designs.`,
    `- [All Gallery Posters](${SITE_BASE}/posters.html): Museum-grade 200gsm matte archival wall art prints available in A4, A3, and large A1 sizes.`,
    `- [Online Shop Checkout](${STORE_URL}/): Direct checkout supporting Card, Apple Pay, and Google Pay with tracked worldwide shipping.`,
    `- [Privacy Policy](${SITE_BASE}/privacy.html): Data protection and GDPR details.`,
    `- [Cookie Policy](${SITE_BASE}/cookies.html): Cookie usage and preferences.`,
    ``,
    `## Currently Live Products (${products.length})`,
    ...(products.length > 0
      ? products.map((p) => `- [${p.title}](${SITE_BASE}/product.html?slug=${encodeURIComponent(p.slug)}) (${p.category}), ${p.description} ([Buy Direct](${p.printifyUrl || p.printifyPosterUrl || STORE_URL + "/"}))`)
      : [`- New drops syncing soon at ${STORE_URL}/`]),
    ``,
    `## Contact`,
    `- Email: support@nubel.co.uk`,
    `- Shop: ${STORE_URL}/`,
    ``
  ].join("\n");
  fs.writeFileSync(path.join(ROOT, "llms.txt"), llmsLines, "utf8");
  console.log("Updated sitemap.xml and llms.txt.");
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
