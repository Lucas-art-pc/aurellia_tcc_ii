(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const html = value => window.AureliaStorefront.escapeHTML(String(value ?? ""));
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const content = byId("productContent");
  const notFound = byId("productNotFound");
  const images = [];
  let product;
  let imageIndex = 0;
  let imageChangeTimer = 0;
  let selectedVariation = null;
  let lightboxReturnFocus = null;

  function showNotFound(message) {
    notFound.hidden = false;
    notFound.querySelector("p").textContent = message || "Ele pode ter sido removido ou não estar mais disponível.";
    content.hidden = true;
  }

  function readFavorites() {
    const raw = localStorage.getItem("aureliaFavorites");
    const favorites = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(favorites) || favorites.some(value => typeof value !== "string")) {
      throw new Error("A lista de favoritos salva está inválida.");
    }
    return favorites;
  }

  function refreshFavoriteState() {
    try {
      updateFavoriteButton(readFavorites().includes(String(product.id)));
    } catch (error) {
      console.error("Não foi possível ler os favoritos salvos.", error);
      showFeedback("Não foi possível carregar o estado dos favoritos.", true);
    }
  }

  function updateFavoriteButton(isFavorite) {
    const button = byId("favoriteToggle");
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute("aria-label", isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos");
    button.querySelector("span[aria-hidden]").textContent = isFavorite ? "♥" : "♡";
    button.querySelector("span:not([aria-hidden])").textContent = isFavorite ? "Favoritado" : "Favoritar";
  }

  byId("favoriteToggle").addEventListener("click", () => {
    try {
      const favorites = readFavorites();
      const productKey = String(product.id);
      const index = favorites.indexOf(productKey);
      if (index >= 0) favorites.splice(index, 1);
      else favorites.push(productKey);
      localStorage.setItem("aureliaFavorites", JSON.stringify(favorites));
      updateFavoriteButton(index < 0);
      showFeedback(index < 0 ? "Produto adicionado aos favoritos." : "Produto removido dos favoritos.");
    } catch (error) {
      console.error("Não foi possível atualizar os favoritos.", error);
      showFeedback("Não foi possível salvar os favoritos neste navegador.", true);
    }
  });

  function displayProduct(item) {
    product = item;
    const name = item.name || "Produto Aurélia";
    const category = item.category || "";
    const categoryLabel = window.AureliaStorefront.categoryName(category) || "Coleção";
    const categoryFile = ({
      aneis: "aneis.html",
      brincos: "brincos.html",
      colares: "colares.html",
      pulseiras: "pulseiras.html"
    })[category] || "index.html#produtos";
    const productImages = Array.isArray(item.images) ? item.images.filter(image => typeof image === "string" && image) : [];
    images.push(...productImages);

    document.title = `${name} | Aurélia`;
    const shareDescription = item.description || item.shortDescription || `Conheça ${name} na coleção Aurélia.`;
    document.querySelector('meta[name="description"]').content = shareDescription.slice(0, 160);
    document.querySelector('meta[property="og:title"]').content = `${name} | Aurélia`;
    document.querySelector('meta[property="og:description"]').content = shareDescription.slice(0, 200);
    document.querySelector('meta[property="og:url"]').content = window.location.href;
    document.querySelector('meta[name="twitter:title"]').content = `${name} | Aurélia`;
    document.querySelector('meta[name="twitter:description"]').content = shareDescription.slice(0, 200);
    if (images[0] && /^https?:\/\//i.test(images[0])) {
      document.querySelector('meta[property="og:image"]').content = images[0];
      document.querySelector('meta[name="twitter:image"]').content = images[0];
    }

    byId("productCategoryLink").href = `${categoryFile}#categoryProducts`;
    byId("productCategoryLink").textContent = categoryLabel;
    const categoryPath = new URL(categoryFile, window.location.href).pathname;
    document.querySelectorAll("#mainMenu a[aria-current='page']").forEach(link => {
      link.removeAttribute("aria-current");
    });
    const currentCategoryLink = [...document.querySelectorAll("#mainMenu a")]
      .find(link => new URL(link.href, window.location.href).pathname === categoryPath);
    if (currentCategoryLink) currentCategoryLink.setAttribute("aria-current", "page");
    byId("productBreadcrumbName").textContent = name;
    byId("productEyebrow").textContent = `— ${categoryLabel}`;
    byId("productName").textContent = name;
    byId("productCode").textContent = item.code || item.sku || `Ref. ${item.id}`;
    const priceContainer = byId("productPrice");
    const price = Number(item.price);
    const promotionalPrice = Number(item.promotionalPrice);
    const hasPromotion = Number.isFinite(price) && price > 0
      && Number.isFinite(promotionalPrice) && promotionalPrice > 0 && promotionalPrice < price;
    const shouldShowPrice = item.showPrice !== false && !item.consultation && Number.isFinite(price) && price > 0;
    if (shouldShowPrice) {
      const currentPrice = hasPromotion ? promotionalPrice : price;
      priceContainer.innerHTML = `<strong>${html(window.AureliaStorefront.formatPrice(currentPrice))}</strong>${hasPromotion ? `<s>${html(window.AureliaStorefront.formatPrice(price))}</s><span class="product-discount">-${Math.round((price - promotionalPrice) / price * 100)}%</span>` : ""}`;
    } else {
      priceContainer.textContent = "Sob consulta";
      byId("productQuantity").closest(".product-quantity").hidden = true;
      byId("addProductToCart").hidden = true;
      byId("productWhatsApp").classList.add("product-contact-primary");
    }

    renderGallery(name);
    renderVariation(item.variation);
    renderDetails(item);
    renderRelated(item);
    refreshFavoriteState();
    const message = `Olá! Tenho interesse no produto ${name} (${item.id}).`;
    byId("productWhatsApp").href = `https://wa.me/5518998183116?text=${encodeURIComponent(message)}`;
    content.hidden = false;
    content.classList.add("product-content-ready");
  }

  function renderGallery(name) {
    const mainImage = byId("productMainImage");
    const wrap = mainImage.parentElement;
    const zoom = byId("productZoom");
    if (!images.length) {
      mainImage.hidden = true;
      zoom.hidden = true;
      const placeholder = document.createElement("p");
      placeholder.className = "product-image-placeholder";
      placeholder.textContent = "Nenhuma imagem cadastrada para este produto.";
      wrap.prepend(placeholder);
      return;
    }
    mainImage.src = images[0];
    mainImage.alt = name;
    mainImage.hidden = false;
    window.AureliaStorefront.prepareImageLoading(mainImage);
    zoom.hidden = false;
    renderThumbnails(name);
  }

  function renderThumbnails(name) {
    const container = byId("productThumbnails");
    container.hidden = images.length < 2;
    if (images.length < 2) return;
    container.innerHTML = images.map((image, index) => `
      <button class="product-thumbnail${index === imageIndex ? " active" : ""}" type="button" data-image-index="${index}" aria-label="Exibir imagem ${index + 1} de ${images.length}" aria-pressed="${index === imageIndex}">
        <img src="${html(image)}" alt="${html(name)} — imagem ${index + 1}" loading="lazy">
      </button>`).join("");
    window.AureliaStorefront.prepareImageLoading(container);
    container.addEventListener("click", event => {
      const button = event.target.closest("[data-image-index]");
      if (button) setImage(Number(button.dataset.imageIndex));
    });
  }

  function setImage(index) {
    if (!images.length) return;
    imageIndex = (index + images.length) % images.length;
    const mainImage = byId("productMainImage");
    window.clearTimeout(imageChangeTimer);
    mainImage.classList.add("changing");
    imageChangeTimer = window.setTimeout(() => {
      mainImage.src = images[imageIndex];
      window.AureliaStorefront.prepareImageLoading(mainImage);
      mainImage.classList.remove("changing");
    }, 130);
    byId("productThumbnails").querySelectorAll(".product-thumbnail").forEach((button, buttonIndex) => {
      const active = buttonIndex === imageIndex;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (!byId("productLightbox").hidden) updateLightboxImage();
  }

  function renderVariation(variation) {
    const container = byId("productVariation");
    const options = variation && Array.isArray(variation.options) ? variation.options.filter(value => String(value).trim()) : [];
    if (!options.length) return;
    const label = variation.name || "Opção";
    const unavailable = new Set(Array.isArray(variation.unavailableOptions) ? variation.unavailableOptions.map(String) : []);
    container.innerHTML = `<span class="product-field-label">${html(label)}${variation.required ? " *" : ""}</span><div class="variation-options" role="group" aria-label="${html(label)}">${options.map(option => {
      const disabled = unavailable.has(String(option));
      return `<button type="button" class="variation-option" data-variation-value="${html(option)}" aria-pressed="false"${disabled ? " disabled aria-disabled=\"true\"" : ""}>${html(option)}${disabled ? `<span class="unavailable-label">Indisponível</span>` : ""}</button>`;
    }).join("")}</div>${variation.required ? `<small class="variation-hint">Selecione uma opção para continuar.</small>` : ""}`;
    container.addEventListener("click", event => {
      const button = event.target.closest("[data-variation-value]");
      if (!button || button.disabled) return;
      selectedVariation = { [label]: button.dataset.variationValue };
      container.querySelectorAll(".variation-option").forEach(option => {
        const selected = option === button;
        option.classList.toggle("selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      container.classList.remove("invalid");
      const hint = container.querySelector(".variation-hint");
      if (hint) hint.textContent = `Selecionado: ${button.dataset.variationValue}`;
    });
  }

  function renderDetails(item) {
    const description = item.description || item.shortDescription || "";
    byId("descriptionPanel").hidden = !description;
    byId("productDescription").textContent = description;
    const specs = item.specs && typeof item.specs === "object" ? Object.entries(item.specs).filter(([, value]) => value != null && String(value).trim()) : [];
    if (specs.length) {
      byId("specsPanel").hidden = false;
      byId("productSpecs").innerHTML = specs.map(([label, value]) => `<div><dt>${html(label)}</dt><dd>${html(value)}</dd></div>`).join("");
    }
    if (item.careInstructions) {
      byId("carePanel").hidden = false;
      byId("productCare").textContent = item.careInstructions;
    }
  }

  function renderRelated(item) {
    const available = window.AureliaStorefront.getProducts().filter(candidate => String(candidate.id) !== String(item.id));
    const sameCategory = available.filter(candidate => candidate.cat === item.category);
    const products = [...sameCategory, ...available.filter(candidate => candidate.cat !== item.category)].slice(0, 4);
    if (!products.length) return;
    byId("relatedProducts").innerHTML = products.map((candidate, index) =>
      window.AureliaStorefront.renderProductCard(candidate, false, index)
    ).join("");
    byId("relatedSection").hidden = false;
    window.AureliaStorefront.observeRevealElements(byId("relatedProducts"));
    window.AureliaStorefront.prepareImageLoading(byId("relatedProducts"));
    byId("relatedProducts").addEventListener("click", event => {
      if (event.target.closest(".card-variation-link")) return;
      if (!event.target.closest(".card-actions, button, a")) {
        const cardLink = event.target.closest(".product-card-reveal")?.querySelector(".card-detail-link");
        if (cardLink) window.location.href = cardLink.href;
        return;
      }
      const button = event.target.closest(".card-add-cart, .card-quick");
      if (!button) return;
      event.preventDefault();
      if (button.classList.contains("card-add-cart")) {
        window.AureliaCart.addProduct(button.dataset.id, 1);
      } else {
        window.AureliaStorefront.buyOnWhatsApp(button.dataset.id);
      }
    });
  }

  function showFeedback(message, invalid = false) {
    const feedback = byId("productActionFeedback");
    feedback.textContent = message;
    feedback.classList.toggle("error", invalid);
  }

  function validatePurchaseSelection() {
    const variation = product.variation;
    if (variation && variation.required && !selectedVariation) {
      byId("productVariation").classList.add("invalid");
      showFeedback("Selecione uma opção disponível para continuar.", true);
      byId("productVariation").querySelector(".variation-option:not(:disabled)")?.focus();
      return null;
    }
    const quantityField = byId("productQuantity");
    const quantity = quantityField.closest(".product-quantity").hidden
      ? 1
      : Number(quantityField.value);
    if (!Number.isInteger(quantity) || quantity < 1) {
      showFeedback("Informe uma quantidade válida.", true);
      quantityField.focus();
      return null;
    }
    return quantity;
  }

  byId("buyProductWhatsApp").addEventListener("click", () => {
    const quantity = validatePurchaseSelection();
    if (quantity === null) return;
    window.AureliaStorefront.buyOnWhatsApp(product.id, quantity, selectedVariation || {});
  });

  byId("quantityMinus").addEventListener("click", () => {
    const field = byId("productQuantity");
    field.value = String(Math.max(1, (Number(field.value) || 1) - 1));
  });
  byId("quantityPlus").addEventListener("click", () => {
    const field = byId("productQuantity");
    field.value = String(Math.max(1, Number(field.value) || 1) + 1);
  });
  byId("productQuantity").addEventListener("change", event => {
    const value = Number(event.target.value);
    event.target.value = String(Number.isInteger(value) && value > 0 ? value : 1);
  });
  byId("addProductToCart").addEventListener("click", () => {
    const quantity = validatePurchaseSelection();
    if (quantity === null) return;
    try {
      window.AureliaCart.addProduct(product.id, quantity, selectedVariation || {});
      showFeedback("Produto adicionado à sacola.");
    } catch (error) {
      console.error("Não foi possível adicionar o produto à sacola.", error);
      showFeedback(error.message || "Não foi possível adicionar o produto à sacola.", true);
    }
  });

  function updateLightboxImage() {
    byId("lightboxImage").src = images[imageIndex];
    byId("lightboxImage").alt = byId("productMainImage").alt;
    byId("lightboxCounter").textContent = `${imageIndex + 1} / ${images.length}`;
    byId("lightboxPrevious").hidden = images.length < 2;
    byId("lightboxNext").hidden = images.length < 2;
  }

  function openLightbox() {
    if (!images.length) return;
    const lightbox = byId("productLightbox");
    lightboxReturnFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add("product-lightbox-open");
    updateLightboxImage();
    requestAnimationFrame(() => lightbox.classList.add("open"));
    byId("lightboxClose").focus();
  }

  function closeLightbox() {
    const lightbox = byId("productLightbox");
    lightbox.classList.remove("open");
    window.setTimeout(() => {
      lightbox.hidden = true;
      document.body.classList.remove("product-lightbox-open");
      if (lightboxReturnFocus && lightboxReturnFocus.focus) lightboxReturnFocus.focus();
    }, 220);
  }

  byId("productZoom").addEventListener("click", openLightbox);
  byId("lightboxClose").addEventListener("click", closeLightbox);
  byId("lightboxPrevious").addEventListener("click", () => setImage(imageIndex - 1));
  byId("lightboxNext").addEventListener("click", () => setImage(imageIndex + 1));
  byId("productLightbox").addEventListener("click", event => {
    if (event.target === byId("productLightbox")) closeLightbox();
  });
  let touchStartX = 0;
  byId("productLightbox").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  byId("productLightbox").addEventListener("touchend", event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45 && images.length > 1) setImage(imageIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener("keydown", event => {
    if (byId("productLightbox").hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowRight") setImage(imageIndex + 1);
    else if (event.key === "ArrowLeft") setImage(imageIndex - 1);
    else if (event.key === "Tab") {
      const controls = [...byId("productLightbox").querySelectorAll("button:not([hidden])")];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  if (!productId) {
    showNotFound("Não recebemos o identificador deste produto.");
  } else {
    try {
      const matchingProduct = window.AureliaStorage.getProduct(productId);
      if (!matchingProduct || matchingProduct.active === false || !window.AureliaStorage.hasLocalImagesProduct(matchingProduct)) showNotFound();
      else displayProduct(matchingProduct);
    } catch (error) {
      console.error("Não foi possível carregar os dados do produto.", error);
      showNotFound("Não foi possível carregar os dados salvos neste navegador.");
    }
  }
})();
