(function () {
  "use strict";

  const config = window.STORE_CONFIG || {
    brandName: "SKIDWEAR",
    printifyStoreUrl: "https://YOUR-STORE-NAME.printify.me",
    printifyPosterStoreUrl: "",
    trustpilotUrl: "https://www.trustpilot.com/",
    contactEmail: "support@nubel.co.uk",
    featuredTeeSlugs: ["optimus_prime", "batmobile_1989", "vhs_tape", "chainsaw"],
    featuredPosterSlugs: ["voltron", "kitt_knight_rider", "ghettoblaster", "leonardo"]
  };
  let catalog = Array.isArray(window.BLUEPRINT_CATALOG) ? window.BLUEPRINT_CATALOG : [];
  const pageType = document.body.dataset.page || "home"; // "home" | "tshirts" | "posters" | "legal"

  const MODEL_VIEWS = [
    { key: "black_male", label: "Model A", suffix: "_black_male_back_etsy_mockup.jpg" },
    { key: "black_female", label: "Model B", suffix: "_black_female_back_etsy_mockup.jpg" },
    { key: "male", label: "Model C", suffix: "_back_etsy_mockup.jpg" },
    { key: "female", label: "Model D", suffix: "_female_back_etsy_mockup.jpg" },
    { key: "diagram", label: "Blueprint", suffix: null }
  ];

  const POSTER_SIZES = {
    A4: { label: "A4", dims: "21 × 29.7 cm (8.3 × 11.7 in)" },
    A3: { label: "A3", dims: "29.7 × 42 cm (11.7 × 16.5 in)" },
    A1: { label: "A1", dims: "59.4 × 84.1 cm (23.4 × 33.1 in)" }
  };

  const COOKIE_KEY = "sst_cookie_consent";

  // Catalog Page State
  let activeCategory = "All";
  let searchQuery = "";
  let defaultTeeView = "diagram"; // Raw Blueprint default for T-Shirts
  let defaultPosterView = "poster"; // Framed Gallery default for Posters
  let cardOverrides = Object.create(null); // key -> viewKey

  // Modal State
  let activeModalItem = null;
  let modalFormat = "tee";
  let modalPosterSize = "A3";
  let modalViewKey = "diagram";

  // Shared DOM
  const brandNameEl = document.getElementById("brandName");
  const footerBrandEl = document.getElementById("footerBrand");
  const footerYearEl = document.getElementById("footerYear");
  const headerShopBtn = document.getElementById("headerShopBtn");
  const footerShopBtn = document.getElementById("footerShopBtn");
  const trustpilotLink = document.getElementById("trustpilotLink");
  const legalEmailLink = document.getElementById("legalEmailLink");

  // Cookie Banner DOM
  const cookieBanner = document.getElementById("cookieBanner");
  const cookieAcceptBtn = document.getElementById("cookieAcceptBtn");
  const cookieEssentialBtn = document.getElementById("cookieEssentialBtn");
  const openCookiePrefsBtn = document.getElementById("openCookiePrefsBtn");
  const cookieStatusLabel = document.getElementById("cookieStatusLabel");
  const resetCookieChoiceBtn = document.getElementById("resetCookieChoiceBtn");

  // Modal DOM
  const productModal = document.getElementById("productModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalStage = document.getElementById("modalStage");
  const modalMainImg = document.getElementById("modalMainImg");
  const modalThumbs = document.getElementById("modalThumbs");
  const modalDwg = document.getElementById("modalDwg");
  const modalCat = document.getElementById("modalCat");
  const modalTitle = document.getElementById("modalTitle");
  const modalSeries = document.getElementById("modalSeries");
  const modalDesc = document.getElementById("modalDesc");
  const modalSwatch = document.getElementById("modalSwatch");
  const modalColorName = document.getElementById("modalColorName");
  const modalFormatTee = document.getElementById("modalFormatTee");
  const modalFormatPoster = document.getElementById("modalFormatPoster");
  const posterSizeBlock = document.getElementById("posterSizeBlock");
  const posterSizeGrid = document.getElementById("posterSizeGrid");
  const specRow2Label = document.getElementById("specRow2Label");
  const specRow2Val = document.getElementById("specRow2Val");
  const specRow3Label = document.getElementById("specRow3Label");
  const specRow3Val = document.getElementById("specRow3Val");
  const modalOrderBtn = document.getElementById("modalOrderBtn");
  const modalCheckoutNote = document.getElementById("modalCheckoutNote");

  const FRONT_CHEST_VIEWS = [
    { key: "front_chest", label: "Front Chest", suffix: "_front_chest_mockup.jpg" },
    { key: "diagram", label: "Artwork", suffix: null }
  ];

  function isFrontChestItem(item) {
    return Boolean(item && item.placement === "front_chest");
  }

  function hasLiveTee(item) {
    return Boolean(item && item.printifyUrl && item.printifyUrl.trim());
  }

  function hasLivePoster(item) {
    if (!item || item.noPoster) return false;
    if (item.printifyPosterUrl && item.printifyPosterUrl.trim()) return true;
    if (item.posterUrls) {
      return Object.keys(item.posterUrls).some(function (k) {
        return item.posterUrls[k] && item.posterUrls[k].trim();
      });
    }
    return false;
  }

  function isTeeAvailable(item) {
    return config.onlyShowLiveProducts ? hasLiveTee(item) : true;
  }

  function isPosterAvailable(item) {
    if (!item || item.noPoster) return false;
    return config.onlyShowLiveProducts ? hasLivePoster(item) : true;
  }

  function hasPrintifyImages(item) {
    return Boolean(item && Array.isArray(item.printifyImages) && item.printifyImages.length > 0);
  }

  function getLocalFallbackSrc(item, viewKey) {
    const slug = (item && (item.fallbackSlug || item.slug)) || "";
    if (!slug || slug.indexOf("printify_") === 0) return "";
    if (viewKey === "diagram" || viewKey === "poster") {
      return "assets/diagrams/" + slug + ".jpg";
    }
    if (viewKey === "front_chest" || isFrontChestItem(item)) {
      return "assets/mockups/" + slug + "_front_chest_mockup.jpg";
    }
    const found = MODEL_VIEWS.find(function (v) { return v.key === viewKey; }) || MODEL_VIEWS[0];
    return "assets/mockups/" + slug + found.suffix;
  }

  function getImageSrc(slugOrItem, viewKey) {
    const item = typeof slugOrItem === "object" ? slugOrItem : null;
    if (item && hasPrintifyImages(item)) {
      if (typeof viewKey === "string" && viewKey.indexOf("printify:") === 0) {
        const idx = parseInt(viewKey.slice(9), 10) || 0;
        const entry = item.printifyImages[idx] || item.printifyImages[0];
        if (entry && entry.url) return entry.url;
      }
      return item.printifyImages[0].url;
    }
    if (item) {
      return getLocalFallbackSrc(item, viewKey);
    }
    const slug = slugOrItem;
    if (viewKey === "diagram" || viewKey === "poster") {
      return "assets/diagrams/" + slug + ".jpg";
    }
    const found = MODEL_VIEWS.find(function (v) { return v.key === viewKey; }) || MODEL_VIEWS[0];
    return "assets/mockups/" + slug + found.suffix;
  }

  function attachFallback(imgEl, item, preferredLocalView) {
    imgEl.addEventListener("error", function () {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = "1";
      const fb = getLocalFallbackSrc(item, preferredLocalView || "black_male");
      if (fb && imgEl.src.indexOf(fb) === -1) {
        imgEl.src = fb;
      }
    });
  }

  function getOrderUrl(item, format, posterSize) {
    if (format === "poster") {
      if (item && item.posterUrls && posterSize && item.posterUrls[posterSize] && item.posterUrls[posterSize].trim()) {
        return item.posterUrls[posterSize].trim();
      }
      if (item && item.printifyPosterUrl && item.printifyPosterUrl.trim()) {
        return item.printifyPosterUrl.trim();
      }
      if (config.printifyPosterStoreUrl && config.printifyPosterStoreUrl.trim()) {
        return config.printifyPosterStoreUrl.trim();
      }
      return config.printifyStoreUrl || "#";
    }
    if (item && item.printifyUrl && item.printifyUrl.trim()) {
      return item.printifyUrl.trim();
    }
    return config.printifyStoreUrl || "#";
  }

  function isPlaceholderStoreUrl(url) {
    return !url || url.indexOf("YOUR-STORE-NAME") !== -1 || url === "#";
  }

  function buildProductCard(item, format, onRerender, preferredDefaultView) {
    const isPosterMode = format === "poster";
    const usePrintify = hasPrintifyImages(item);
    const overrideKey = format + ":" + item.slug;
    const baseView = usePrintify
      ? "printify:0"
      : (preferredDefaultView || (isPosterMode ? defaultPosterView : defaultTeeView));
    const currentView = cardOverrides[overrideKey] || baseView;

    const isDiagram = !usePrintify && currentView === "diagram";
    const isPosterView = !usePrintify && currentView === "poster";
    const orderUrl = getOrderUrl(item, format, "A3");

    const productUrl = "product.html?slug=" + encodeURIComponent(item.slug) + "&format=" + encodeURIComponent(format);

    const card = document.createElement("article");
    card.className = "card";

    const media = document.createElement("div");
    media.className = "card-media" + (isPosterView ? " is-poster" : (isDiagram ? " is-diagram" : ""));
    media.addEventListener("click", function () {
      window.location.href = productUrl;
    });

    const img = document.createElement("img");
    img.src = getImageSrc(item, currentView);
    attachFallback(img, item, isPosterMode ? "diagram" : "black_male");
    img.alt = item.title + (isPosterMode ? " Poster" : " T-Shirt");
    img.loading = "lazy";
    media.appendChild(img);

    const dwgBadge = document.createElement("span");
    dwgBadge.className = "card-dwg";
    dwgBadge.textContent = item.dwg;
    media.appendChild(dwgBadge);

    if (isPosterView) {
      const sizeBadge = document.createElement("span");
      sizeBadge.className = "card-poster-sizes";
      sizeBadge.textContent = "A4 • A3 • A1";
      media.appendChild(sizeBadge);
    }

    if (usePrintify && item.printifyImages.length > 1) {
      const curIdx = currentView.indexOf("printify:") === 0 ? (parseInt(currentView.slice(9), 10) || 0) : 0;
      const nextIdx = (curIdx + 1) % item.printifyImages.length;
      const flipBtn = document.createElement("button");
      flipBtn.type = "button";
      flipBtn.className = "card-flip-btn";
      flipBtn.textContent = item.printifyImages[nextIdx].label || "Next View";
      flipBtn.title = "Switch product view";
      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        cardOverrides[overrideKey] = "printify:" + nextIdx;
        if (typeof onRerender === "function") onRerender();
      });
      media.appendChild(flipBtn);
    } else if (!usePrintify) {
      const flipBtn = document.createElement("button");
      flipBtn.type = "button";
      flipBtn.className = "card-flip-btn";
      if (isPosterMode) {
        flipBtn.textContent = isPosterView ? "Raw Art" : "Framed";
        flipBtn.title = isPosterView ? "View unframed artwork" : "View framed poster";
      } else if (isFrontChestItem(item)) {
        flipBtn.textContent = isDiagram ? "Front Tee" : "Artwork";
        flipBtn.title = isDiagram ? "Switch to left front chest T-shirt view" : "Inspect raw artwork";
      } else {
        flipBtn.textContent = isDiagram ? "On-Model" : "Blueprint";
        flipBtn.title = isDiagram ? "Switch to T-shirt model view" : "Inspect raw CAD blueprint";
      }
      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (isPosterMode) {
          cardOverrides[overrideKey] = isPosterView ? "diagram" : "poster";
        } else if (isFrontChestItem(item)) {
          cardOverrides[overrideKey] = isDiagram ? "front_chest" : "diagram";
        } else {
          const modelFallback = (baseView !== "diagram" && baseView !== "poster") ? baseView : "black_male";
          const nextView = isDiagram ? modelFallback : "diagram";
          cardOverrides[overrideKey] = nextView;
        }
        if (typeof onRerender === "function") onRerender();
      });
      media.appendChild(flipBtn);
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const topRow = document.createElement("div");
    topRow.className = "card-top-row";

    const catLabel = document.createElement("span");
    catLabel.className = "card-cat";
    catLabel.textContent = item.category;

    const swatch = document.createElement("span");
    swatch.className = "card-swatch";
    swatch.style.backgroundColor = item.accentHex || "#121316";
    swatch.title = "Spot Accent: " + (item.accentName || "");

    topRow.appendChild(catLabel);
    topRow.appendChild(swatch);

    const title = document.createElement("h3");
    title.className = "card-title";
    const titleLink = document.createElement("a");
    titleLink.href = productUrl;
    titleLink.textContent = item.title;
    titleLink.style.color = "inherit";
    titleLink.style.textDecoration = "none";
    title.appendChild(titleLink);

    const sub = document.createElement("p");
    sub.className = "card-sub";
    sub.textContent = isPosterMode
      ? "Matte Archival Poster • A4, A3 & A1"
      : item.series;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const orderLink = document.createElement("a");
    orderLink.className = "btn-card-order";
    orderLink.href = orderUrl;
    orderLink.textContent = isPosterMode ? "Order Poster →" : "Order Tee →";

    const inspectLink = document.createElement("a");
    inspectLink.className = "btn-card-inspect";
    inspectLink.href = productUrl;
    inspectLink.textContent = isPosterMode ? "Sizes & Details" : "View Details";

    actions.appendChild(orderLink);
    actions.appendChild(inspectLink);

    body.appendChild(topRow);
    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(actions);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  // =========================================================================
  // HOMEPAGE RENDERING
  // =========================================================================
  function initHomePage() {
    const heroVideo = document.getElementById("heroVideo");
    if (heroVideo) {
      const posterVideos = [
        "assets/hero_1.mp4",
        "assets/hero_2.mp4"
      ];
      const tshirtVideo = "assets/hero_3.mp4";
      let nextKind = "poster";
      try {
        const lastKind = window.sessionStorage.getItem("skidwear_hero_kind");
        if (lastKind === "poster") {
          nextKind = "tee";
        } else if (lastKind === "tee") {
          nextKind = "poster";
        } else {
          nextKind = Math.random() < 0.5 ? "poster" : "tee";
        }
        window.sessionStorage.setItem("skidwear_hero_kind", nextKind);
      } catch (e) {
        nextKind = Math.random() < 0.5 ? "poster" : "tee";
      }
      const chosenVideo = nextKind === "tee"
        ? tshirtVideo
        : posterVideos[Math.floor(Math.random() * posterVideos.length)];
      heroVideo.muted = true;
      heroVideo.defaultMuted = true;
      heroVideo.volume = 0;
      const revealVideo = function () { heroVideo.classList.add("is-ready"); };
      heroVideo.addEventListener("loadeddata", revealVideo, { once: true });
      heroVideo.addEventListener("playing", revealVideo, { once: true });
      heroVideo.src = chosenVideo;
      heroVideo.load();
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }

    const liveTees = catalog.filter(isTeeAvailable);
    const livePosters = catalog.filter(isPosterAvailable);
    const liveUniqueCount = catalog.filter(function (c) {
      return isTeeAvailable(c) || isPosterAvailable(c);
    }).length;

    const heroDesignCount = document.getElementById("heroDesignCount");
    if (heroDesignCount) heroDesignCount.textContent = String(liveUniqueCount);

    const featuredTeesGrid = document.getElementById("featuredTeesGrid");
    const featuredPostersGrid = document.getElementById("featuredPostersGrid");

    // Deterministic daily shuffle (rotates automatically at midnight UTC every day)
    function hashSeed(str) {
      let h = 2166136261 >>> 0;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }

    function mulberry32(seed) {
      let a = seed >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function pickDailyRandom(pool, salt, maxCount) {
      if (!Array.isArray(pool) || pool.length === 0) return [];
      const dayKey = new Date().toISOString().slice(0, 10) + ":" + salt;
      const rng = mulberry32(hashSeed(dayKey));
      const copy = pool.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy.slice(0, maxCount || 4);
    }

    // Assign a randomized, varied mix of the 4 on-model views for Featured T-Shirts
    const modelPool = ["black_male", "black_female", "male", "female"];
    for (let i = modelPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = modelPool[i];
      modelPool[i] = modelPool[j];
      modelPool[j] = tmp;
    }

    function renderHomeSections() {
      if (featuredTeesGrid) {
        const tees = pickDailyRandom(liveTees, "featured-tees", 4);
        const teeSection = featuredTeesGrid.closest("section");
        if (tees.length === 0) {
          if (teeSection) teeSection.classList.add("hidden");
        } else {
          if (teeSection) teeSection.classList.remove("hidden");
          const frag = document.createDocumentFragment();
          tees.forEach(function (item, idx) {
            const randomModelView = modelPool[idx % modelPool.length];
            frag.appendChild(buildProductCard(item, "tee", renderHomeSections, randomModelView));
          });
          featuredTeesGrid.innerHTML = "";
          featuredTeesGrid.appendChild(frag);
        }
      }
      if (featuredPostersGrid) {
        const posters = pickDailyRandom(livePosters, "featured-posters", 4);
        const posterSection = featuredPostersGrid.closest("section");
        if (posters.length === 0) {
          if (posterSection) posterSection.classList.add("hidden");
        } else {
          if (posterSection) posterSection.classList.remove("hidden");
          const frag = document.createDocumentFragment();
          posters.forEach(function (item) {
            frag.appendChild(buildProductCard(item, "poster", renderHomeSections));
          });
          featuredPostersGrid.innerHTML = "";
          featuredPostersGrid.appendChild(frag);
        }
      }
    }

    renderHomeSections();
  }

  // =========================================================================
  // FULL CATALOG PAGES (ALL T-SHIRTS / ALL POSTERS)
  // =========================================================================
  function initCatalogPage(format) {
    const searchInput = document.getElementById("searchInput");
    const categoryPills = document.getElementById("categoryPills");
    const resultCount = document.getElementById("resultCount");
    const modelSelect = document.getElementById("modelSelect");
    const posterViewSelect = document.getElementById("posterViewSelect");
    const productGrid = document.getElementById("productGrid");
    const emptyState = document.getElementById("emptyState");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");

    const pageCatalog = format === "poster"
      ? catalog.filter(isPosterAvailable)
      : catalog.filter(isTeeAvailable);

    function getCategories() {
      const counts = Object.create(null);
      pageCatalog.forEach(function (item) {
        counts[item.category] = (counts[item.category] || 0) + 1;
      });
      const list = [{ name: "All", count: pageCatalog.length }];
      Object.keys(counts).forEach(function (cat) {
        list.push({ name: cat, count: counts[cat] });
      });
      return list;
    }

    function renderCategoryPills() {
      if (!categoryPills) return;
      categoryPills.innerHTML = "";
      getCategories().forEach(function (cat) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-pill" + (activeCategory === cat.name ? " active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", activeCategory === cat.name ? "true" : "false");
        btn.textContent = cat.name + " (" + cat.count + ")";
        btn.addEventListener("click", function () {
          activeCategory = cat.name;
          renderCategoryPills();
          renderGrid();
        });
        categoryPills.appendChild(btn);
      });
    }

    function getFilteredItems() {
      const q = searchQuery.trim().toLowerCase();
      return pageCatalog.filter(function (item) {
        const catMatch = activeCategory === "All" || item.category === activeCategory;
        if (!catMatch) return false;
        if (!q) return true;
        const haystack = (
          item.title + " " +
          item.category + " " +
          item.dwg + " " +
          item.series + " " +
          item.description
        ).toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    }

    function renderGrid() {
      const items = getFilteredItems();
      const noun = format === "poster" ? "posters" : "T-shirts";
      if (resultCount) {
        resultCount.textContent = "Showing " + items.length + " of " + pageCatalog.length + " " + noun;
      }

      if (items.length === 0) {
        productGrid.innerHTML = "";
        if (emptyState) emptyState.classList.remove("hidden");
        return;
      }

      if (emptyState) emptyState.classList.add("hidden");
      const frag = document.createDocumentFragment();
      items.forEach(function (item) {
        frag.appendChild(buildProductCard(item, format, renderGrid));
      });
      productGrid.innerHTML = "";
      productGrid.appendChild(frag);
    }

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value || "";
        renderGrid();
      });
    }

    if (modelSelect) {
      modelSelect.value = defaultTeeView;
      modelSelect.addEventListener("change", function (e) {
        defaultTeeView = e.target.value;
        cardOverrides = Object.create(null);
        renderGrid();
      });
    }

    if (posterViewSelect) {
      posterViewSelect.value = defaultPosterView;
      posterViewSelect.addEventListener("change", function (e) {
        defaultPosterView = e.target.value;
        cardOverrides = Object.create(null);
        renderGrid();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        activeCategory = "All";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderCategoryPills();
        renderGrid();
      });
    }

    renderCategoryPills();
    renderGrid();
  }

  // =========================================================================
  // MODAL LOGIC
  // =========================================================================
  function openModal(item, initialFormat, initialView) {
    if (!productModal) return;
    activeModalItem = item;
    modalFormat = (initialFormat === "poster" && isPosterAvailable(item)) ? "poster" : "tee";
    modalViewKey = initialView || (modalFormat === "poster" ? "diagram" : defaultTeeView);

    modalDwg.textContent = item.dwg;
    modalCat.textContent = item.category;
    modalTitle.textContent = item.title;
    modalSeries.textContent = item.series;
    modalDesc.textContent = item.description;
    modalSwatch.style.backgroundColor = item.accentHex || "#121316";
    modalColorName.textContent = item.accentName || "Spot Color";

    modalThumbs.innerHTML = "";
    const thumbList = hasPrintifyImages(item)
      ? item.printifyImages.map(function (im, idx) {
          return { key: "printify:" + idx, label: im.label || ("View " + (idx + 1)) };
        })
      : (isFrontChestItem(item) ? FRONT_CHEST_VIEWS : MODEL_VIEWS);
    modalThumbs.style.gridTemplateColumns = "repeat(" + Math.min(5, thumbList.length) + ", 1fr)";
    thumbList.forEach(function (v) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.dataset.viewKey = v.key;

      const tImg = document.createElement("img");
      tImg.src = getImageSrc(item, v.key);
      attachFallback(tImg, item, "black_male");
      tImg.alt = item.title + ": " + v.label;

      const tSpan = document.createElement("span");
      tSpan.textContent = v.label;

      btn.appendChild(tImg);
      btn.appendChild(tSpan);

      btn.addEventListener("click", function () {
        modalViewKey = v.key;
        setModalImage(item, v.key, modalFormat === "poster" && v.key === "diagram");
      });

      modalThumbs.appendChild(btn);
    });

    syncModalFormatUI();
    productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function syncModalFormatUI() {
    if (!activeModalItem || !productModal) return;
    const teeOk = isTeeAvailable(activeModalItem);
    const posterOk = isPosterAvailable(activeModalItem);
    if (!posterOk && teeOk) modalFormat = "tee";
    if (!teeOk && posterOk) modalFormat = "poster";
    const isPoster = modalFormat === "poster";

    modalFormatTee.classList.toggle("hidden", !teeOk);
    modalFormatPoster.classList.toggle("hidden", !posterOk);
    modalFormatTee.classList.toggle("active", !isPoster);
    modalFormatPoster.classList.toggle("active", isPoster);
    posterSizeBlock.classList.toggle("hidden", !isPoster);

    const pills = posterSizeGrid.querySelectorAll(".size-pill");
    pills.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.size === modalPosterSize);
    });

    if (isPoster) {
      const sz = POSTER_SIZES[modalPosterSize] || POSTER_SIZES.A3;
      specRow2Label.textContent = "Selected Poster Size";
      specRow2Val.textContent = sz.label + ": " + sz.dims;
      specRow3Label.textContent = "Paper & Finish";
      specRow3Val.textContent = "200 gsm Museum-Grade Matte Paper";
      modalOrderBtn.textContent = "Order " + sz.label + " Poster →";
      setModalImage(activeModalItem, "diagram", true);
    } else {
      specRow2Label.textContent = "Print Placement";
      specRow2Val.textContent = isFrontChestItem(activeModalItem)
        ? "Left Front Chest Print"
        : "Full Back Print (3:4 Portrait)";
      specRow3Label.textContent = "Garment & Sizes";
      specRow3Val.textContent = "100% Cotton • Unisex S – 3XL";
      modalOrderBtn.textContent = "Order This Tee →";
      let teeView = hasPrintifyImages(activeModalItem)
        ? (modalViewKey && modalViewKey.indexOf("printify:") === 0 ? modalViewKey : "printify:0")
        : (modalViewKey === "poster" ? defaultTeeView : modalViewKey);
      if (!hasPrintifyImages(activeModalItem) && isFrontChestItem(activeModalItem) && teeView !== "diagram") {
        teeView = "front_chest";
      }
      setModalImage(activeModalItem, teeView, false);
    }

    const orderUrl = getOrderUrl(activeModalItem, modalFormat, modalPosterSize);
    modalOrderBtn.href = orderUrl;

    if (isPlaceholderStoreUrl(orderUrl)) {
      modalCheckoutNote.textContent =
        "Store checkout link not configured yet. Add your store URL in catalog.js.";
    } else {
      modalCheckoutNote.textContent =
        "Secure encrypted checkout via Card, Apple Pay & Google Pay.";
    }
  }

  function setModalImage(item, viewKey, framedPoster) {
    modalStage.classList.remove("zoomed");
    modalStage.classList.toggle("is-poster", Boolean(framedPoster) && !hasPrintifyImages(item));
    modalMainImg.style.transformOrigin = "center center";
    delete modalMainImg.dataset.fallbackApplied;
    modalMainImg.onerror = function () {
      if (modalMainImg.dataset.fallbackApplied) return;
      modalMainImg.dataset.fallbackApplied = "1";
      const fb = getLocalFallbackSrc(item, framedPoster ? "diagram" : "black_male");
      if (fb) modalMainImg.src = fb;
    };
    modalMainImg.src = getImageSrc(item, viewKey);
    modalMainImg.alt = item.title + " (" + (framedPoster ? "Poster " + modalPosterSize : viewKey) + ")";

    const thumbs = modalThumbs.querySelectorAll(".thumb-btn");
    thumbs.forEach(function (el) {
      el.classList.toggle("active", el.dataset.viewKey === viewKey);
    });
  }

  function closeModal() {
    if (!productModal) return;
    productModal.classList.add("hidden");
    document.body.style.overflow = "";
    modalStage.classList.remove("zoomed");
    activeModalItem = null;
  }

  function updateZoomOrigin(e) {
    const rect = modalStage.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    modalMainImg.style.transformOrigin = xPct.toFixed(1) + "% " + yPct.toFixed(1) + "%";
  }

  function initModalEvents() {
    if (!productModal) return;

    modalFormatTee.addEventListener("click", function () {
      if (!isTeeAvailable(activeModalItem)) return;
      modalFormat = "tee";
      syncModalFormatUI();
    });

    modalFormatPoster.addEventListener("click", function () {
      if (!isPosterAvailable(activeModalItem)) return;
      modalFormat = "poster";
      syncModalFormatUI();
    });

    posterSizeGrid.addEventListener("click", function (e) {
      const btn = e.target.closest(".size-pill");
      if (!btn) return;
      modalPosterSize = btn.dataset.size || "A3";
      syncModalFormatUI();
    });

    modalCloseBtn.addEventListener("click", closeModal);
    productModal.addEventListener("click", function (e) {
      if (e.target === productModal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && activeModalItem) closeModal();
    });

    modalStage.addEventListener("click", function (e) {
      const willZoom = !modalStage.classList.contains("zoomed");
      modalStage.classList.toggle("zoomed", willZoom);
      if (willZoom) {
        updateZoomOrigin(e);
      } else {
        modalMainImg.style.transformOrigin = "center center";
      }
    });

    modalStage.addEventListener("mousemove", function (e) {
      if (modalStage.classList.contains("zoomed")) {
        updateZoomOrigin(e);
      }
    });
  }

  // =========================================================================
  // COOKIE CONSENT BANNER
  // =========================================================================
  function getCookieChoice() {
    try {
      return window.localStorage.getItem(COOKIE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setCookieChoice(val) {
    try {
      window.localStorage.setItem(COOKIE_KEY, val);
    } catch (e) {
      // Ignore storage restrictions
    }
    if (cookieBanner) cookieBanner.classList.add("hidden");
    updateCookieStatusUI();
  }

  function updateCookieStatusUI() {
    if (!cookieStatusLabel) return;
    const choice = getCookieChoice();
    if (choice === "all") {
      cookieStatusLabel.textContent = "All Cookies Accepted";
    } else if (choice === "essential") {
      cookieStatusLabel.textContent = "Essential Cookies Only";
    } else {
      cookieStatusLabel.textContent = "Not yet selected";
    }
  }

  function initCookies() {
    updateCookieStatusUI();
    if (cookieBanner && !getCookieChoice()) {
      cookieBanner.classList.remove("hidden");
    }
    if (cookieAcceptBtn) {
      cookieAcceptBtn.addEventListener("click", function () { setCookieChoice("all"); });
    }
    if (cookieEssentialBtn) {
      cookieEssentialBtn.addEventListener("click", function () { setCookieChoice("essential"); });
    }
    if (openCookiePrefsBtn && cookieBanner) {
      openCookiePrefsBtn.addEventListener("click", function () {
        cookieBanner.classList.remove("hidden");
      });
    }
    if (resetCookieChoiceBtn && cookieBanner) {
      resetCookieChoiceBtn.addEventListener("click", function () {
        cookieBanner.classList.remove("hidden");
      });
    }
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  // =========================================================================
  // DEDICATED PRODUCT DETAIL PAGE (product.html)
  // =========================================================================
  function injectProductJsonLd(item, format, primaryImgUrl, canonicalUrl) {
    const existing = document.getElementById("productJsonLd");
    if (existing) existing.remove();
    const orderUrl = getOrderUrl(item, format, "A3");
    const ld = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": item.title,
      "description": item.description || "Original artistic graphic apparel and gallery print by SKIDWEAR.",
      "sku": item.dwg || item.slug,
      "brand": { "@type": "Brand", "name": "SKIDWEAR" },
      "category": item.category,
      "image": primaryImgUrl ? [primaryImgUrl] : [],
      "url": canonicalUrl,
      "offers": {
        "@type": "Offer",
        "url": orderUrl,
        "availability": "https://schema.org/InStock",
        "seller": { "@type": "Organization", "name": "SKIDWEAR" }
      }
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "productJsonLd";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const slugParam = params.get("slug") || "";
    const idParam = params.get("id") || "";
    const formatParam = params.get("format") || "tee";

    const item = catalog.find(function (c) {
      return (slugParam && c.slug === slugParam) || (idParam && String(c.id) === idParam);
    }) || (catalog.length === 1 ? catalog[0] : null);

    const wrap = document.getElementById("productDetailWrap");
    const notFound = document.getElementById("productNotFound");
    if (!item) {
      if (wrap) wrap.classList.add("hidden");
      if (notFound) notFound.classList.remove("hidden");
      document.title = "Product Not Found | SKIDWEAR";
      return;
    }

    const pdStage = document.getElementById("pdStage");
    const pdMainImg = document.getElementById("pdMainImg");
    const pdPrevBtn = document.getElementById("pdPrevBtn");
    const pdNextBtn = document.getElementById("pdNextBtn");
    const pdThumbs = document.getElementById("pdThumbs");
    const pdDwg = document.getElementById("pdDwg");
    const pdCat = document.getElementById("pdCat");
    const pdTitle = document.getElementById("pdTitle");
    const pdSeries = document.getElementById("pdSeries");
    const pdDesc = document.getElementById("pdDesc");
    const pdSwatch = document.getElementById("pdSwatch");
    const pdColorName = document.getElementById("pdColorName");
    const pdFormatBlock = document.getElementById("pdFormatBlock");
    const pdFormatTee = document.getElementById("pdFormatTee");
    const pdFormatPoster = document.getElementById("pdFormatPoster");
    const pdPosterSizeBlock = document.getElementById("pdPosterSizeBlock");
    const pdPosterSizeGrid = document.getElementById("pdPosterSizeGrid");
    const pdSpec2Label = document.getElementById("pdSpec2Label");
    const pdSpec2Val = document.getElementById("pdSpec2Val");
    const pdSpec3Label = document.getElementById("pdSpec3Label");
    const pdSpec3Val = document.getElementById("pdSpec3Val");
    const pdOrderBtn = document.getElementById("pdOrderBtn");
    const pdCheckoutNote = document.getElementById("pdCheckoutNote");
    const pdBackLink = document.getElementById("pdBackLink");
    const pdCrumbTitle = document.getElementById("pdCrumbTitle");

    const teeOk = isTeeAvailable(item);
    const posterOk = isPosterAvailable(item);
    let currentFormat = (formatParam === "poster" && posterOk) ? "poster" : (teeOk ? "tee" : "poster");
    let currentPosterSize = "A3";
    let currentViewKey = hasPrintifyImages(item) ? "printify:0" : (isFrontChestItem(item) ? "front_chest" : "black_male");

    // Update page title & SEO metadata dynamically
    const pageUrl = window.location.origin + window.location.pathname + "?slug=" + encodeURIComponent(item.slug);
    document.title = item.title + " | SKIDWEAR | Artistic Graphic Tees & Posters";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && item.description) metaDesc.setAttribute("content", item.description);
    const canon = document.getElementById("canonicalLink");
    if (canon) canon.setAttribute("href", pageUrl);
    const ogT = document.getElementById("ogTitle");
    if (ogT) ogT.setAttribute("content", item.title + " | SKIDWEAR");
    const ogD = document.getElementById("ogDesc");
    if (ogD && item.description) ogD.setAttribute("content", item.description);
    const primaryImg = getImageSrc(item, currentViewKey);
    const ogI = document.getElementById("ogImage");
    if (ogI && primaryImg) ogI.setAttribute("content", primaryImg);
    injectProductJsonLd(item, currentFormat, primaryImg, pageUrl);

    if (pdDwg) pdDwg.textContent = item.dwg || "SW-01";
    if (pdCat) pdCat.textContent = item.category || "SKIDWEAR";
    if (pdTitle) pdTitle.textContent = item.title;
    if (pdCrumbTitle) pdCrumbTitle.textContent = item.title;
    if (pdSeries) pdSeries.textContent = item.series || "";
    if (pdDesc) pdDesc.textContent = item.description || "";
    if (pdSwatch) pdSwatch.style.backgroundColor = item.accentHex || "#121316";
    if (pdColorName) pdColorName.textContent = item.accentName || "Signature Ink";

    function setPdImage(viewKey, framedPoster) {
      currentViewKey = viewKey;
      pdStage.classList.remove("zoomed");
      pdStage.classList.toggle("is-poster", Boolean(framedPoster) && !hasPrintifyImages(item));
      pdMainImg.style.transformOrigin = "center center";
      delete pdMainImg.dataset.fallbackApplied;
      pdMainImg.onerror = function () {
        if (pdMainImg.dataset.fallbackApplied) return;
        pdMainImg.dataset.fallbackApplied = "1";
        const fb = getLocalFallbackSrc(item, framedPoster ? "diagram" : "black_male");
        if (fb) pdMainImg.src = fb;
      };
      pdMainImg.src = getImageSrc(item, viewKey);
      pdMainImg.alt = item.title;
      pdThumbs.querySelectorAll(".thumb-btn").forEach(function (el) {
        el.classList.toggle("active", el.dataset.viewKey === viewKey);
      });
    }

    const thumbList = hasPrintifyImages(item)
      ? item.printifyImages.map(function (im, idx) {
          return { key: "printify:" + idx, label: im.label || ("View " + (idx + 1)) };
        })
      : (isFrontChestItem(item) ? FRONT_CHEST_VIEWS : MODEL_VIEWS);

    pdThumbs.innerHTML = "";
    pdThumbs.style.gridTemplateColumns = "repeat(" + Math.min(5, thumbList.length) + ", 1fr)";
    thumbList.forEach(function (v) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.dataset.viewKey = v.key;
      const tImg = document.createElement("img");
      tImg.src = getImageSrc(item, v.key);
      attachFallback(tImg, item, "black_male");
      tImg.alt = item.title + ": " + v.label;
      const tSpan = document.createElement("span");
      tSpan.textContent = v.label;
      btn.appendChild(tImg);
      btn.appendChild(tSpan);
      btn.addEventListener("click", function () {
        setPdImage(v.key, currentFormat === "poster" && v.key === "diagram");
      });
      pdThumbs.appendChild(btn);
    });

    function syncPdUI() {
      const isPoster = currentFormat === "poster";
      if (pdBackLink) {
        pdBackLink.href = isPoster ? "posters.html" : "tshirts.html";
        pdBackLink.textContent = isPoster ? "All Posters" : "All T-Shirts";
      }
      if (pdFormatBlock) pdFormatBlock.classList.toggle("hidden", !(teeOk && posterOk));
      if (pdFormatTee) {
        pdFormatTee.classList.toggle("hidden", !teeOk);
        pdFormatTee.classList.toggle("active", !isPoster);
      }
      if (pdFormatPoster) {
        pdFormatPoster.classList.toggle("hidden", !posterOk);
        pdFormatPoster.classList.toggle("active", isPoster);
      }
      if (pdPosterSizeBlock) pdPosterSizeBlock.classList.toggle("hidden", !isPoster);
      if (pdPosterSizeGrid) {
        pdPosterSizeGrid.querySelectorAll(".size-pill").forEach(function (btn) {
          btn.classList.toggle("active", btn.dataset.size === currentPosterSize);
        });
      }

      if (isPoster) {
        const sz = POSTER_SIZES[currentPosterSize] || POSTER_SIZES.A3;
        pdSpec2Label.textContent = "Selected Poster Size";
        pdSpec2Val.textContent = sz.label + ": " + sz.dims;
        pdSpec3Label.textContent = "Paper & Finish";
        pdSpec3Val.textContent = "200 gsm Museum-Grade Matte Paper";
        pdOrderBtn.textContent = "Order " + sz.label + " Poster →";
        setPdImage(hasPrintifyImages(item) ? currentViewKey : "diagram", true);
      } else {
        pdSpec2Label.textContent = "Print Placement";
        pdSpec2Val.textContent = isFrontChestItem(item) ? "Left Front Chest Print" : "Full Back Print (3:4 Portrait)";
        pdSpec3Label.textContent = "Garment & Sizes";
        pdSpec3Val.textContent = "100% Cotton • Unisex S – 3XL";
        pdOrderBtn.textContent = "Order This Tee →";
        setPdImage(currentViewKey, false);
      }

      const orderUrl = getOrderUrl(item, currentFormat, currentPosterSize);
      pdOrderBtn.href = orderUrl;
      if (pdCheckoutNote) {
        pdCheckoutNote.textContent = "Secure encrypted checkout via Card, Apple Pay & Google Pay.";
      }
    }

    if (pdFormatTee) pdFormatTee.addEventListener("click", function () { if (teeOk) { currentFormat = "tee"; syncPdUI(); } });
    if (pdFormatPoster) pdFormatPoster.addEventListener("click", function () { if (posterOk) { currentFormat = "poster"; syncPdUI(); } });
    if (pdPosterSizeGrid) {
      pdPosterSizeGrid.addEventListener("click", function (e) {
        const btn = e.target.closest(".size-pill");
        if (!btn) return;
        currentPosterSize = btn.dataset.size || "A3";
        syncPdUI();
      });
    }

    function stepPdImage(delta) {
      if (thumbList.length <= 1) return;
      let idx = thumbList.findIndex(function (v) { return v.key === currentViewKey; });
      if (idx === -1) idx = 0;
      const nextIdx = (idx + delta + thumbList.length) % thumbList.length;
      const nextView = thumbList[nextIdx];
      setPdImage(nextView.key, currentFormat === "poster" && nextView.key === "diagram");
    }

    if (thumbList.length > 1) {
      if (pdPrevBtn) {
        pdPrevBtn.classList.remove("hidden");
        pdPrevBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          stepPdImage(-1);
        });
      }
      if (pdNextBtn) {
        pdNextBtn.classList.remove("hidden");
        pdNextBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          stepPdImage(1);
        });
      }
      document.addEventListener("keydown", function (e) {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepPdImage(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepPdImage(1);
        }
      });
    }

    pdStage.addEventListener("click", function (e) {
      if (e.target.closest(".stage-nav")) return;
      const willZoom = !pdStage.classList.contains("zoomed");
      pdStage.classList.toggle("zoomed", willZoom);
      if (willZoom) {
        const rect = pdStage.getBoundingClientRect();
        const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        pdMainImg.style.transformOrigin = xPct.toFixed(1) + "% " + yPct.toFixed(1) + "%";
      } else {
        pdMainImg.style.transformOrigin = "center center";
      }
    });
    pdStage.addEventListener("mousemove", function (e) {
      if (pdStage.classList.contains("zoomed")) {
        const rect = pdStage.getBoundingClientRect();
        const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        pdMainImg.style.transformOrigin = xPct.toFixed(1) + "% " + yPct.toFixed(1) + "%";
      }
    });

    syncPdUI();

    // Related Products
    const relatedSection = document.getElementById("relatedSection");
    const relatedGrid = document.getElementById("relatedGrid");
    const others = catalog.filter(function (c) {
      return c.slug !== item.slug && (currentFormat === "poster" ? isPosterAvailable(c) : isTeeAvailable(c));
    }).slice(0, 4);
    if (relatedSection && relatedGrid && others.length > 0) {
      relatedSection.classList.remove("hidden");
      function renderRelated() {
        const frag = document.createDocumentFragment();
        others.forEach(function (other) {
          frag.appendChild(buildProductCard(other, currentFormat, renderRelated));
        });
        relatedGrid.innerHTML = "";
        relatedGrid.appendChild(frag);
      }
      renderRelated();
    }
  }

  function bootPage() {
    if (pageType === "home") {
      initHomePage();
    } else if (pageType === "tshirts") {
      initCatalogPage("tee");
    } else if (pageType === "posters") {
      initCatalogPage("poster");
    } else if (pageType === "product") {
      initProductPage();
    }
  }

  function init() {
    if (brandNameEl) brandNameEl.textContent = config.brandName;
    if (footerBrandEl) footerBrandEl.textContent = config.brandName;
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());
    if (headerShopBtn) headerShopBtn.href = config.printifyStoreUrl || "#";
    if (footerShopBtn) footerShopBtn.href = config.printifyStoreUrl || "#";
    if (trustpilotLink && config.trustpilotUrl) trustpilotLink.href = config.trustpilotUrl;
    if (legalEmailLink && config.contactEmail) {
      legalEmailLink.href = "mailto:" + config.contactEmail;
      legalEmailLink.textContent = config.contactEmail;
    }

    initCookies();
    initModalEvents();

    if (config.onlyShowLiveProducts && typeof window.fetch === "function") {
      // Try live Netlify serverless function first (auto-syncs every ~2 mins),
      // and fall back cleanly to static live-products.json when previewing locally.
      window.fetch("/.netlify/functions/live-products")
        .then(function (res) { return res.ok ? res.json() : null; })
        .catch(function () { return null; })
        .then(function (liveData) {
          if (liveData && Array.isArray(liveData.products) && liveData.products.length > 0) {
            return liveData;
          }
          return window.fetch("live-products.json", { cache: "no-store" })
            .then(function (res) { return res.ok ? res.json() : null; })
            .catch(function () { return null; });
        })
        .then(function (data) {
          if (data && Array.isArray(data.products)) {
            // Enrich any live product with matching local fallbackSlug/category if available
            const localRef = Array.isArray(window.BLUEPRINT_CATALOG) ? window.BLUEPRINT_CATALOG : [];
            catalog = data.products.map(function (prod) {
              if (!prod.fallbackSlug && localRef.length > 0) {
                const match = localRef.find(function (l) {
                  return l.slug === prod.slug || (prod.printifyUrl && l.printifyUrl && prod.printifyUrl.indexOf(l.printifyUrl) !== -1);
                });
                if (match) {
                  prod.fallbackSlug = match.slug;
                  prod.category = match.category;
                  prod.dwg = match.dwg;
                  prod.accentHex = match.accentHex;
                  prod.accentName = match.accentName;
                }
              }
              return prod;
            });
          }
          bootPage();
        })
        .catch(function () {
          bootPage();
        });
    } else {
      bootPage();
    }
  }

  init();
})();
