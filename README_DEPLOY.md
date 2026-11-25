# Spec Sheet Tees — Printify Showcase Storefront

This folder (`blueprint_storefront/`) contains **100% of the production files** needed to publish your static retro technical blueprint T-shirt website. There are no build tools, no servers to maintain, and zero monthly hosting fees.

---

## Folder Structure

```text
blueprint_storefront/
├── index.html          # Homepage (Wide Hero, Featured Tees, Featured Posters, Trustpilot Reviews)
├── tshirts.html        # All 28 T-Shirts (Category filters, search, Raw Blueprint / Model A–D views)
├── posters.html        # All 28 Posters in A4, A3 & A1 (Framed Gallery / Raw Blueprint views)
├── privacy.html        # Privacy Policy page
├── cookies.html        # Cookie Policy & interactive Cookie Preferences page
├── styles.css          # Drafting-table / technical archive styling
├── catalog.js          # <-- EDIT THIS FILE to add your checkout links, Trustpilot URL, & featured items
├── app.js              # Multi-page rendering, filters, lightbox modal, & cookie banner
├── README_DEPLOY.md    # This guide
└── assets/
    ├── diagrams/       # Optimized web JPEGs of all raw CAD blueprints
    ├── mockups/        # Optimized web JPEGs of all 4-model T-shirt views
    └── hero.mp4        # (Optional) Drop a looping MP4 here to auto-play video behind the homepage hero
```

---

## Step 1: Connect Your Printify Pop-Up Store

1. Open **`catalog.js`** in Notepad or VS Code.
2. At the top of the file, replace `https://YOUR-STORE-NAME.printify.me` with your real **Printify Pop-Up Store** URL:
   ```js
   window.STORE_CONFIG = {
     brandName: "SPEC SHEET TEES",
     printifyStoreUrl: "https://your-real-store.printify.me",
     currencyNote: "Sizes S–3XL • Fulfilled worldwide by Printify"
   };
   ```
3. As you publish individual T-shirts or Posters (A4 / A3 / A1) in Printify, paste each product's direct link into its `printifyUrl` (tee) or `printifyPosterUrl` (poster) field:
   ```js
   printifyUrl: "https://your-real-store.printify.me/product/12345678",
   printifyPosterUrl: "https://your-real-store.printify.me/product/87654321"
   ```
   *(If you ever list A4, A3, and A1 as separate Printify products instead of variants on one listing, you can also add `posterUrls: { A4: "...", A3: "...", A1: "..." }` on any item. Any blank field automatically falls back to your main Printify Pop-Up Store URL!)*

---

## Step 2: Preview Locally

Double-click **`index.html`** to open the storefront right in Chrome, Edge, or Safari.
- Test the **Category Filter Pills**, **Search Bar**, **Model Switcher**, and **Raw Blueprint** toggle.
- Click any design to open the **5-angle gallery & click-to-zoom lightbox**.

---

## Step 3: Publish Online for Free (2 Minutes)

Because this is a pure static site, you can host it for **£0/month** with automatic HTTPS and a custom domain:

- **Option A — Netlify Drop (Fastest):**
  1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
  2. Drag and drop the entire **`blueprint_storefront`** folder onto the page.
  3. Your site is live immediately. Optionally connect your own domain (e.g. `specsheettees.com`) in Site Settings.

- **Option B — Cloudflare Pages (Unlimited Bandwidth):**
  1. Create a free Cloudflare account → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**.
  2. Upload the **`blueprint_storefront`** folder and deploy.
