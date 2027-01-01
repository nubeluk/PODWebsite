/**
 * Netlify Serverless Function: /.netlify/functions/live-products
 * Fetches live products directly from https://checkout.skidwear.co.uk/
 * with 2-minute CDN edge caching so newly published Printify products
 * appear on skidwear.co.uk automatically without waiting on GitHub Actions.
 */

const STORE_URL = (process.env.PRINTIFY_STORE_URL || "https://checkout.skidwear.co.uk").replace(/\/+$/, "");

function decodeHtml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\\u0026/g, "&")
    .trim();
}

function inferCategory(title = "") {
  const t = title.toLowerCase();
  if (/mech|robot|optimus|megatron|voltron|ed-?209|soundwave|starscream|hangar/.test(t)) return "Mechs & Robots";
  if (/batmobile|kitt|car|van|truck|drift|stuttgart|porsche|scooter|racer|4x4|concorde|mach|thunderhawk|switchblade/.test(t)) return "Vehicles";
  if (/vhs|betamax|cassette|walkman|boombox|turntable|vinyl|synth|reel|808|jazz|arcade|pager|floppy|retro|camera|headphone|audio/.test(t)) return "Retro Tech & Music";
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
    "back": "Back Print",
    "back-2": "Back Print",
    "person-1": "On Model",
    "person-1-back": "On Model",
    "person-2": "On Model 2",
    "person-2-back": "On Model 2",
    "person-3": "On Model 3",
    "context-1": "Lifestyle",
    "context-2": "Lifestyle 2",
    "front-collar-closeup": "Collar Detail",
    "size-chart": "Size Chart"
  };
  if (map[raw]) return map[raw];
  const personMatch = raw.match(/^person[-_](\d+)/);
  if (personMatch) return personMatch[1] === "1" ? "On Model" : `On Model ${personMatch[1]}`;
  return raw.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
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

  const priority = (cam) => {
    if (cam.includes("size-chart")) return 90;
    if (cam.includes("collar") || cam.includes("closeup")) return 50;
    if (cam === "back" || cam === "back-2" || cam === "front" || cam === "front-2") return 5;
    if (cam.startsWith("person")) return 15;
    return 30;
  };

  return Array.from(byKey.values())
    .sort((a, b) => priority(a.cam) - priority(b.cam))
    .map(({ url, label }) => ({ url, label }));
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "SkidWear-Live-Sync/1.0 (+https://skidwear.co.uk)" }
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
    let foundOnPage = 0;
    for (const m of html.matchAll(/\/product\/(\d+)/g)) {
      if (!ids.has(m[1])) {
        ids.add(m[1]);
        foundOnPage++;
      }
    }
    if (foundOnPage === 0) break;
  }
  return Array.from(ids);
}

async function fetchProduct(id) {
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
  const urlSlug = (canonicalUrl.split("/").pop() || `product_${id}`).toLowerCase().replace(/[^a-z0-9_-]+/g, "_");
  const format = detectFormat(title, canonicalUrl);
  const printifyImages = extractPrintifyImages(html);

  return {
    id,
    slug: urlSlug || `printify_${id}`,
    fallbackSlug: null,
    title,
    category: inferCategory(title),
    dwg: `SW-${id.slice(-4)}`,
    series: format === "poster" ? "Archival Gallery Poster" : "SkidWear Graphic Edition",
    accentHex: "#D94B1E",
    accentName: "Signature Ink",
    placement: "back",
    format,
    description: description || "Printed to order on heavyweight cotton and archival matte paper.",
    printifyUrl: format === "tee" ? canonicalUrl : "",
    printifyPosterUrl: format === "poster" ? canonicalUrl : "",
    printifyImages
  };
}

export default async function handler() {
  try {
    const ids = await discoverProductIds();
    const settled = await Promise.allSettled(ids.map((id) => fetchProduct(id)));
    const products = settled
      .filter((r) => r.status === "fulfilled")
      .map((r) => r.value);

    const payload = {
      storeUrl: `${STORE_URL}/`,
      syncedAt: new Date().toISOString(),
      count: products.length,
      products
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60, s-maxage=120, stale-while-revalidate=300"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 502,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }
}
