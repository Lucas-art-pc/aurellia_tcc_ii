const nav = document.getElementById("nav");
const heroBg = document.querySelector(".hero-bg");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let scrollFrame = 0;

function updateScrollEffects() {
  if (nav) {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  if (heroBg) {
    const offset = reducedMotion.matches || window.matchMedia("(max-width: 820px)").matches
      ? 0
      : Math.min(window.scrollY * 0.035, 10);
    heroBg.style.setProperty("--parallax-y", `${offset}px`);
  }
  scrollFrame = 0;
}

if (nav || heroBg) {
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateScrollEffects);
  }, { passive: true });
  updateScrollEffects();
}

if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", updateScrollEffects);
else if (reducedMotion.addListener) reducedMotion.addListener(updateScrollEffects);

/* =========================================================
   MENU MOBILE
========================================================= */

const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav-links");
const menuScrim = document.querySelector(".mobile-menu-scrim");
const mobileMenu = window.matchMedia("(max-width: 1024px)");

if (burger && navLinks) {
  const getMenuItems = () => [...navLinks.querySelectorAll("a[href], button:not([disabled])")]
    .filter(element => !element.closest("[hidden], [inert]"));

  const setMenuOpen = (isOpen, restoreFocus = false) => {
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    navLinks.classList.toggle("open", isOpen);
    navLinks.inert = !isOpen && mobileMenu.matches;
    if (menuScrim) menuScrim.hidden = !isOpen;
    if (nav) nav.classList.toggle("menu-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    if (navLinks) navLinks.inert = !isOpen && mobileMenu.matches;
    if (isOpen) {
      window.setTimeout(() => {
        if (burger.classList.contains("open")) getMenuItems()[0]?.focus({ preventScroll: true });
      }, 50);
    } else if (restoreFocus) {
      burger.focus();
    }
  };

  navLinks.inert = mobileMenu.matches;
  burger.addEventListener("click", () => {
    setMenuOpen(burger.getAttribute("aria-expanded") !== "true");
  });
  menuScrim?.addEventListener("click", () => setMenuOpen(false, true));
  navLinks.addEventListener("click", event => {
    if (!event.target.closest("a")) return;
    if (mobileMenu.matches) setMenuOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (burger.classList.contains("open")) {
        setMenuOpen(false, true);
      }
      return;
    }
    if (!burger.classList.contains("open")) return;
    if (event.key !== "Tab") return;

    const items = getMenuItems();
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      burger.focus();
    } else if (event.shiftKey && document.activeElement === burger) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      burger.focus();
    } else if (!event.shiftKey && document.activeElement === burger) {
      event.preventDefault();
      first.focus();
    }
  });

  const syncMenuForViewport = event => {
    if (!event.matches && burger.classList.contains("open")) setMenuOpen(false);
    navLinks.inert = event.matches && !burger.classList.contains("open");
  };
  if (mobileMenu.addEventListener) mobileMenu.addEventListener("change", syncMenuForViewport);
  else if (mobileMenu.addListener) mobileMenu.addListener(syncMenuForViewport);
}


/* =========================================================
   REVEAL
========================================================= */

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" })
  : null;

function observeRevealElements(root = document) {
  const elements = root.querySelectorAll(".reveal, .reveal-up, .reveal-mask, .product-card-reveal, .category-card");
  elements.forEach(element => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("in");
  });
}

observeRevealElements();

function prepareImageLoading(root = document) {
  const images = root instanceof HTMLImageElement ? [root] : [...root.querySelectorAll("img")];

  images.forEach(image => {
    const source = image.getAttribute("src");
    if (!source || image.dataset.imageLoadSource === source) return;

    image.dataset.imageLoadSource = source;
    image.decoding = "async";
    if (!image.hasAttribute("loading")) {
      image.loading = image.closest(".product-main-image-wrap") ? "eager" : "lazy";
    }
    if (image.closest(".product-main-image-wrap")) image.fetchPriority = "high";

    const frame = image.closest(".card-img, .category-card-image, .product-main-image-wrap, .product-thumbnail, .dep-avatar, .m-item");
    const isFrameImage = frame && frame.querySelector("img") === image;
    if (isFrameImage) {
      frame.classList.add("image-frame");
      frame.classList.remove("image-failed");
      frame.classList.toggle("image-pending", !image.complete);
    }

    const finish = failed => {
      if (image.getAttribute("src") !== source) return;
      image.classList.toggle("is-broken", failed);
      image.classList.toggle("is-loaded", !failed);
      image.classList.remove("is-loading");
      if (isFrameImage) {
        frame.classList.remove("image-pending");
        frame.classList.toggle("image-failed", failed);
      }
    };

    image.classList.add("is-loading");
    image.classList.remove("is-loaded", "is-broken");
    image.addEventListener("load", () => finish(false), { once: true });
    image.addEventListener("error", () => finish(true), { once: true });

    if (image.complete) finish(image.naturalWidth === 0);
  });
}

prepareImageLoading();

/* =========================================================
   PRODUTOS
========================================================= */

const categoriaNomes = {
  aneis: "Anéis",
  brincos: "Brincos",
  colares: "Colares",
  pulseiras: "Pulseiras"
};
const categoriaArquivos = {
  aneis: "aneis.html",
  brincos: "brincos.html",
  colares: "colares.html",
  pulseiras: "pulseiras.html"
};
const categoriaSubcategorias = {
  aneis: [
    { value: "solitarios", label: "Solitários" },
    { value: "noivado", label: "Noivado" },
    { value: "prata", label: "Prata" },
    { value: "ouro", label: "Ouro" },
    { value: "aparadores", label: "Aparadores" },
    { value: "pedras", label: "Com pedras" }
  ],
  brincos: [
    { value: "argolas", label: "Argolas" },
    { value: "pontos-de-luz", label: "Pontos de luz" },
    { value: "delicados", label: "Delicados" },
    { value: "pedras", label: "Com pedras" },
    { value: "perolas", label: "Pérolas" }
  ],
  colares: [
    { value: "pingentes", label: "Com pingente" },
    { value: "chokers", label: "Chokers" },
    { value: "delicados", label: "Delicados" },
    { value: "pedras", label: "Com pedras" },
    { value: "perolas", label: "Pérolas" }
  ],
  pulseiras: [
    { value: "delicadas", label: "Delicadas" },
    { value: "pingentes", label: "Com pingentes" },
    { value: "pedras", label: "Com pedras" },
    { value: "materiais", label: "Materiais" }
  ]
};

const catalogFilterDefaults = () => ({
  characteristics: {},
  minPrice: "",
  maxPrice: "",
  saleOnly: false
});

let catalogFilters = catalogFilterDefaults();
let catalogFilterSearchQuery = "";

function normalizeFilterValue(value) {
  return normalizeSearch(value || "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function collectFilterTokens(value) {
  if (value == null || value === "") return [];
  return String(value)
    .split(/[|,;/]+/)
    .map(token => token.trim())
    .filter(token => normalizeFilterValue(token));
}

function getProductCharacteristicValues(product, characteristicKey) {
  const specs = product.specs && typeof product.specs === "object" ? product.specs : {};
  return Object.entries(specs)
    .filter(([label]) => normalizeFilterValue(label) === characteristicKey)
    .flatMap(([, value]) => collectFilterTokens(value));
}

function inferCategoryFilterOptions(category) {
  const characteristics = new Map();
  produtos.filter(product => product.cat === category).forEach(product => {
    const specs = product.specs && typeof product.specs === "object" ? product.specs : {};
    Object.entries(specs).forEach(([rawLabel, rawValue]) => {
      const label = String(rawLabel || "").trim();
      const key = normalizeFilterValue(label);
      if (!key || rawValue == null || rawValue === "") return;
      if (!characteristics.has(key)) characteristics.set(key, { key, label, values: new Map() });
      collectFilterTokens(rawValue).forEach(value => {
        const normalizedValue = normalizeFilterValue(value);
        if (normalizedValue && !characteristics.get(key).values.has(normalizedValue)) {
          characteristics.get(key).values.set(normalizedValue, value);
        }
      });
    });
  });

  return [...characteristics.values()]
    .map(characteristic => ({
      ...characteristic,
      values: [...characteristic.values.values()].sort((a, b) => a.localeCompare(b, "pt-BR"))
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

function activeFilterEntries() {
  const entries = [];
  const category = document.body.dataset.category || categoriaAtiva;
  const characteristicLabels = new Map(inferCategoryFilterOptions(category).map(({ key, label }) => [key, label]));
  Object.entries(catalogFilters.characteristics).forEach(([key, values]) => {
    values.forEach(value => entries.push({
      group: "characteristic",
      key,
      value,
      label: `${characteristicLabels.get(key) || key}: ${value}`
    }));
  });

  if (catalogFilters.minPrice || catalogFilters.maxPrice) {
    entries.push({
      group: "price",
      value: "price",
      label: `Preço: ${catalogFilters.minPrice || "0"} - ${catalogFilters.maxPrice || "∞"}`
    });
  }

  if (catalogFilters.saleOnly) {
    entries.push({ group: "saleOnly", value: "saleOnly", label: "Somente com promoção" });
  }

  return entries;
}

function renderCatalogFilters(category) {
  const panel = document.getElementById("catalogFilters");
  if (!panel || !isCategoryPage) return;

  const options = inferCategoryFilterOptions(category);
  const availableValues = new Map(options.map(({ key, values }) => [
    key,
    new Set(values.map(normalizeFilterValue))
  ]));
  Object.entries(catalogFilters.characteristics).forEach(([key, selectedValues]) => {
    const available = availableValues.get(key);
    const remaining = available
      ? selectedValues.filter(value => available.has(normalizeFilterValue(value)))
      : [];
    if (remaining.length) catalogFilters.characteristics[key] = remaining;
    else delete catalogFilters.characteristics[key];
  });

  const groups = [];
  const categoryProducts = produtos.filter(product => product.cat === category);
  const addGroup = ({ key, label, values }) => {
    if (!values.length) return;
    const valueCounts = new Map(values.map(value => [
      value,
      categoryProducts.filter(product =>
        matchesCatalogFilters(product, key)
        && getProductCharacteristicValues(product, key)
          .some(token => normalizeFilterValue(token) === normalizeFilterValue(value))).length
    ]));
    const selectedValues = catalogFilters.characteristics[key] || [];
    groups.push(`
      <div class="catalog-filter-group" data-filter-facet="${key}">
        <h3>${escapeHTML(label)}</h3>
        <div class="filter-list">
          ${values.map(value => `
            <label class="filter-option${valueCounts.get(value) === 0 && !selectedValues.includes(value) ? " is-unavailable" : ""}">
              <input type="checkbox" data-filter-group="characteristic" data-characteristic-key="${escapeHTML(key)}" data-filter-value="${escapeHTML(value)}" aria-label="${escapeHTML(`${label}: ${value}`)}" ${selectedValues.includes(value) ? "checked" : ""} ${valueCounts.get(value) === 0 && !selectedValues.includes(value) ? "disabled" : ""}>
              <span>${escapeHTML(value)}<small>${valueCounts.get(value)}</small></span>
            </label>
          `).join("")}
        </div>
      </div>
    `);
  };

  options.forEach(addGroup);

  const activeFilters = activeFilterEntries();
  const activeFilterCount = activeFilters.length;
  const hasFiltersToClear = activeFilterCount > 0 || Boolean(catalogFilterSearchQuery.trim());
  const matchingProductCount = categoryProducts.filter(product => matchesCatalogFilters(product)).length;
  const optionCount = options.reduce((total, characteristic) => total + characteristic.values.length, 0);
  const chips = activeFilters.length
    ? activeFilters.map(filter => `
      <button class="catalog-filter-chip" type="button" data-remove-filter-group="${filter.group}" ${filter.key ? `data-remove-characteristic-key="${escapeHTML(filter.key)}"` : ""} data-remove-filter-value="${escapeHTML(filter.value)}" aria-label="Remover filtro ${escapeHTML(filter.label)}">
          <span>${escapeHTML(filter.label)}</span>
          <span aria-hidden="true">×</span>
        </button>
      `).join("")
    : '<span class="catalog-filter-empty">Nenhum filtro selecionado</span>';

  panel.innerHTML = `
    <div class="catalog-filter-header" data-catalog-category="${escapeHTML(category)}">
      <div>
        <span class="eyebrow">— Filtrar</span>
        <h2>Filtrar ${escapeHTML(categoriaNomes[category] || "peças")}</h2>
        <p class="catalog-filter-intro">Combine as opções para encontrar a peça ideal.</p>
      </div>
      <div class="catalog-filter-header-actions">
        <button class="filter-clear" type="button" data-clear-filters ${hasFiltersToClear ? "" : "disabled"}>Limpar tudo</button>
        <button class="catalog-mobile-close" type="button" aria-label="Fechar filtros">×</button>
      </div>
    </div>
    <div class="catalog-filter-chips" aria-live="polite">${chips}</div>
    ${optionCount > 6 ? `
      <label class="catalog-filter-search">
        <span class="visually-hidden">Buscar valores das características</span>
        <input type="search" data-filter-search value="${escapeHTML(catalogFilterSearchQuery)}" placeholder="Buscar valor de característica..." autocomplete="off">
        <span aria-hidden="true">⌕</span>
      </label>
      <p class="catalog-filter-search-empty" data-filter-search-empty hidden>Nenhuma característica encontrada.</p>
    ` : ""}
    ${groups.join("")}
    <div class="catalog-filter-group">
      <h3>Faixa de preço</h3>
      <div class="filter-price-range">
        <label>
          <span>Mínimo</span>
          <input type="number" min="0" step="1" name="minPrice" value="${escapeHTML(catalogFilters.minPrice)}" placeholder="R$ 0" aria-label="Preço mínimo">
        </label>
        <label>
          <span>Máximo</span>
          <input type="number" min="0" step="1" name="maxPrice" value="${escapeHTML(catalogFilters.maxPrice)}" placeholder="Sem limite" aria-label="Preço máximo">
        </label>
      </div>
    </div>
    <div class="catalog-filter-summary">
      <label class="filter-toggle">
        <input type="checkbox" data-filter-group="saleOnly" data-filter-value="saleOnly" ${catalogFilters.saleOnly ? "checked" : ""}>
        <span>Somente com promoção</span>
      </label>
      <span class="catalog-result-summary" aria-live="polite">${matchingProductCount} de ${categoryProducts.length} ${categoryProducts.length === 1 ? "peça" : "peças"}</span>
    </div>
  `;

  const searchInput = panel.querySelector("[data-filter-search]");
  const applyFilterSearch = queryValue => {
    const query = normalizeFilterValue(queryValue);
    panel.querySelectorAll(".catalog-filter-group[data-filter-facet]").forEach(group => {
      let visibleOptions = 0;
      group.querySelectorAll(".filter-option").forEach(option => {
        const matches = !query || normalizeFilterValue(option.dataset.filterValue).includes(query);
        option.hidden = !matches;
        if (matches) visibleOptions += 1;
      });
      const matchesLabel = !query || normalizeFilterValue(group.querySelector("h3").textContent).includes(query);
      group.hidden = visibleOptions === 0 && !matchesLabel;
    });
    const emptyMessage = panel.querySelector("[data-filter-search-empty]");
    if (emptyMessage) {
      emptyMessage.hidden = !query || panel.querySelector(".catalog-filter-group[data-filter-facet]:not([hidden])") !== null;
    }
  };
  searchInput?.addEventListener("input", event => {
    catalogFilterSearchQuery = event.target.value;
    applyFilterSearch(catalogFilterSearchQuery);
    const clearButton = panel.querySelector("[data-clear-filters]");
    if (clearButton) clearButton.disabled = activeFilterEntries().length === 0 && !catalogFilterSearchQuery.trim();
  });
  if (searchInput && catalogFilterSearchQuery) applyFilterSearch(catalogFilterSearchQuery);

  panel.querySelectorAll("input[data-filter-group]").forEach(input => {
    input.addEventListener("change", event => {
      const group = event.target.dataset.filterGroup;
      const value = event.target.dataset.filterValue;
      if (group === "saleOnly") {
        catalogFilters.saleOnly = event.target.checked;
      } else if (group === "characteristic") {
        const key = event.target.dataset.characteristicKey;
        const selectedValues = catalogFilters.characteristics[key] || [];
        catalogFilters.characteristics[key] = event.target.checked
          ? [...new Set([...selectedValues, value])]
          : selectedValues.filter(item => item !== value);
        if (!catalogFilters.characteristics[key].length) delete catalogFilters.characteristics[key];
      } else {
        return;
      }
      renderProdutos(categoriaAtiva);
    });
  });

  panel.querySelectorAll("input[name='minPrice'], input[name='maxPrice']").forEach(input => {
    input.addEventListener("change", event => {
      const minimum = panel.querySelector("input[name='minPrice']");
      const maximum = panel.querySelector("input[name='maxPrice']");
      minimum.setCustomValidity("");
      maximum.setCustomValidity("");
      const minPrice = minimum.value === "" ? null : Number(minimum.value);
      const maxPrice = maximum.value === "" ? null : Number(maximum.value);
      if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
        maximum.setCustomValidity("O preço máximo deve ser igual ou maior que o preço mínimo.");
        maximum.reportValidity();
        return;
      }
      catalogFilters.minPrice = minimum.value;
      catalogFilters.maxPrice = maximum.value;
      renderProdutos(categoriaAtiva);
    });
  });

  panel.querySelectorAll("[data-remove-filter-group]").forEach(button => {
    button.addEventListener("click", () => {
      const { removeFilterGroup: group, removeFilterValue: value, removeCharacteristicKey: characteristicKey } = button.dataset;
      if (group === "price") {
        catalogFilters.minPrice = "";
        catalogFilters.maxPrice = "";
      } else if (group === "saleOnly") {
        catalogFilters.saleOnly = false;
      } else if (group === "characteristic") {
        catalogFilters.characteristics[characteristicKey] = (catalogFilters.characteristics[characteristicKey] || [])
          .filter(item => item !== value);
        if (!catalogFilters.characteristics[characteristicKey].length) delete catalogFilters.characteristics[characteristicKey];
      } else {
        return;
      }
      renderProdutos(categoriaAtiva);
    });
  });

  const clearButton = panel.querySelector("[data-clear-filters]");
  clearButton?.addEventListener("click", () => {
    catalogFilters = catalogFilterDefaults();
    catalogFilterSearchQuery = "";
    renderProdutos(categoriaAtiva);
  });

  const closeButton = panel.querySelector(".catalog-mobile-close");
  closeButton?.addEventListener("click", () => {
    panel.classList.remove("is-open");
    document.body.classList.remove("catalog-filter-open");
    const toggleButton = document.getElementById("catalogMobileToggle");
    toggleButton?.setAttribute("aria-expanded", "false");
    toggleButton?.focus();
  });

  if (document.getElementById("catalogActiveFilterCount")) {
    document.getElementById("catalogActiveFilterCount").textContent = activeFilterCount ? `(${activeFilterCount})` : "";
  }

  const toggleButton = document.getElementById("catalogMobileToggle");
  toggleButton?.setAttribute("aria-expanded", String(panel.classList.contains("is-open")));
}

function matchesCatalogFilters(product, excludedFacet = null) {
  const characteristicsMatch = Object.entries(catalogFilters.characteristics).every(([key, selectedValues]) =>
    key === excludedFacet || selectedValues.some(value =>
      getProductCharacteristicValues(product, key)
        .some(token => normalizeFilterValue(token) === normalizeFilterValue(value))));

  const minPrice = catalogFilters.minPrice === "" ? null : Number(catalogFilters.minPrice);
  const maxPrice = catalogFilters.maxPrice === "" ? null : Number(catalogFilters.maxPrice);
  const priceMatch = (minPrice === null || product.preco >= minPrice) && (maxPrice === null || product.preco <= maxPrice);
  const saleMatch = !catalogFilters.saleOnly || Boolean(product.de && product.preco < product.de);

  return characteristicsMatch && priceMatch && saleMatch;
}

function carregarProdutosDaVitrine() {
  // Os produtos vêm dos cards gerados pelo PHP (dados do banco)
  return [...document.querySelectorAll("#gridProdutos .card-quick")].map(botao => {
    const { id, nome, preco, imagem } = botao.dataset;
    return {
      id,
      nome,
      preco: Number(preco),
      img: imagem,
      showPrice: preco !== "",
      consultation: preco === ""
    };
  });
}

let produtos = carregarProdutosDaVitrine();
const isCategoryPage =
  document.body.hasAttribute("data-category-page") ||
  Boolean(document.getElementById("catalogFilters"));
if (isCategoryPage) {
  document.querySelectorAll(".category-page-links, #categoryPageLinks, #categoryFooterLinks")
    .forEach(element => element.remove());
}
const requestedCategory = new URLSearchParams(window.location.search).get("categoria");
const pathCategory = (window.location.pathname.split("/").pop() || "")
  .replace(/\.(php|html)$/i, "")
  .toLowerCase();
let categoriaAtiva = isCategoryPage
  ? (document.body.dataset.category
      || requestedCategory
      || (categoriaNomes[pathCategory] ? pathCategory : "all"))
  : "all";

const grid = document.getElementById("gridProdutos");
const featuredSection = document.getElementById("featuredProducts");
const featuredGrid = document.getElementById("featuredGrid");
const featuredCarousel = document.getElementById("featuredCarousel");
const featuredPrevious = document.getElementById("featuredPrevious");
const featuredNext = document.getElementById("featuredNext");
const newArrivalsGrid = document.getElementById("newArrivalsGrid");
const newArrivalsEmpty = document.getElementById("newArrivalsEmpty");
const newArrivalsCarousel = document.getElementById("newArrivalsCarousel");
const newArrivalsPrevious = document.getElementById("newArrivalsPrevious");
const newArrivalsNext = document.getElementById("newArrivalsNext");
const productFilters = document.getElementById("productFilters");
const categoryTrack = document.getElementById("categoryTrack");
const categoryPrevious = document.getElementById("categoryPrev");
const categoryNext = document.getElementById("categoryNext");
const categoryProductCount = document.getElementById("categoryProductCount");
const subcategoryFilter = document.getElementById("subcategoryFilter");
const sortProducts = document.getElementById("sortProducts");

function normalizeSubcategoryValue(value) {
  return normalizeSearch(value || "").replace(/\s+/g, "-");
}

function getSelectedSubcategory() {
  const params = new URLSearchParams(window.location.search);
  const selected = params.get("subcategoria");
  if (!selected || selected === "all") return "all";
  return normalizeSubcategoryValue(selected);
}

function getCurrentCategoryConfig(category) {
  const config = categoriaSubcategorias[category] || [];
  const seen = new Set();
  const values = [];
  config.forEach(item => {
    const value = String(item.value || "").trim();
    if (!value || seen.has(value)) return;
    seen.add(value);
    values.push({ value, label: item.label || value });
  });
  return values;
}

function getAllCategoryLabel(category) {
  const labels = {
    aneis: "Todos os anéis",
    brincos: "Todos os brincos",
    colares: "Todos os colares",
    pulseiras: "Todas as pulseiras"
  };
  return labels[category] || "Todos";
}

function renderSubcategorySelector(category) {
  const selector = document.getElementById("subcategorySelector");
  if (!selector) return;
  const config = getCurrentCategoryConfig(category);
  const active = getSelectedSubcategory();
  const buttons = [{ value: "all", label: getAllCategoryLabel(category) }, ...config]
    .map(item => `
      <button
        type="button"
        class="subcategory-button${item.value === active ? " active" : ""}"
        data-subcategory="${escapeHTML(item.value)}"
        aria-pressed="${item.value === active}"
      >
        ${escapeHTML(item.label)}
      </button>
    `)
    .join("");

  selector.innerHTML = `<div class="subcategory-nav" role="tablist" aria-label="Filtrar ${escapeHTML(categoriaNomes[category] || nomeCategoria(category))}">${buttons}</div>`;

  selector.querySelectorAll("[data-subcategory]").forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.subcategory || "all";
      const params = new URLSearchParams(window.location.search);
      if (value && value !== "all") params.set("subcategoria", value);
      else params.delete("subcategoria");
      const nextUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, "", nextUrl);
      renderProdutos(categoriaAtiva);
    });
  });
}

/* =========================================================
   FORMATAÇÃO DE PREÇO
========================================================= */

function formatPrice(valor) {

  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

}

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function nomeCategoria(category) {
  if (categoriaNomes[category]) return categoriaNomes[category];
  return String(category || "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, letter => letter.toLocaleUpperCase("pt-BR"));
}

function categoriasDisponiveis() {
  const categories = [...new Set(produtos.map(product => product.cat).filter(Boolean))];
  return categories.sort((a, b) => {
    const indexA = Object.keys(categoriaNomes).indexOf(a);
    const indexB = Object.keys(categoriaNomes).indexOf(b);
    if (indexA >= 0 || indexB >= 0) {
      if (indexA < 0) return 1;
      if (indexB < 0) return -1;
      return indexA - indexB;
    }
    return nomeCategoria(a).localeCompare(nomeCategoria(b), "pt-BR");
  });
}

function hrefCategoria(category) {
  const file = categoriaArquivos[category];
  return file || "index.html#produtos";
}

function renderCategoryNavigation() {
  const categories = categoriasDisponiveis();

  if (productFilters) {
    productFilters.innerHTML = [
      `<button class="chip${categoriaAtiva === "all" ? " active" : ""}" type="button" data-cat="all" aria-pressed="${categoriaAtiva === "all"}">Tudo</button>`,
      ...categories.map(category => `<button class="chip${categoriaAtiva === category ? " active" : ""}" type="button" data-cat="${escapeHTML(category)}" aria-pressed="${categoriaAtiva === category}">${escapeHTML(nomeCategoria(category))}</button>`)
    ].join("");
  }

  if (categoryTrack) {
    categoryTrack.innerHTML = categories.map((category, index) => {
      const product = produtos.find(item => item.cat === category && item.img);
      const imageUrl = (product && product.img) || "";
      const image = imageUrl
        ? `<img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(nomeCategoria(category))}" loading="lazy">`
        : `<span class="category-image-placeholder" aria-hidden="true">${escapeHTML(nomeCategoria(category).slice(0, 1))}</span>`;
      return `
        <a class="category-card" style="--card-index:${Math.min(index, 8)}" href="${escapeHTML(hrefCategoria(category))}" aria-label="Ver produtos: ${escapeHTML(nomeCategoria(category))}">
          <span class="category-card-image">${image}</span>
          <span class="category-card-label">
            <span class="category-card-name">${escapeHTML(nomeCategoria(category))}</span>
            <span class="category-card-link">Ver peças <span aria-hidden="true">→</span></span>
          </span>
        </a>
      `;
    }).join("");
    observeRevealElements(categoryTrack);
    prepareImageLoading(categoryTrack);
    updateCategoryArrowState();
  }

  if (isCategoryPage) {
    const title = document.getElementById("categoryPageTitle");
    const label = document.getElementById("categoryPageLabel");
    const description = document.getElementById("categoryPageDescription");
    const currentName = nomeCategoria(categoriaAtiva);
    if (title) title.textContent = currentName;
    if (label) label.textContent = `— ${currentName}`;
    if (description) description.textContent = `Explore nossa coleção de ${currentName.toLocaleLowerCase("pt-BR")}.`;
    document.title = `Aurélia | ${currentName}`;
  }
}

function updateCategoryArrowState() {
  if (!categoryTrack) return;
  const hasOverflow = categoryTrack.scrollWidth > categoryTrack.clientWidth + 1;
  if (categoryPrevious) {
    categoryPrevious.hidden = !hasOverflow;
    categoryPrevious.disabled = !hasOverflow || categoryTrack.scrollLeft <= 1;
  }
  if (categoryNext) {
    categoryNext.hidden = !hasOverflow;
    categoryNext.disabled = !hasOverflow
      || categoryTrack.scrollLeft + categoryTrack.clientWidth >= categoryTrack.scrollWidth - 1;
  }
}

function updateProductCarouselState(gridElement, carouselElement, previousButton, nextButton, productCount) {
  if (!gridElement || !carouselElement || !previousButton || !nextButton) return;

  const hasOverflow = productCount > 1 && gridElement.scrollWidth > gridElement.clientWidth + 1;
  carouselElement.classList.toggle("has-controls", hasOverflow);
  gridElement.classList.toggle("is-centered", productCount > 0 && !hasOverflow);
  previousButton.hidden = !hasOverflow;
  nextButton.hidden = !hasOverflow;
  previousButton.disabled = !hasOverflow || gridElement.scrollLeft <= 1;
  nextButton.disabled = !hasOverflow
    || gridElement.scrollLeft + gridElement.clientWidth >= gridElement.scrollWidth - 1;
}

function scrollProductCarousel(gridElement, direction, updateState) {
  if (!gridElement) return;
  const maxScroll = Math.max(0, gridElement.scrollWidth - gridElement.clientWidth);
  const firstProduct = gridElement.firstElementChild;
  const columnGap = Number.parseFloat(window.getComputedStyle(gridElement).columnGap) || 0;
  const step = firstProduct
    ? firstProduct.getBoundingClientRect().width + columnGap
    : gridElement.clientWidth * 0.8;
  const nextScroll = Math.max(0, Math.min(maxScroll, gridElement.scrollLeft + direction * step));
  gridElement.scrollTo({
    left: nextScroll,
    behavior: reducedMotion.matches ? "auto" : "smooth"
  });
  if (updateState) updateState();
}

function renderProductCard(product, showCategory = true, index = 0) {
  const productUrl = `produto?id=${encodeURIComponent(product.id)}`;
  const primaryImage = product.img || product.imgSecondary;
  const secondaryImage = product.img ? product.imgSecondary : "";
  return `
    <article class="card product-card-reveal${secondaryImage ? " has-secondary-image" : ""}" style="--card-index:${Math.min(index, 8)}">
      <a class="card-detail-link card-img" href="${escapeHTML(productUrl)}" aria-label="Ver detalhes: ${escapeHTML(product.nome)}">
        ${product.featured || product.newArrival ? `
          <span class="card-tags">
            ${product.featured ? `<span class="card-tag">Em destaque</span>` : ""}
            ${product.newArrival ? `<span class="card-tag card-tag-new">Novidade</span>` : ""}
          </span>
        ` : ""}
        ${primaryImage
          ? `<img class="card-photo-primary" src="${escapeHTML(primaryImage)}" alt="${escapeHTML(product.nome)}" loading="lazy">`
          : `<span class="card-image-placeholder" aria-hidden="true">Foto não cadastrada</span>`}
        ${secondaryImage ? `<img class="card-photo-secondary" src="${escapeHTML(secondaryImage)}" alt="" loading="lazy">` : ""}
      </a>
      <div class="card-body">
        ${showCategory ? `<span class="card-cat">${escapeHTML(nomeCategoria(product.cat))}</span>` : ""}
        <h3 class="card-title"><a class="card-title-link" href="${escapeHTML(productUrl)}">${escapeHTML(product.nome)}</a></h3>
        <div class="card-price">
          ${product.showPrice && !product.consultation
            ? `<b>${formatPrice(product.preco)}</b>`
            : `<b>${product.consultation ? "Sob consulta" : ""}</b>`}
          ${product.de && product.showPrice && !product.consultation
            ? `<s>${formatPrice(product.de)}</s>`
            : ""}
        </div>
        <div class="card-actions">
          ${product.variation && product.variation.required
            ? `<a class="card-add-cart card-variation-link" href="${escapeHTML(productUrl)}">Escolher opção</a>`
            : `<button class="card-add-cart" type="button" data-id="${escapeHTML(product.id)}">Adicionar à sacola</button>`}
          <button class="card-quick" type="button" data-id="${escapeHTML(product.id)}">Comprar pelo WhatsApp</button>
        </div>
      </div>
    </article>
  `;
}

window.AureliaStorefront = {
  getProducts: () => produtos.slice(),
  renderProductCard,
  observeRevealElements,
  prepareImageLoading,
  formatPrice,
  escapeHTML,
  categoryName: nomeCategoria
};

function setupHeroCarousel() {
  const hero = document.querySelector(".hero");
  const controls = document.getElementById("heroControls");
  const heroLayers = heroBg ? [...heroBg.querySelectorAll(".hero-bg-layer")] : [];
  const content = document.querySelector(".hero-content");
  const eyebrow = document.querySelector(".hero-eyebrow");
  const title = document.getElementById("heroTitle");
  const description = document.getElementById("heroDescription");
  const pagination = document.getElementById("heroPagination");

  if (!hero || !heroBg || !controls || !content || !title || !description || heroLayers.length < 2) return () => {};

  const duration = 6000;
  const compactViewport = window.matchMedia("(max-width: 820px)");
  const campaignSlides = [
    {
      img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
      fallbackImage: "images/anel cravejado.jpg",
      name: "Anéis para marcar bons momentos",
      eyebrow: "— Anéis Aurelle",
      title: "Anéis para marcar",
      accent: "bons momentos.",
      description: "Há mais de 30 anos, ajudamos você a escolher peças especiais, com atenção ao seu estilo e a cada detalhe."
    },
    {
      img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
      fallbackImage: "images/brinco gota.jpg",
      name: "Brincos que fazem seu estilo",
      eyebrow: "— Brincos Aurelle",
      title: "Brincos que",
      accent: "fazem seu estilo.",
      description: "Dos pontos de luz às peças marcantes, encontre seu par com a experiência de quem entende de acessórios."
    },
    {
      img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
      fallbackImage: "images/pulseira infinito.jpg",
      name: "Pulseiras para levar com você",
      eyebrow: "— Pulseiras Aurelle",
      title: "Pulseiras para",
      accent: "levar com você.",
      description: "Para presentear ou completar o look, escolha com calma: cada detalhe da coleção é pensado com cuidado."
    }
  ];
  let slides = [];
  let activeIndex = 0;
  let activeLayer = null;
  const preloadedImages = new Map();
  let requestId = 0;
  let timer = 0;
  let copyTimer = 0;
  let leaveTimer = 0;
  let transitionTimer = 0;
  let touchStart = null;
  let pointerFrame = 0;
  let pendingPointer = null;
  let activeSlideIndex = -1;
  let resizeTimer = 0;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  function getHeroImageUrl(imageUrl) {
    try {
      const url = new URL(imageUrl, document.baseURI);
      if (url.hostname === "images.unsplash.com") {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const responsiveWidth = Math.ceil(window.innerWidth * pixelRatio);
        const imageWidth = Math.max(800, Math.min(compactViewport.matches ? 1280 : 1920, responsiveWidth));
        const imageHeight = Math.round(imageWidth * hero.clientHeight / Math.max(hero.clientWidth, 1));
        url.searchParams.set("auto", "format");
        url.searchParams.set("fit", "crop");
        url.searchParams.set("crop", "entropy");
        url.searchParams.set("w", String(imageWidth));
        url.searchParams.set("h", String(imageHeight));
        url.searchParams.set("q", compactViewport.matches ? "80" : "84");
      }
      return url.toString();
    } catch (error) {
      console.error(`Não foi possível preparar a URL da imagem do slide: ${imageUrl}`, error);
      return imageUrl;
    }
  }

  campaignSlides.forEach(slide => {
    slide.img = getHeroImageUrl(slide.img);
  });

  const scheduleResponsiveImageUpdate = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      campaignSlides.forEach(slide => {
        slide.img = getHeroImageUrl(slide.img);
      });
      preloadedImages.clear();
      showSlide(activeIndex);
    }, 180);
  };
  window.addEventListener("resize", scheduleResponsiveImageUpdate, { passive: true });
  if (compactViewport.addEventListener) compactViewport.addEventListener("change", scheduleResponsiveImageUpdate);
  else if (compactViewport.addListener) compactViewport.addListener(scheduleResponsiveImageUpdate);

  function stopTimer() {
    window.clearTimeout(timer);
    timer = 0;
    controls.classList.add("is-paused");
  }

  function startTimer() {
    stopTimer();
    if (reducedMotion.matches || document.hidden || slides.length < 2) return;
    controls.classList.remove("is-paused");
    timer = window.setTimeout(() => showSlide(activeIndex + 1), duration);
  }

  function updatePagination(index) {
    if (!pagination) return;
    pagination.innerHTML = slides.map((slide, slideIndex) => `
      <button class="hero-dot${slideIndex === index ? " active" : ""}" type="button"
        data-slide="${slideIndex}" aria-label="Mostrar ${escapeHTML(slide.name)}"
        aria-pressed="${slideIndex === index}"></button>
    `).join("");

    pagination.querySelectorAll(".hero-dot").forEach(button => {
      button.addEventListener("click", () => {
        const slideIndex = Number(button.dataset.slide);
        if (Number.isNaN(slideIndex)) return;
        showSlide(slideIndex);
      });
    });
  }

  function renderSlide(slide) {
    eyebrow.textContent = slide.eyebrow || "— Coleção Aurélia";
    title.innerHTML = `<span class="hero-title-line">${escapeHTML(slide.title || slide.name)}</span>${slide.accent ? `<span class="hero-title-line"><em>${escapeHTML(slide.accent)}</em></span>` : ""}`;
    description.textContent = slide.description || "Descubra uma peça especial da coleção Aurélia.";
  }

  function preloadSlideImage(index) {
    const slide = slides[index];
    if (!slide || !slide.img || preloadedImages.has(slide.img)) return;
    const image = new Image();
    image.decoding = "async";
    image.fetchPriority = index === 0 ? "high" : "low";
    preloadedImages.set(slide.img, image);
    image.src = slide.img;
  }

  function preloadSlideImages() {
    preloadSlideImage(0);
  }

  function showSlide(index) {
    if (!slides.length) return;
    stopTimer();
    const targetIndex = (index + slides.length) % slides.length;
    activeIndex = targetIndex;
    const isFirstSlide = activeSlideIndex < 0;
    const request = ++requestId;
    const slide = slides[targetIndex];
    preloadSlideImage(targetIndex);
    const preload = preloadedImages.get(slide.img);
    if (!preload) {
      console.error(`Não foi possível preparar a imagem do slide: ${slide.img}`);
      startTimer();
      return;
    }
    let settled = false;

    const displaySlide = () => {
      if (settled || request !== requestId) return;
      settled = true;
      activeIndex = targetIndex;
      activeSlideIndex = targetIndex;
      updatePagination(targetIndex);
      const image = slide.img.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]/g, "");
      const nextLayer = heroLayers.find(layer => layer !== activeLayer);
      nextLayer.style.backgroundImage = `url("${image}")`;
      heroLayers.forEach(layer => layer.classList.remove("is-active", "is-leaving"));
      if (activeLayer) {
        const leavingLayer = activeLayer;
        leavingLayer.classList.add("is-leaving");
        window.clearTimeout(leaveTimer);
        leaveTimer = window.setTimeout(() => leavingLayer.classList.remove("is-leaving"), 760);
      }
      activeLayer = nextLayer;
      nextLayer.classList.add("is-active");
      window.setTimeout(() => {
        if (request === requestId) preloadSlideImage((targetIndex + 1) % slides.length);
      }, 900);

      hero.classList.remove("is-transitioning");
      void hero.offsetWidth;
      hero.classList.add("is-transitioning");
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => hero.classList.remove("is-transitioning"), 680);

      window.clearTimeout(copyTimer);
      content.classList.remove("is-entering");
      if (activeSlideIndex === 0 && !content.dataset.hasPlayedIntro) {
        renderSlide(slide);
        content.dataset.hasPlayedIntro = "true";
        content.classList.add("is-entering");
      } else {
        content.classList.add("is-leaving");
        copyTimer = window.setTimeout(() => {
          if (request !== requestId) return;
          renderSlide(slide);
          content.classList.remove("is-leaving");
          content.classList.add("is-entering");
        }, 170);
      }
      if (isFirstSlide) startTimer();
    };

    const failSlide = () => {
      if (settled || request !== requestId) return;
      console.error(`Não foi possível carregar a imagem do slide: ${slide.img}`);
      const fallbackImage = new Image();
      fallbackImage.decoding = "async";
      fallbackImage.onload = () => {
        if (settled || request !== requestId) return;
        const remoteImage = slide.img;
        slide.img = slide.fallbackImage;
        displaySlide();
        slide.img = remoteImage;
      };
      fallbackImage.onerror = () => {
        if (settled || request !== requestId) return;
        settled = true;
        console.error(`Não foi possível carregar a imagem local alternativa do slide: ${slide.fallbackImage}`);
        if (isFirstSlide) startTimer();
      };
      fallbackImage.src = slide.fallbackImage;
    };
    preload.onload = displaySlide;
    preload.onerror = failSlide;
    if (preload.complete) {
      if (preload.naturalWidth > 0) displaySlide();
      else failSlide();
    }
    if (!isFirstSlide) startTimer();
  }

  function setSlides() {
    slides = campaignSlides;

    preloadSlideImages();
    controls.hidden = slides.length < 2;
    if (!slides.length) {
      stopTimer();
      requestId += 1;
      activeSlideIndex = -1;
      heroLayers.forEach(layer => {
        layer.classList.remove("is-active", "is-leaving");
        layer.style.backgroundImage = "";
      });
      activeLayer = null;
      content.classList.remove("is-entering", "is-leaving");
      return;
    }

    activeIndex = activeSlideIndex >= 0
      ? Math.min(activeSlideIndex, slides.length - 1)
      : 0;
    showSlide(activeIndex);
  }

  hero.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.matches("input, textarea, select, [contenteditable='true']")) return;
    event.preventDefault();
    showSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
  });
  hero.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch") return;
    touchStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  }, { passive: true });
  hero.addEventListener("pointerup", event => {
    if (!touchStart || event.pointerId !== touchStart.pointerId) return;
    const deltaX = event.clientX - touchStart.x;
    const deltaY = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      showSlide(activeIndex + (deltaX < 0 ? 1 : -1));
    } else {
      startTimer();
    }
  });
  hero.addEventListener("pointercancel", () => {
    touchStart = null;
    startTimer();
  }, { passive: true });
  hero.addEventListener("pointermove", event => {
    if (!canHover.matches || reducedMotion.matches || event.pointerType === "touch") return;
    pendingPointer = event;
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      pointerFrame = 0;
      if (!pendingPointer) return;
      const bounds = hero.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (pendingPointer.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (pendingPointer.clientY - bounds.top) / bounds.height));
      hero.style.setProperty("--hero-light-x", `${x * 100}%`);
      hero.style.setProperty("--hero-light-y", `${y * 100}%`);
      hero.style.setProperty("--hero-image-x", `${(x - 0.5) * -8}px`);
      hero.style.setProperty("--hero-image-y", `${(y - 0.5) * -5}px`);
      hero.style.setProperty("--hero-copy-x", `${(x - 0.5) * 3}px`);
      hero.style.setProperty("--hero-copy-y", `${(y - 0.5) * 2}px`);
      pendingPointer = null;
    });
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    pendingPointer = null;
    hero.style.setProperty("--hero-light-x", "50%");
    hero.style.setProperty("--hero-light-y", "48%");
    hero.style.setProperty("--hero-image-x", "0px");
    hero.style.setProperty("--hero-image-y", "0px");
    hero.style.setProperty("--hero-copy-x", "0px");
    hero.style.setProperty("--hero-copy-y", "0px");
  }, { passive: true });
  document.addEventListener("visibilitychange", startTimer);
  const onMotionChange = () => {
    if (reducedMotion.matches) stopTimer();
    else startTimer();
  };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", onMotionChange);
  else if (reducedMotion.addListener) reducedMotion.addListener(onMotionChange);

  setSlides();
}

setupHeroCarousel();


/* =========================================================
   RENDER PRODUTOS
========================================================= */

function renderProdutos(cat = "all", updateCategoryNavigation = false) {

  if (!grid && !featuredGrid) return;

  // não sobrescreve os cards gerados pelo PHP
  if (grid) return;

  categoriaAtiva = cat;
  produtos = carregarProdutosDaVitrine();

  if (!isCategoryPage && cat !== "all" && !categoriasDisponiveis().includes(cat)) {
    categoriaAtiva = "all";
  }

  if (updateCategoryNavigation) renderCategoryNavigation();

  if (productFilters) {
    productFilters.querySelectorAll("[data-cat]").forEach(button => {
      const active = button.dataset.cat === categoriaAtiva;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  const filtrados = produtos.filter(product => {
    const matchesCategory = categoriaAtiva === "all" || product.cat === categoriaAtiva;
    const matchesFilters = !isCategoryPage || matchesCatalogFilters(product);
    return matchesCategory && matchesFilters;
  });

  const sortKey = sortProducts && sortProducts.value ? sortProducts.value : "featured";
  const produtosOrdenados = [...filtrados].sort((a, b) => {
    if (sortKey === "price-asc") return Number(a.preco) - Number(b.preco);
    if (sortKey === "price-desc") return Number(b.preco) - Number(a.preco);
    if (sortKey === "newest") return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    return Number(b.featured) - Number(a.featured) || Number(b.preco) - Number(a.preco);
  });

  const destaques = produtos.filter(product => product.featured);
  const novidades = produtos
    .filter(product => product.newArrival)
    .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  const showFeatured = categoriaAtiva === "all";
  const demaisProdutos = showFeatured ? produtosOrdenados.filter(product => !product.featured) : produtosOrdenados;

  if (categoryProductCount) {
    const quantity = produtosOrdenados.length;
    const noun = quantity === 1 ? "peça" : "peças";
    const availability = quantity === 1 ? "disponível" : "disponíveis";
    categoryProductCount.textContent = `${quantity} ${noun} ${availability}`;
  }

  if (featuredGrid) {
    featuredGrid.innerHTML = destaques.map((product, index) => renderProductCard(product, false, index)).join("");
    observeRevealElements(featuredGrid);
    prepareImageLoading(featuredGrid);
  }
  if (featuredSection) featuredSection.hidden = destaques.length === 0;
  if (featuredGrid) {
    updateProductCarouselState(featuredGrid, featuredCarousel, featuredPrevious, featuredNext, destaques.length);
  }
  if (newArrivalsGrid) {
    newArrivalsGrid.innerHTML = novidades.map((product, index) => renderProductCard(product, false, index)).join("");
    newArrivalsGrid.hidden = novidades.length === 0;
    observeRevealElements(newArrivalsGrid);
    prepareImageLoading(newArrivalsGrid);
  }
  if (newArrivalsGrid) {
    updateProductCarouselState(newArrivalsGrid, newArrivalsCarousel, newArrivalsPrevious, newArrivalsNext, novidades.length);
  }
  if (newArrivalsEmpty) newArrivalsEmpty.hidden = novidades.length > 0;
  if (grid) {
    grid.innerHTML = demaisProdutos.map((product, index) => renderProductCard(product, true, index)).join("");
    observeRevealElements(grid);
    prepareImageLoading(grid);
    grid.hidden = demaisProdutos.length === 0;
  }

  const productsEmpty = document.getElementById("productsEmpty");
  if (productsEmpty) productsEmpty.hidden = produtosOrdenados.length > 0 || (!isCategoryPage && destaques.length > 0);

  if (isCategoryPage) {
    renderCatalogFilters(categoriaAtiva);
  }
}


renderCategoryNavigation();
renderProdutos(categoriaAtiva);

if (sortProducts) {
  sortProducts.addEventListener("change", event => {
    const value = event.target.value;
    const params = new URLSearchParams(window.location.search);
    if (value && value !== "featured") params.set("ordenacao", value);
    else params.delete("ordenacao");
    const target = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", target);
    renderProdutos(categoriaAtiva);
  });
}

window.addEventListener("storage", event => {
  if (event.key === "aureliaProducts") {
    renderProdutos(categoriaAtiva, true);
  }
});

const catalogMobileToggle = document.getElementById("catalogMobileToggle");
if (catalogMobileToggle) {
  catalogMobileToggle.addEventListener("click", () => {
    const panel = document.getElementById("catalogFilters");
    const isOpen = panel.classList.toggle("is-open");
    catalogMobileToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("catalog-filter-open", isOpen);
  });
}

/* =========================================================
   CATEGORIAS E FILTROS
========================================================= */

function aplicarFiltroCategoria(category, scrollToProducts) {
  renderProdutos(category);
  if (scrollToProducts) {
    document.getElementById("produtos").scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }
}

if (productFilters) {
  productFilters.addEventListener("click", event => {
    const button = event.target.closest("button[data-cat]");
    if (button) aplicarFiltroCategoria(button.dataset.cat, false);
  });
}

if (sortProducts) {
  const initialOrder = new URLSearchParams(window.location.search).get("ordenacao") || "featured";
  if ([...sortProducts.options].some(option => option.value === initialOrder)) sortProducts.value = initialOrder;
}

if (categoryTrack) {
  let categoryScrollFrame = 0;
  categoryTrack.addEventListener("scroll", () => {
    if (categoryScrollFrame) return;
    categoryScrollFrame = window.requestAnimationFrame(() => {
      updateCategoryArrowState();
      categoryScrollFrame = 0;
    });
  }, { passive: true });
  categoryTrack.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    categoryTrack.scrollBy({
      left: (event.key === "ArrowRight" ? 1 : -1) * categoryTrack.clientWidth * 0.75,
      behavior: reducedMotion.matches ? "auto" : "smooth"
    });
  });
}

function connectProductCarousel(gridElement, previousButton, nextButton, carouselElement, getProductCount) {
  if (!gridElement) return;

  let scrollFrame = 0;
  const updateState = () => updateProductCarouselState(
    gridElement,
    carouselElement,
    previousButton,
    nextButton,
    getProductCount()
  );

  gridElement.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      updateState();
      scrollFrame = 0;
    });
  }, { passive: true });
  gridElement.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    scrollProductCarousel(gridElement, event.key === "ArrowRight" ? 1 : -1, updateState);
  });
  previousButton.addEventListener("click", () => scrollProductCarousel(gridElement, -1, updateState));
  nextButton.addEventListener("click", () => scrollProductCarousel(gridElement, 1, updateState));
  window.addEventListener("resize", updateState);
  updateState();
}

connectProductCarousel(featuredGrid, featuredPrevious, featuredNext, featuredCarousel, () => produtos.filter(product => product.featured).length);
connectProductCarousel(newArrivalsGrid, newArrivalsPrevious, newArrivalsNext, newArrivalsCarousel, () => produtos.filter(product => product.newArrival).length);

if (categoryPrevious) {
  categoryPrevious.addEventListener("click", () => {
    categoryTrack.scrollBy({
      left: -categoryTrack.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}

if (categoryNext) {
  categoryNext.addEventListener("click", () => {
    categoryTrack.scrollBy({
      left: categoryTrack.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}

window.addEventListener("resize", updateCategoryArrowState);


/* =========================================================
   CONTATO
========================================================= */

const form =
  document.getElementById("contatoForm");

if (form) {

  function setError(field, msg) {

    field.classList.toggle(
      "error",
      !!msg
    );

    field.querySelector("small")
      .textContent = msg || "";

  }


  form.addEventListener("submit", e => {

    e.preventDefault();


    const nome =
      document.getElementById("nome");

    const tel =
      document.getElementById("tel");

    const m =
      document.getElementById("msg");


    let ok = true;


    if (nome.value.trim().length < 2) {

      setError(
        nome.parentElement,
        "Informe seu nome"
      );

      ok = false;

    } else {

      setError(
        nome.parentElement,
        ""
      );

    }


    if (
      tel.value.replace(/\D/g, "").length < 10
    ) {

      setError(
        tel.parentElement,
        "WhatsApp inválido"
      );

      ok = false;

    } else {

      setError(
        tel.parentElement,
        ""
      );

    }


    if (m.value.trim().length < 5) {

      setError(
        m.parentElement,
        "Conte um pouco mais"
      );

      ok = false;

    } else {

      setError(
        m.parentElement,
        ""
      );

    }


    if (!ok) return;


    const mensagem = [
      "Olá! Gostaria de falar com a Aurélia.",
      "",
      `Nome: ${nome.value.trim()}`,
      `Meu WhatsApp: ${tel.value.trim()}`,
      `Mensagem: ${m.value.trim()}`
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");

  });

}


/* =========================================================
   FLOATING LABELS
========================================================= */

document
  .querySelectorAll(
    ".field input,.field textarea"
  )
  .forEach(el => {

    el.placeholder = " ";

  });


/* =========================================================
   ========================================================
   CARRINHO
   ========================================================
========================================================= */


/* ---------------------------------------------------------
   ELEMENTOS
--------------------------------------------------------- */

const cartPanel =
  document.getElementById("cartPanel");

const cartOverlay =
  document.getElementById("cartOverlay");

const cartItems =
  document.getElementById("cartItems");

const cartEmpty =
  document.getElementById("cartEmpty");

const cartFooter =
  document.getElementById("cartFooter");

const cartTotal =
  document.getElementById("cartTotal");

const cartDot =
  document.querySelector(".cart-dot");

const cartClose =
  document.getElementById("cartClose");

const continueShopping =
  document.getElementById("continueShopping");

const cartButton =
  document.querySelector(".cart");

const cartButtonOriginalParent = cartButton?.parentElement || null;
const cartButtonPlaceholder = cartButton ? document.createComment("cart-button-position") : null;
const floatingCartViewport = window.matchMedia("(max-width: 1024px)");
if (cartButton && cartButtonOriginalParent && cartButtonPlaceholder) {
  cartButtonOriginalParent.insertBefore(cartButtonPlaceholder, cartButton);
}

function syncCartButtonPlacement(event = floatingCartViewport) {
  if (!cartButton || !cartButtonOriginalParent || !cartButtonPlaceholder) return;
  const shouldFloat = event.matches;
  cartButton.classList.toggle("cart-floating", shouldFloat);
  if (shouldFloat && cartButton.parentElement !== document.body) {
    document.body.insertBefore(cartButton, nav?.nextSibling || null);
  } else if (!shouldFloat && cartButton.parentElement !== cartButtonOriginalParent) {
    cartButtonOriginalParent.insertBefore(cartButton, cartButtonPlaceholder.nextSibling);
  }
}

syncCartButtonPlacement();
if (floatingCartViewport.addEventListener) floatingCartViewport.addEventListener("change", syncCartButtonPlacement);
else if (floatingCartViewport.addListener) floatingCartViewport.addListener(syncCartButtonPlacement);

let cartFeedback = document.getElementById("cartFeedback");
if (!cartFeedback) {
  cartFeedback = document.createElement("div");
  cartFeedback.id = "cartFeedback";
  cartFeedback.className = "cart-toast";
  cartFeedback.setAttribute("role", "status");
  cartFeedback.setAttribute("aria-live", "polite");
  cartFeedback.setAttribute("aria-atomic", "true");
  document.body.appendChild(cartFeedback);
}
let cartFeedbackTimer = 0;

function showCartFeedback() {
  cartFeedback.textContent = "Produto adicionado com sucesso ao carrinho!";
  cartFeedback.classList.add("is-visible");
  window.clearTimeout(cartFeedbackTimer);
  cartFeedbackTimer = window.setTimeout(() => {
    cartFeedback.classList.remove("is-visible");
  }, 2600);
}


/* ---------------------------------------------------------
   CARRINHO DO LOCAL STORAGE
--------------------------------------------------------- */

const CARTS_STORAGE_KEY = "aureliaCartsByOwner";

function getCartOwnerKey() {
  for (const storageKey of ["aurelleAccountSession", "jewelry_session"]) {
    try {
      const rawSession = localStorage.getItem(storageKey);
      if (!rawSession || rawSession === "active") continue;
      const session = JSON.parse(rawSession);
      const ownerId = session && (session.userId || session.email);
      if (ownerId) return `user:${String(ownerId).trim().toLowerCase()}`;
    } catch (error) {
      console.warn(`Não foi possível ler a sessão ${storageKey} para identificar a sacola.`, error);
    }
  }

  return "guest";
}

const cartOwnerKey = getCartOwnerKey();
const cartStorageKey = `aureliaCarrinho:${encodeURIComponent(cartOwnerKey)}`;
let savedCarts = {};
try {
  const storedCarts = JSON.parse(localStorage.getItem(CARTS_STORAGE_KEY) || "{}");
  if (storedCarts && typeof storedCarts === "object" && !Array.isArray(storedCarts)) {
    savedCarts = storedCarts;
  } else {
    console.error("O armazenamento das sacolas salvas está inválido.");
  }
} catch (error) {
  console.error("Não foi possível ler as sacolas salvas.", error);
}

const legacyCart = localStorage.getItem("aureliaCarrinho");
if (legacyCart !== null) {
  try {
    const parsedLegacyCart = JSON.parse(legacyCart);
    if (!Array.isArray(parsedLegacyCart)) throw new Error("A sacola antiga salva não contém uma lista.");
    const guestCart = Array.isArray(savedCarts.guest) ? savedCarts.guest : [];
    parsedLegacyCart.forEach(legacyItem => {
      const existingItem = guestCart.find(item =>
        String(item.id) === String(legacyItem.id)
        && JSON.stringify(item.variation || {}) === JSON.stringify(legacyItem.variation || {})
      );
      if (existingItem) existingItem.quantidade = Number(existingItem.quantidade) + Number(legacyItem.quantidade);
      else guestCart.push(legacyItem);
    });
    savedCarts.guest = guestCart;
    localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(savedCarts));
    localStorage.removeItem("aureliaCarrinho");
  } catch (error) {
    console.error("Não foi possível migrar a sacola salva.", error);
  }
}

let carrinho = [];
try {
  let storedCart = localStorage.getItem(cartStorageKey);
  if (storedCart === null && Object.prototype.hasOwnProperty.call(savedCarts, cartOwnerKey)) {
    storedCart = JSON.stringify(savedCarts[cartOwnerKey]);
  }
  if (storedCart === null && cartOwnerKey === "guest") {
    storedCart = localStorage.getItem("aureliaCarrinho");
  }
  const parsedCart = storedCart ? JSON.parse(storedCart) : [];
  if (!Array.isArray(parsedCart)) throw new Error("A sacola salva não contém uma lista.");
  function parsePreco(valor) {
  if (typeof valor === "number") return valor;
  const limpo = String(valor ?? "")
    .replace(/[^\d,.-]/g, "")
    .replace(/\.(?=\d{3}\b)/g, "")
    .replace(",", ".");
  return Number(limpo);
}

carrinho = parsedCart
  .map(item => ({ ...item, preco: parsePreco(item.preco), quantidade: Number(item.quantidade) }))
  .filter(item =>
    item && item.id != null
    && Number.isFinite(item.preco) && item.preco > 0
    && Number.isInteger(item.quantidade) && item.quantidade > 0
    && item.nome
  );
  if (localStorage.getItem(cartStorageKey) === null && carrinho.length) {
    localStorage.setItem(cartStorageKey, JSON.stringify(carrinho));
  }
} catch (error) {
  console.error("Não foi possível ler a sacola salva desta conta.", error);
}


/* ---------------------------------------------------------
   SALVAR CARRINHO
--------------------------------------------------------- */

function salvarCarrinho() {
  localStorage.setItem(cartStorageKey, JSON.stringify(carrinho));
}


/* ---------------------------------------------------------
   TOTAL DE ITENS
--------------------------------------------------------- */

function quantidadeCarrinho() {

  return carrinho.reduce(
    (total, item) =>
      total + item.quantidade,
    0
  );

}


/* ---------------------------------------------------------
   TOTAL DO PEDIDO
--------------------------------------------------------- */

function totalCarrinho() {

  return carrinho.reduce(
    (total, item) =>
      total +
      item.preco * item.quantidade,
    0
  );

}


/* ---------------------------------------------------------
   ATUALIZAR BOLINHA
--------------------------------------------------------- */

function atualizarCartDot() {

  if (!cartDot) return;

  const quantidade =
    quantidadeCarrinho();


  cartDot.textContent =
    quantidade;
  cartDot.setAttribute(
    "aria-label",
    `${quantidade} ${quantidade === 1 ? "item" : "itens"} na sacola`
  );
  if (cartButton) {
    cartButton.setAttribute(
      "aria-label",
      `Abrir sacola, ${quantidade} ${quantidade === 1 ? "item" : "itens"}`
    );
  }


  cartDot.style.display =
    quantidade > 0
      ? "flex"
      : "none";

}


/* ---------------------------------------------------------
   RENDER CARRINHO
--------------------------------------------------------- */

function renderCarrinho() {

  if (!cartItems) return;


  /* CARRINHO VAZIO */

  if (carrinho.length === 0) {

    cartItems.innerHTML = "";

    if (cartEmpty) {
      cartEmpty.style.display = "flex";
    }

    if (cartFooter) {
      cartFooter.style.display = "none";
    }

    atualizarCartDot();

    return;

  }


  /* CARRINHO COM PRODUTOS */

  if (cartEmpty) {
    cartEmpty.style.display = "none";
  }

  if (cartFooter) {
    cartFooter.style.display = "block";
  }


  cartItems.innerHTML =
    carrinho.map(item => {
      const cartKey = item.key || String(item.id);
      const selectedOptions = Object.entries(item.variation || {})
        .map(([name, value]) => `${name}: ${value}`)
        .join(" · ");
      return `

      <div class="cart-item">

        <img
          src="${escapeHTML(item.img)}"
          alt="${escapeHTML(item.nome)}"
        >

        <div class="cart-item-info">

          <h3>
            ${escapeHTML(item.nome)}
          </h3>
          ${selectedOptions ? `<small class="cart-variant">${escapeHTML(selectedOptions)}</small>` : ""}

          <strong>
            ${formatPrice(item.preco)}
          </strong>
          <small class="cart-subtotal">Subtotal: ${formatPrice(item.preco * item.quantidade)}</small>

          <div class="cart-quantity">

            <button
              class="qty-minus"
              data-id="${escapeHTML(item.id)}"
              data-cart-key="${escapeHTML(cartKey)}"
              aria-label="Diminuir"
            >
              −
            </button>

            <span>
              ${item.quantidade}
            </span>

            <button
              class="qty-plus"
              data-id="${escapeHTML(item.id)}"
              data-cart-key="${escapeHTML(cartKey)}"
              aria-label="Aumentar"
            >
              +
            </button>

          </div>

          <button
            class="cart-remove"
            data-id="${escapeHTML(item.id)}"
            data-cart-key="${escapeHTML(cartKey)}"
          >
            Remover
          </button>

        </div>

      </div>

    `;
    }).join("");


  if (cartTotal) {

    cartTotal.textContent =
      formatPrice(
        totalCarrinho()
      );

  }


  atualizarCartDot();

}

function cartItemKey(id, variation = {}) {
  const stableVariation = Object.fromEntries(
    Object.entries(variation).sort(([left], [right]) => left.localeCompare(right))
  );
  return `${String(id)}::${JSON.stringify(stableVariation)}`;
}

function adicionarAoCarrinho(id, button, quantity = 1, variation = {}) {
  const produto = produtos.find(item => String(item.id) === String(id));
  if (!produto) throw new Error("Produto não encontrado.");
  if (!Number.isInteger(quantity) || quantity < 1) throw new Error("Escolha uma quantidade válida.");

  const key = cartItemKey(produto.id, variation);
  const existente = carrinho.find(item => item.key
    ? item.key === key
    : String(item.id) === String(produto.id) && !Object.keys(variation).length && !Object.keys(item.variation || {}).length);
  if (existente) {
    existente.quantidade += quantity;
  } else {
    carrinho.push({
      id: produto.id,
      key,
      nome: produto.nome,
      preco: produto.preco,
      img: produto.img,
      quantidade: quantity,
      variation: { ...variation }
    });
  }

  salvarCarrinho();
  renderCarrinho();
  showCartFeedback();
  if (button) {
    button.classList.add("is-added");
    button.textContent = "Adicionado à sacola";
    window.setTimeout(() => {
      button.classList.remove("is-added");
      button.textContent = "Adicionar à sacola";
    }, 1400);
  }
  if (cartDot) {
    cartDot.classList.remove("is-bumping");
    void cartDot.offsetWidth;
    cartDot.classList.add("is-bumping");
    window.setTimeout(() => cartDot.classList.remove("is-bumping"), 520);
  }
  abrirCarrinho();
}

window.AureliaCart = {
  addProduct(id, quantity, variation = {}) {
    adicionarAoCarrinho(id, null, quantity, variation);
  },
  open: abrirCarrinho
};

const WHATSAPP_NUMBER = "5518996417009";
const ACCOUNT_STORAGE_KEYS = {
  users: "jewelry_users",
  session: "jewelry_session",
  requests: "jewelry_requests",
  pending: "jewelry_pending_whatsapp"
};

const storageService = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (error) {
      console.warn("Não foi possível ler o armazenamento local.", error);
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

const authService = {
  getCurrentUser() {
    const directSession = storageService.get(ACCOUNT_STORAGE_KEYS.session, null);
    const legacySession = (() => {
      try {
        const raw = localStorage.getItem("aurelleAccountSession");
        return raw ? JSON.parse(raw) : null;
      } catch (error) {
        return null;
      }
    })();
    const session = directSession && (directSession.userId || directSession.email) ? directSession : (legacySession && (legacySession.userId || legacySession.email) ? legacySession : null);
    if (!session || !(session.userId || session.email)) return null;

    const users = storageService.get(ACCOUNT_STORAGE_KEYS.users, []);
    const legacyUsers = (() => {
      try {
        const raw = localStorage.getItem("aurelleAccountUsers");
        return raw ? JSON.parse(raw) : [];
      } catch (error) {
        return [];
      }
    })();
    const uniqueUsers = [...users, ...legacyUsers];
    const candidate = uniqueUsers.find(user => {
      if (!user) return false;
      return String(user.id || "") === String(session.userId || "") || String(user.email || "") === String(session.email || "") || String(user.email || "") === String(session.userId || "");
    });

    if (candidate) return candidate;

    const currentLegacyUser = (() => {
      try {
        const raw = localStorage.getItem("aurelleAccountUser");
        return raw ? JSON.parse(raw) : null;
      } catch (error) {
        return null;
      }
    })();

    if (currentLegacyUser && (currentLegacyUser.email === session.email || currentLegacyUser.email === session.userId)) {
      return currentLegacyUser;
    }

    return null;
  },
  isLoggedIn() {
    return Boolean(this.getCurrentUser());
  },
  login(email, password) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const users = storageService.get(ACCOUNT_STORAGE_KEYS.users, []);
    const legacyUsers = (() => {
      try {
        const raw = localStorage.getItem("aurelleAccountUsers");
        return raw ? JSON.parse(raw) : [];
      } catch (error) {
        return [];
      }
    })();
    const uniqueUsers = [...users, ...legacyUsers];
    const user = uniqueUsers.find(item => String(item.email || "").trim().toLowerCase() === normalizedEmail);
    if (!user || user.password !== String(password || "")) {
      return { success: false, message: "E-mail ou senha incorretos." };
    }

    const normalizedUser = {
      ...user,
      id: user.id || user.email || `user-${Date.now()}`,
      cpf: user.cpf || "",
      birth: user.birth || "",
      phone: user.phone || "",
      initials: user.initials || ((user.name || "A").trim().split(" ").slice(0, 2).map(part => part[0]).join("").toUpperCase() || "A")
    };

    storageService.set(ACCOUNT_STORAGE_KEYS.session, { userId: normalizedUser.id, name: normalizedUser.name, email: normalizedUser.email });
    localStorage.setItem("aurelleAccountSession", JSON.stringify({ userId: normalizedUser.id, name: normalizedUser.name, email: normalizedUser.email }));
    localStorage.setItem("aurelleAccountUser", JSON.stringify(normalizedUser));
    localStorage.setItem("aurelleAccountUsers", JSON.stringify([...new Map([...legacyUsers, ...users, normalizedUser].map(item => [String(item.email || item.id || Math.random()), item])).values()]));
    return { success: true, user: normalizedUser };
  },
  register(payload = {}) {
    const users = storageService.get(ACCOUNT_STORAGE_KEYS.users, []);
    const legacyUsers = (() => {
      try {
        const raw = localStorage.getItem("aurelleAccountUsers");
        return raw ? JSON.parse(raw) : [];
      } catch (error) {
        return [];
      }
    })();
    const email = String(payload.email || "").trim().toLowerCase();
    const name = String(payload.name || "").trim();
    const password = String(payload.password || "");
    if (!name || !email || !password) {
      return { success: false, message: "Preencha nome, e-mail e senha." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, message: "Digite um e-mail válido." };
    }
    if (password.length < 8) {
      return { success: false, message: "A senha deve ter pelo menos 8 caracteres." };
    }
    if ([...users, ...legacyUsers].some(user => String(user.email || "").trim().toLowerCase() === email)) {
      return { success: false, message: "Este e-mail já está cadastrado." };
    }
    const user = {
      id: `user-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      name,
      email,
      password,
      phone: String(payload.phone || "").trim(),
      cpf: "",
      birth: "",
      createdAt: new Date().toISOString(),
      initials: (name || "A").trim().split(" ").slice(0, 2).map(part => part[0]).join("").toUpperCase() || "A"
    };
    const nextUsers = [...users, user];
    storageService.set(ACCOUNT_STORAGE_KEYS.users, nextUsers);
    storageService.set(ACCOUNT_STORAGE_KEYS.session, { userId: user.id, name: user.name, email: user.email });
    localStorage.setItem("aurelleAccountSession", JSON.stringify({ userId: user.id, name: user.name, email: user.email }));
    localStorage.setItem("aurelleAccountUser", JSON.stringify(user));
    localStorage.setItem("aurelleAccountUsers", JSON.stringify(nextUsers));
    return { success: true, user };
  },
  logout() {
    storageService.remove(ACCOUNT_STORAGE_KEYS.session);
    localStorage.removeItem("aurelleAccountSession");
    localStorage.removeItem("aurelleAccountUser");
    localStorage.removeItem("aurelleAccountUsers");
    if (typeof window !== "undefined") {
      window.location.href = "index.html";
    }
  }
};

const userService = {
  updateProfile(data = {}) {
    const current = authService.getCurrentUser();
    if (!current) return { success: false, message: "Usuário não autenticado." };
    const users = storageService.get(ACCOUNT_STORAGE_KEYS.users, []);
    const index = users.findIndex(user => user.id === current.id);
    if (index === -1) return { success: false, message: "Usuário não encontrado." };
    const updated = {
      ...users[index],
      name: String(data.name || users[index].name || "").trim() || users[index].name,
      email: String(data.email || users[index].email || "").trim().toLowerCase(),
      phone: String(data.phone || users[index].phone || "").trim()
    };
    users[index] = updated;
    storageService.set(ACCOUNT_STORAGE_KEYS.users, users);
    storageService.set(ACCOUNT_STORAGE_KEYS.session, { userId: updated.id, name: updated.name, email: updated.email });
    return { success: true, user: updated };
  }
};

const requestService = {
  getUserRequests() {
    const user = authService.getCurrentUser();
    const list = storageService.get(ACCOUNT_STORAGE_KEYS.requests, []);
    if (!user) return [];
    return list.filter(item => item.userId === user.id || item.email === user.email).sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  },
  registerRequest(payload = {}) {
    const user = authService.getCurrentUser();
    if (!user) return null;
    const requests = storageService.get(ACCOUNT_STORAGE_KEYS.requests, []);
    const request = {
      id: `REQ-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      userId: user.id,
      email: user.email,
      productId: payload.productId,
      productName: payload.productName,
      image: payload.image || "",
      price: payload.price || 0,
      quantity: Number(payload.quantity) || 1,
      variation: payload.variation || {},
      createdAt: new Date().toISOString(),
      channel: "WhatsApp",
      status: "WhatsApp aberto — solicitação registrada localmente",
      notes: payload.notes || ""
    };
    requests.unshift(request);
    storageService.set(ACCOUNT_STORAGE_KEYS.requests, requests);
    return request;
  },
  getRequestById(id) {
    return this.getUserRequests().find(item => item.id === id) || null;
  }
};

function getProductById(productId) {
  if (!productId) return null;
  return (Array.isArray(produtos) ? produtos : []).find(item => String(item.id) === String(productId));
}

function buildWhatsAppMessage(product, user = null, quantity = 1, variation = {}) {
  if (!product) return "Olá! Tenho interesse nesta joia.";
  const selectedVariation = Object.entries(variation || {})
    .map(([label, value]) => `${label}: ${value}`)
    .filter(Boolean);
  const price = product.showPrice && !product.consultation ? formatPrice(product.preco) : "Sob consulta";
  const subtotal = product.showPrice && !product.consultation
    ? formatPrice(product.preco * quantity)
    : "Sob consulta";
  const userName = user && user.name ? user.name : "__________";
  const productLine = [
    "Olá! Tudo bem? 😊",
    "",
    "*PEDIDO DE COMPRA — AURELLE*",
    "",
    `*Cliente:* ${userName}`,
    "",
    "*Produto:*",
    `• ${product.nome}`,
    `• Código: ${product.id || product.codigo || "N/A"}`,
    `• Valor unitário: ${price}`,
    `• Quantidade: ${quantity} ${quantity === 1 ? "unidade" : "unidades"}`,
    `• Subtotal: ${subtotal}`,
    ...selectedVariation.map(value => `• ${value}`),
    "",
    `*Total de produtos: ${quantity} ${quantity === 1 ? "unidade" : "unidades"}*`,
    `*Total do pedido: ${subtotal}*`,
    "",
    "Gostaria de confirmar a disponibilidade, as formas de pagamento e as opções de entrega.",
    "",
    "Aguardo o retorno. Obrigado(a)!"
  ].join("\n");
  return productLine;
}

function openWhatsAppUrl(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function showWhatsAppAuthModal(options = {}) {
  if (document.getElementById("aureliaAccountModal")) return;
  const modal = document.createElement("div");
  modal.id = "aureliaAccountModal";
  modal.className = "aurelia-account-modal";
  modal.innerHTML = `
    <div class="aurelia-account-modal-backdrop" data-close-auth-modal></div>
    <div class="aurelia-account-modal-card" role="dialog" aria-modal="true" aria-labelledby="aureliaAccountModalTitle">
      <button type="button" class="aurelia-account-modal-close" data-close-auth-modal aria-label="Fechar aviso">×</button>
      <span class="aurelia-account-modal-icon" aria-hidden="true">A</span>
      <span class="aurelia-account-modal-badge">Sua experiência Aurélia</span>
      <h3 id="aureliaAccountModalTitle">Você ainda não realizou login.</h3>
      <p>Realize o login para comprar.</p>
      <div class="aurelia-account-modal-actions">
        <button type="button" class="aurelia-account-primary" data-auth-action="login">Fazer login</button>
        <button type="button" class="aurelia-account-secondary" data-auth-action="register">Criar conta</button>
      </div>
      <span class="aurelia-account-modal-note">Após entrar, você poderá continuar sua compra.</span>
    </div>
  `;
  document.body.appendChild(modal);
  const currentProduct = options.product || null;
  const quantity = Number(options.quantity) || 1;
  const variation = options.variation || {};
  const loginButton = modal.querySelector('[data-auth-action="login"]');
  if (loginButton) loginButton.focus();
  modal.querySelectorAll("[data-auth-action]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.authAction;

      if (currentProduct) {
        storageService.set(ACCOUNT_STORAGE_KEYS.pending, {
          type: "whatsapp",
          productId: currentProduct.id,
          quantity,
          variation,
          returnTo: `produto.html?id=${currentProduct.id}`
        });
      } else {
        storageService.remove(ACCOUNT_STORAGE_KEYS.pending);
      }

      window.location.href = action === "login" ? "conta/login.html" : "conta/cadastro.html";
    });
  });
  modal.querySelectorAll("[data-close-auth-modal]").forEach(element => {
    element.addEventListener("click", () => modal.remove());
  });
  modal.addEventListener("keydown", event => {
    if (event.key === "Escape") modal.remove();
  });
}

function initHomeAccountStatus() {
  const wrap = document.querySelector("[data-account-trigger-wrap]");
  if (!wrap) return;

  const trigger = wrap.querySelector("[data-account-trigger]");
  const rawUser = localStorage.getItem("aurelleAccountUser");
  const sessionState = localStorage.getItem("aurelleAccountSession");
  const user = rawUser ? (() => { try { return JSON.parse(rawUser); } catch (error) { return null; } })() : null;
  const session = sessionState && sessionState !== "active"
    ? (() => { try { return JSON.parse(sessionState); } catch (error) { return null; } })()
    : null;
  const isLogged = Boolean(user && user.name && (sessionState === "active" || session && (session.userId || session.email)));

  if (isLogged) {
    trigger.setAttribute("aria-label", "Acessar minha conta");
    trigger.addEventListener("click", () => {
      window.location.href = "/minha-conta";
    });
    return;
  }

  trigger.setAttribute("aria-label", "Entrar na minha conta");
  trigger.addEventListener("click", () => {
    window.location.href = "/login";
  });
}

function resumePendingWhatsAppAfterAuth() {
  if (!window.AureliaAccount || typeof window.AureliaAccount.resumePendingWhatsApp !== "function") return;
  const pending = storageService.get(ACCOUNT_STORAGE_KEYS.pending, null);
  if (!pending || !pending.productId) return;

  const currentUser = authService.getCurrentUser();
  if (!currentUser) return;

  setTimeout(() => {
    window.AureliaAccount.resumePendingWhatsApp();
  }, 150);
}

window.addEventListener("DOMContentLoaded", initHomeAccountStatus);
window.addEventListener("DOMContentLoaded", resumePendingWhatsAppAfterAuth);

window.AureliaAccount = {
  storageService,
  authService,
  userService,
  requestService,
  whatsappService: {
    generateMessage: buildWhatsAppMessage,
    openWhatsApp(message) {
      openWhatsAppUrl(message);
    },
    createForProduct(product, quantity = 1, variation = {}) {
      const currentUser = authService.getCurrentUser();
      if (!product) return null;
      const request = currentUser ? requestService.registerRequest({
        productId: product.id,
        productName: product.nome,
        image: product.img || "",
        price: Number(product.preco || 0),
        quantity,
        variation,
        notes: "WhatsApp aberto — solicitação registrada localmente"
      }) : null;
      const user = currentUser || null;
      const message = buildWhatsAppMessage(product, user, quantity, variation);
      openWhatsAppUrl(message);
      return { message, request };
    }
  },
  openProductWhatsApp(product, quantity = 1, variation = {}) {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      showWhatsAppAuthModal({ product, quantity, variation });
      return false;
    }
    this.whatsappService.createForProduct(product, quantity, variation);
    return true;
  },
  resumePendingWhatsApp() {
    const pending = storageService.get(ACCOUNT_STORAGE_KEYS.pending, null);
    if (!pending || !pending.productId) return false;
    const product = getProductById(pending.productId);
    if (!product) {
      storageService.remove(ACCOUNT_STORAGE_KEYS.pending);
      return false;
    }
    const currentUser = authService.getCurrentUser();
    const message = buildWhatsAppMessage(product, currentUser, pending.quantity || 1, pending.variation || {});
    if (currentUser) {
      requestService.registerRequest({
        productId: product.id,
        productName: product.nome,
        image: product.img || "",
        price: Number(product.preco || 0),
        quantity: pending.quantity || 1,
        variation: pending.variation || {}
      });
    }
    openWhatsAppUrl(message);
    storageService.remove(ACCOUNT_STORAGE_KEYS.pending);
    return true;
  }
};

function comprarPeloWhatsApp(id, quantity = 1, variation = {}) {
  const produto = getProductById(id);
  if (!produto) return;
  if (!window.AureliaAccount) {
    const message = buildWhatsAppMessage(produto, null, quantity, variation);
    openWhatsAppUrl(message);
    return;
  }
  window.AureliaAccount.openProductWhatsApp(produto, quantity, variation);
}

window.AureliaStorefront.buyOnWhatsApp = comprarPeloWhatsApp;


/* ---------------------------------------------------------
   BOTÃO COMPRA RÁPIDA
--------------------------------------------------------- */

for (const productList of [grid, featuredGrid]) {
  if (!productList) continue;

  productList.addEventListener("click", e => {
    if (e.target.closest(".card-detail-link, .card-title-link, .card-variation-link")) return;
    if (!e.target.closest(".card-actions, button, a")) {
      const cardLink = e.target.closest(".product-card-reveal")?.querySelector(".card-detail-link");
      if (cardLink) window.location.href = cardLink.href;
      return;
    }
    const botao = e.target.closest(".card-quick, .card-add-cart");

    if (!botao) return;

    if (botao.classList.contains("card-add-cart")) {
      adicionarAoCarrinho(botao.dataset.id, botao);
    } else {
      comprarPeloWhatsApp(botao.dataset.id);
    }
  });
}


/* ---------------------------------------------------------
   ABRIR CARRINHO
--------------------------------------------------------- */

function abrirCarrinho() {

  if (!cartPanel) return;


  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");

  if (cartOverlay) {
    cartOverlay.classList.add("show");
    cartOverlay.setAttribute("aria-hidden", "false");
  }

  document.body.classList.add(
    "cart-open"
  );

  if (cartButton) cartButton.setAttribute("aria-expanded", "true");

  renderCarrinho();
  cartClose.focus();

}


/* ---------------------------------------------------------
   FECHAR CARRINHO
--------------------------------------------------------- */

function fecharCarrinho() {

  if (!cartPanel) return;


  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");

  if (cartOverlay) {
    cartOverlay.classList.remove("show");
    cartOverlay.setAttribute("aria-hidden", "true");
  }

  document.body.classList.remove(
    "cart-open"
  );
  if (cartButton) {
    cartButton.setAttribute("aria-expanded", "false");
    cartButton.focus();
  }

}


/* ---------------------------------------------------------
   CLIQUE NA SACOLA
--------------------------------------------------------- */

if (cartButton) {

  cartButton.addEventListener(
    "click",
    abrirCarrinho
  );

}


/* ---------------------------------------------------------
   FECHAR
--------------------------------------------------------- */

if (cartClose) {

  cartClose.addEventListener(
    "click",
    fecharCarrinho
  );

}


if (cartOverlay) {

  cartOverlay.addEventListener(
    "click",
    fecharCarrinho
  );

}

document.addEventListener("keydown", event => {
  if (!cartPanel || !cartPanel.classList.contains("open")) return;
  if (event.key === "Escape") {
    fecharCarrinho();
    return;
  }
  if (event.key === "Tab") {
    const focusable = [...cartPanel.querySelectorAll('button:not([disabled]), a[href], input:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});


if (continueShopping) {

  continueShopping.addEventListener(
    "click",
    fecharCarrinho
  );

}


/* ---------------------------------------------------------
   QUANTIDADE / REMOVER
--------------------------------------------------------- */

if (cartItems) {

  cartItems.addEventListener(
    "click",
    e => {

      const botao =
        e.target.closest("button");


      if (!botao) return;


      const id = botao.dataset.id;
      if (!id) return;
      const key = botao.dataset.cartKey;


      const item =
        carrinho.find(
          item => key ? (item.key || String(item.id)) === key : String(item.id) === String(id)
        );


      if (!item) return;


      /* AUMENTAR */

      if (
        botao.classList.contains(
          "qty-plus"
        )
      ) {

        item.quantidade++;

      }


      /* DIMINUIR */

      if (
        botao.classList.contains(
          "qty-minus"
        )
      ) {

        item.quantidade--;


        if (item.quantidade <= 0) {

          carrinho =
            carrinho.filter(
              item => key ? (item.key || String(item.id)) !== key : String(item.id) !== String(id)
            );

        }

      }


      /* REMOVER */

      if (
        botao.classList.contains(
          "cart-remove"
        )
      ) {

        carrinho =
          carrinho.filter(
            item => key ? (item.key || String(item.id)) !== key : String(item.id) !== String(id)
          );

      }


      salvarCarrinho();

      renderCarrinho();

    }
  );

}


const checkoutBtn =
  document.getElementById(
    "checkoutBtn"
  );

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (carrinho.length === 0) return;

    if (!authService.isLoggedIn()) {
      showWhatsAppAuthModal();
      return;
    }

    const currentUser = authService.getCurrentUser();
    const itens = carrinho.map((item, index) => {
      const subtotal = item.preco * item.quantidade;
      const variation = Object.entries(item.variation || {}).map(([name, value]) => `${name}: ${value}`).join(", ");
      return [
        `${index + 1}. ${item.nome}${variation ? ` (${variation})` : ""}`,
        `   Quantidade: ${item.quantidade} x ${formatPrice(item.preco)}`,
        `   Subtotal: ${formatPrice(subtotal)}`
      ].join("\n");
    });

    const mensagem = [
      "Olá! Tudo bem? 😊",
      "",
      "*PEDIDO DE COMPRA — AURELLE*",
      "",
      `*Cliente:* ${currentUser.name}`,
      "",
      "*Itens do pedido:*",
      ...itens,
      "",
      `Produtos diferentes: ${carrinho.length}`,
      `Quantidade total: ${quantidadeCarrinho()} ${quantidadeCarrinho() === 1 ? "unidade" : "unidades"}`,
      `*Total do pedido: ${formatPrice(totalCarrinho())}*`,
      "",
      "Gostaria de confirmar a disponibilidade, as formas de pagamento e as opções de entrega.",
      "",
      "Aguardo o retorno. Obrigado(a)!"
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}


/* =========================================================
   INICIALIZAÇÃO DO CARRINHO
========================================================= */

renderCarrinho();

atualizarCartDot();