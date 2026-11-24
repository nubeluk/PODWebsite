(function () {
  "use strict";

  const config = window.STORE_CONFIG || {
    brandName: "SPEC SHEET TEES",
    printifyStoreUrl: "https://YOUR-STORE-NAME.printify.me",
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

  // State
  let activeCategory = "All";
  let searchQuery = "";
  let defaultModel = "black_male";
  let cardOverrides = Object.create(null); // slug -> "diagram" | null
  let activeModalItem = null;

  // DOM References
  const brandNameEl = document.getElementById("brandName");
  const footerBrandEl = document.getElementById("footerBrand");
  const headerShopBtn = document.getElementById("headerShopBtn");
  const footerShopBtn = document.getElementById("footerShopBtn");
  const searchInput = document.getElementById("searchInput");
  const categoryPills = document.getElementById("categoryPills");
  const resultCount = document.getElementById("resultCount");
  const modelSelect = document.getElementById("modelSelect");
  const toggleAllViewBtn = document.getElementById("toggleAllViewBtn");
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
  const modalOrderBtn = document.getElementById("modalOrderBtn");
  const modalCheckoutNote = document.getElementById("modalCheckoutNote");

  function getImageSrc(slug, viewKey) {
    if (viewKey === "diagram") {
      return "assets/diagrams/" + slug + ".jpg";
    }
    const found = MODEL_VIEWS.find(function (v) { return v.key === viewKey; }) || MODEL_VIEWS[0];
    return "assets/mockups/" + slug + found.suffix;
  }

  function getOrderUrl(item) {
    if (item && item.printifyUrl && item.printifyUrl.trim().length > 0) {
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

  function updateToggleAllLabel() {
    if (defaultModel === "diagram") {
      toggleAllViewBtn.textContent = "Switch Cards to On-Model View";
    } else {
      toggleAllViewBtn.textContent = "Switch Cards to Raw Blueprints";
    }
  }

  function renderGrid() {
    const items = getFilteredItems();
    resultCount.textContent = "Showing " + items.length + " of " + catalog.length + " designs";

    if (items.length === 0) {
      productGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    const frag = document.createDocumentFragment();

    items.forEach(function (item) {
      const currentView = cardOverrides[item.slug] || defaultModel;
      const isDiagram = currentView === "diagram";
      const orderUrl = getOrderUrl(item);

      const card = document.createElement("article");
      card.className = "card";

      // Media wrapper
      const media = document.createElement("div");
      media.className = "card-media" + (isDiagram ? " is-diagram" : "");
      media.addEventListener("click", function () {
        openModal(item, currentView);
      });

      const img = document.createElement("img");
      img.src = getImageSrc(item.slug, currentView);
      img.alt = item.title + (isDiagram ? " Technical Blueprint" : " Back-Print T-Shirt");
      img.loading = "lazy";
      media.appendChild(img);

      const dwgBadge = document.createElement("span");
      dwgBadge.className = "card-dwg";
      dwgBadge.textContent = item.dwg;
      media.appendChild(dwgBadge);

      const flipBtn = document.createElement("button");
      flipBtn.type = "button";
      flipBtn.className = "card-flip-btn";
      flipBtn.textContent = isDiagram ? "On-Model" : "Blueprint";
      flipBtn.title = isDiagram ? "Switch to T-shirt model mockup" : "Inspect raw CAD blueprint";
      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const nextView = isDiagram ? (defaultModel === "diagram" ? "black_male" : defaultModel) : "diagram";
        cardOverrides[item.slug] = nextView;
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
        openModal(item, currentView);
      });

      const sub = document.createElement("p");
      sub.className = "card-sub";
      sub.textContent = item.series;

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const orderLink = document.createElement("a");
      orderLink.className = "btn-card-order";
      orderLink.href = orderUrl;
      orderLink.target = "_blank";
      orderLink.rel = "noopener noreferrer";
      orderLink.textContent = "Order on Printify →";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn-card-inspect";
      inspectBtn.textContent = "Inspect";
      inspectBtn.addEventListener("click", function () {
        openModal(item, currentView);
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
  function openModal(item, initialView) {
    activeModalItem = item;
    const startView = initialView || defaultModel;

    modalDwg.textContent = item.dwg;
    modalCat.textContent = item.category;
    modalTitle.textContent = item.title;
    modalSeries.textContent = item.series;
    modalDesc.textContent = item.description;
    modalSwatch.style.backgroundColor = item.accentHex || "#121316";
    modalColorName.textContent = item.accentName || "Spot Color";

    const orderUrl = getOrderUrl(item);
    modalOrderBtn.href = orderUrl;

    if (isPlaceholderStoreUrl(orderUrl)) {
      modalCheckoutNote.textContent =
        "Setup reminder: Paste your Printify Pop-Up Store link in catalog.js to activate live checkout.";
    } else {
      modalCheckoutNote.textContent =
        "Redirects directly to our verified Printify checkout (Card, Apple Pay & Google Pay).";
    }

    // Reset zoom
    modalStage.classList.remove("zoomed");
    modalMainImg.style.transformOrigin = "center center";

    // Build thumbnails
    modalThumbs.innerHTML = "";
    MODEL_VIEWS.forEach(function (v) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn" + (v.key === startView ? " active" : "");
      btn.dataset.viewKey = v.key;

      const tImg = document.createElement("img");
      tImg.src = getImageSrc(item.slug, v.key);
      tImg.alt = item.title + " — " + v.label;

      const tSpan = document.createElement("span");
      tSpan.textContent = v.label;

      btn.appendChild(tImg);
      btn.appendChild(tSpan);

      btn.addEventListener("click", function () {
        setModalImage(item, v.key);
      });

      modalThumbs.appendChild(btn);
    });

    setModalImage(item, startView);
    productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function setModalImage(item, viewKey) {
    modalStage.classList.remove("zoomed");
    modalMainImg.style.transformOrigin = "center center";
    modalMainImg.src = getImageSrc(item.slug, viewKey);
    modalMainImg.alt = item.title + " (" + viewKey + ")";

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
    updateToggleAllLabel();
    renderCategoryPills();
    renderGrid();

    searchInput.addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      renderGrid();
    });

    modelSelect.addEventListener("change", function (e) {
      defaultModel = e.target.value;
      cardOverrides = Object.create(null);
      updateToggleAllLabel();
      renderGrid();
    });

    toggleAllViewBtn.addEventListener("click", function () {
      if (defaultModel === "diagram") {
        defaultModel = "black_male";
      } else {
        defaultModel = "diagram";
      }
      modelSelect.value = defaultModel;
      cardOverrides = Object.create(null);
      updateToggleAllLabel();
      renderGrid();
    });

    resetFiltersBtn.addEventListener("click", function () {
      activeCategory = "All";
      searchQuery = "";
      searchInput.value = "";
      renderCategoryPills();
      renderGrid();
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
