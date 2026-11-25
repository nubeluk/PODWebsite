(function () {
  "use strict";

  const config = window.STORE_CONFIG || {
    brandName: "SPEC SHEET TEES",
    printifyStoreUrl: "https://YOUR-STORE-NAME.printify.me",
    printifyPosterStoreUrl: "",
    currencyNote: ""
  };
  const catalog = Array.isArray(window.BLUEPRINT_CATALOG) ? window.BLUEPRINT_CATALOG : [];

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

  // State
  let activeCategory = "All";
  let activeFormat = "tee"; // "tee" | "poster"
  let searchQuery = "";
  let defaultModel = "black_male";
  let cardOverrides = Object.create(null); // slug -> viewKey
  let activeModalItem = null;
  let modalFormat = "tee"; // "tee" | "poster"
  let modalPosterSize = "A3"; // "A4" | "A3" | "A1"
  let modalViewKey = "black_male";

  // DOM References
  const brandNameEl = document.getElementById("brandName");
  const footerBrandEl = document.getElementById("footerBrand");
  const headerShopBtn = document.getElementById("headerShopBtn");
  const footerShopBtn = document.getElementById("footerShopBtn");
  const searchInput = document.getElementById("searchInput");
  const categoryPills = document.getElementById("categoryPills");
  const resultCount = document.getElementById("resultCount");
  const formatTeeBtn = document.getElementById("formatTeeBtn");
  const formatPosterBtn = document.getElementById("formatPosterBtn");
  const modelPickerWrap = document.getElementById("modelPickerWrap");
  const modelSelect = document.getElementById("modelSelect");
  const heroPosterBtn = document.getElementById("heroPosterBtn");
  const productGrid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  // Modal DOM References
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

  function getImageSrc(slug, viewKey) {
    if (viewKey === "diagram" || viewKey === "poster") {
      return "assets/diagrams/" + slug + ".jpg";
    }
    const found = MODEL_VIEWS.find(function (v) { return v.key === viewKey; }) || MODEL_VIEWS[0];
    return "assets/mockups/" + slug + found.suffix;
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

  function getCategories() {
    const counts = Object.create(null);
    catalog.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    const list = [{ name: "All", count: catalog.length }];
    Object.keys(counts).forEach(function (cat) {
      list.push({ name: cat, count: counts[cat] });
    });
    return list;
  }

  function renderCategoryPills() {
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
    return catalog.filter(function (item) {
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

  function updateHeroCount() {
    const heroCountEl = document.querySelector(".hero-meta .meta-pill strong");
    if (heroCountEl) {
      heroCountEl.textContent = String(catalog.length);
    }
  }

  function setGlobalFormat(format) {
    activeFormat = format === "poster" ? "poster" : "tee";
    cardOverrides = Object.create(null);

    formatTeeBtn.classList.toggle("active", activeFormat === "tee");
    formatPosterBtn.classList.toggle("active", activeFormat === "poster");

    if (modelPickerWrap) {
      modelPickerWrap.classList.toggle("hidden", activeFormat === "poster");
    }
    if (heroPosterBtn) {
      heroPosterBtn.textContent =
        activeFormat === "poster" ? "Switch to T-Shirt Mockups" : "Preview A4 / A3 / A1 Posters";
    }
    renderGrid();
  }

  function renderGrid() {
    const items = getFilteredItems();
    const formatNoun = activeFormat === "poster" ? "posters" : "designs";
    resultCount.textContent = "Showing " + items.length + " of " + catalog.length + " " + formatNoun;

    if (items.length === 0) {
      productGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    const frag = document.createDocumentFragment();

    items.forEach(function (item) {
      const isPosterMode = activeFormat === "poster";
      const currentView = isPosterMode
        ? (cardOverrides[item.slug] || "poster")
        : (cardOverrides[item.slug] || defaultModel);

      const isDiagram = currentView === "diagram";
      const isPosterView = currentView === "poster";
      const orderUrl = getOrderUrl(item, activeFormat, "A3");

      const card = document.createElement("article");
      card.className = "card";

      // Media wrapper
      const media = document.createElement("div");
      media.className = "card-media" + (isPosterView ? " is-poster" : (isDiagram ? " is-diagram" : ""));
      media.addEventListener("click", function () {
        openModal(item, activeFormat, isPosterView ? "diagram" : currentView);
      });

      const img = document.createElement("img");
      img.src = getImageSrc(item.slug, currentView);
      img.alt = item.title + (isPosterView ? " Framed Technical Poster (A4 / A3 / A1)" : (isDiagram ? " Technical Blueprint" : " Back-Print T-Shirt"));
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

      const flipBtn = document.createElement("button");
      flipBtn.type = "button";
      flipBtn.className = "card-flip-btn";
      if (isPosterMode) {
        flipBtn.textContent = isPosterView ? "Raw CAD" : "Framed";
        flipBtn.title = isPosterView ? "View unframed CAD blueprint" : "View framed poster";
      } else {
        flipBtn.textContent = isDiagram ? "On-Model" : "Blueprint";
        flipBtn.title = isDiagram ? "Switch to T-shirt model mockup" : "Inspect raw CAD blueprint";
      }
      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (isPosterMode) {
          cardOverrides[item.slug] = isPosterView ? "diagram" : "poster";
        } else {
          const nextView = isDiagram ? (defaultModel === "diagram" ? "black_male" : defaultModel) : "diagram";
          cardOverrides[item.slug] = nextView;
        }
        renderGrid();
      });
      media.appendChild(flipBtn);

      // Card Body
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
      title.textContent = item.title;
      title.addEventListener("click", function () {
        openModal(item, activeFormat, isPosterView ? "diagram" : currentView);
      });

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
      orderLink.target = "_blank";
      orderLink.rel = "noopener noreferrer";
      orderLink.textContent = isPosterMode ? "Order Poster →" : "Order Tee →";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn-card-inspect";
      inspectBtn.textContent = isPosterMode ? "Sizes" : "Inspect";
      inspectBtn.addEventListener("click", function () {
        openModal(item, activeFormat, isPosterView ? "diagram" : currentView);
      });

      actions.appendChild(orderLink);
      actions.appendChild(inspectBtn);

      body.appendChild(topRow);
      body.appendChild(title);
      body.appendChild(sub);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      frag.appendChild(card);
    });

    productGrid.innerHTML = "";
    productGrid.appendChild(frag);
  }

  // Modal Logic
  function openModal(item, initialFormat, initialView) {
    activeModalItem = item;
    modalFormat = initialFormat === "poster" ? "poster" : "tee";
    modalViewKey = initialView || (modalFormat === "poster" ? "diagram" : defaultModel);

    modalDwg.textContent = item.dwg;
    modalCat.textContent = item.category;
    modalTitle.textContent = item.title;
    modalSeries.textContent = item.series;
    modalDesc.textContent = item.description;
    modalSwatch.style.backgroundColor = item.accentHex || "#121316";
    modalColorName.textContent = item.accentName || "Spot Color";

    // Build 5 thumbnails (4 models + raw blueprint)
    modalThumbs.innerHTML = "";
    MODEL_VIEWS.forEach(function (v) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.dataset.viewKey = v.key;

      const tImg = document.createElement("img");
      tImg.src = getImageSrc(item.slug, v.key);
      tImg.alt = item.title + " — " + v.label;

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
    if (!activeModalItem) return;
    const isPoster = modalFormat === "poster";

    modalFormatTee.classList.toggle("active", !isPoster);
    modalFormatPoster.classList.toggle("active", isPoster);
    posterSizeBlock.classList.toggle("hidden", !isPoster);

    // Update size pills active state
    const pills = posterSizeGrid.querySelectorAll(".size-pill");
    pills.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.size === modalPosterSize);
    });

    if (isPoster) {
      const sz = POSTER_SIZES[modalPosterSize] || POSTER_SIZES.A3;
      specRow2Label.textContent = "Selected Poster Size";
      specRow2Val.textContent = sz.label + " — " + sz.dims;
      specRow3Label.textContent = "Paper & Finish";
      specRow3Val.textContent = "200 gsm Museum-Grade Matte Paper";
      modalOrderBtn.textContent = "Order " + sz.label + " Poster on Printify →";
      setModalImage(activeModalItem, "diagram", true);
    } else {
      specRow2Label.textContent = "Print Placement";
      specRow2Val.textContent = "Full Back Print (3:4 Portrait)";
      specRow3Label.textContent = "Garment & Sizes";
      specRow3Val.textContent = "100% Cotton • Unisex S – 3XL";
      modalOrderBtn.textContent = "Order This Tee on Printify →";
      const teeView = modalViewKey === "poster" ? defaultModel : modalViewKey;
      setModalImage(activeModalItem, teeView, false);
    }

    const orderUrl = getOrderUrl(activeModalItem, modalFormat, modalPosterSize);
    modalOrderBtn.href = orderUrl;

    if (isPlaceholderStoreUrl(orderUrl)) {
      modalCheckoutNote.textContent =
        "Setup reminder: Paste your Printify Pop-Up Store link in catalog.js to activate live checkout.";
    } else {
      modalCheckoutNote.textContent =
        "Redirects directly to our verified Printify checkout (Card, Apple Pay & Google Pay).";
    }
  }

  function setModalImage(item, viewKey, framedPoster) {
    modalStage.classList.remove("zoomed");
    modalStage.classList.toggle("is-poster", Boolean(framedPoster));
    modalMainImg.style.transformOrigin = "center center";
    modalMainImg.src = getImageSrc(item.slug, viewKey);
    modalMainImg.alt = item.title + " (" + (framedPoster ? "Poster " + modalPosterSize : viewKey) + ")";

    const thumbs = modalThumbs.querySelectorAll(".thumb-btn");
    thumbs.forEach(function (el) {
      el.classList.toggle("active", el.dataset.viewKey === viewKey);
    });
  }

  function closeModal() {
    productModal.classList.add("hidden");
    document.body.style.overflow = "";
    modalStage.classList.remove("zoomed");
    activeModalItem = null;
  }

  // Event Wiring
  function init() {
    if (brandNameEl) brandNameEl.textContent = config.brandName;
    if (footerBrandEl) footerBrandEl.textContent = config.brandName;
    if (headerShopBtn) headerShopBtn.href = config.printifyStoreUrl || "#";
    if (footerShopBtn) footerShopBtn.href = config.printifyStoreUrl || "#";

    updateHeroCount();
    renderCategoryPills();
    renderGrid();

    searchInput.addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      renderGrid();
    });

    formatTeeBtn.addEventListener("click", function () {
      setGlobalFormat("tee");
    });

    formatPosterBtn.addEventListener("click", function () {
      setGlobalFormat("poster");
    });

    if (heroPosterBtn) {
      heroPosterBtn.addEventListener("click", function () {
        setGlobalFormat(activeFormat === "poster" ? "tee" : "poster");
        const catalogSection = document.getElementById("catalog");
        if (catalogSection) catalogSection.scrollIntoView({ behavior: "smooth" });
      });
    }

    modelSelect.addEventListener("change", function (e) {
      defaultModel = e.target.value;
      cardOverrides = Object.create(null);
      renderGrid();
    });

    resetFiltersBtn.addEventListener("click", function () {
      activeCategory = "All";
      searchQuery = "";
      searchInput.value = "";
      renderCategoryPills();
      renderGrid();
    });

    // Modal format & poster size controls
    modalFormatTee.addEventListener("click", function () {
      modalFormat = "tee";
      if (modalViewKey === "diagram" && defaultModel !== "diagram") {
        modalViewKey = defaultModel;
      }
      syncModalFormatUI();
    });

    modalFormatPoster.addEventListener("click", function () {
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

    // Click-to-zoom & pan inside modal stage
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

  function updateZoomOrigin(e) {
    const rect = modalStage.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    modalMainImg.style.transformOrigin = xPct.toFixed(1) + "% " + yPct.toFixed(1) + "%";
  }

  init();
})();
