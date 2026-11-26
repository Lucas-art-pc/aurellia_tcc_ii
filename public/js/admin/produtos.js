(function () {
  "use strict";
  let products = [];
  const categoryNames = { aneis: "Anéis", brincos: "Brincos", colares: "Colares", pulseiras: "Pulseiras" };

  function init() {
    products = window.AureliaStorage.getProducts();
    const params = new URLSearchParams(window.location.search);
    const requestedStatus = params.get("filterStatus") || (["true", "false"].includes(params.get("status")) ? params.get("status") : "all");
    if (["true", "false"].includes(requestedStatus)) document.getElementById("filterStatus").value = requestedStatus;
    if (["featured", "newArrival"].includes(params.get("filterPublication"))) {
      document.getElementById("filterPublication").value = params.get("filterPublication");
    }
    if (params.has("q")) document.getElementById("searchProducts").value = params.get("q");
    if (["aneis", "brincos", "colares", "pulseiras"].includes(params.get("category"))) document.getElementById("filterCategory").value = params.get("category");
    if (["updated", "name", "price-asc", "price-desc"].includes(params.get("sort"))) document.getElementById("sortProducts").value = params.get("sort");
    const notice = params.get("status");
    if (notice === "created") window.AureliaUI.toast("Produto adicionado com sucesso.");
    if (notice === "updated") window.AureliaUI.toast("Alterações salvas com sucesso.");
    ["searchProducts", "filterStatus", "filterCategory", "filterPublication", "sortProducts"].forEach(id => document.getElementById(id).addEventListener(id === "searchProducts" ? "input" : "change", () => {
      syncUrl();
      render();
    }));
    document.getElementById("clearProductFilters").addEventListener("click", clearFilters);
    document.getElementById("emptyClearFilters").addEventListener("click", clearFilters);
    document.getElementById("productsTable").addEventListener("click", onAction);
    document.addEventListener("click", closeOtherActionMenus);
    document.addEventListener("keydown", closeActionMenuOnEscape);
    window.addEventListener("resize", positionOpenActionMenus);
    window.addEventListener("scroll", positionOpenActionMenus, true);
    render();
    syncUrl();
  }

  function render() {
    const query = normalize(document.getElementById("searchProducts").value.trim());
    const status = document.getElementById("filterStatus").value;
    const category = document.getElementById("filterCategory").value;
    const publication = document.getElementById("filterPublication").value;
    const sort = document.getElementById("sortProducts").value;
    const visible = products.filter(product => {
      const searchable = [
        product.name, product.model, product.code, product.sku, product.description, product.shortDescription,
        categoryNames[product.category], product.category, ...Object.entries(product.specs || {}).flat()
      ].join(" ");
      return normalize(searchable).includes(query)
        && (status === "all" || String(product.active) === status)
        && (category === "all" || product.category === category)
        && (publication === "all" || Boolean(product[publication]));
    });
    visible.sort((a, b) => {
      if (sort === "name") return normalize(a.name).localeCompare(normalize(b.name), "pt-BR");
      if (sort === "price-asc") return Number(a.promotionalPrice || a.price) - Number(b.promotionalPrice || b.price);
      if (sort === "price-desc") return Number(b.promotionalPrice || b.price) - Number(a.promotionalPrice || a.price);
      return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
    });
    const body = document.querySelector("#productsTable tbody");
    body.innerHTML = visible.map(product => {
      const id = window.AureliaUI.escapeHTML(product.id);
      const name = window.AureliaUI.escapeHTML(product.name);
      const image = window.AureliaUI.escapeHTML(window.AureliaUI.productImageUrl(product.images && product.images[0]));
      const publicationLabels = [
        product.featured ? '<span class="featured-label">✦ Em destaque</span>' : "",
        product.newArrival ? '<span class="featured-label">✦ Novidade</span>' : ""
      ].filter(Boolean).join("");
      return `<tr>
        <td data-label="Produto"><div class="product-cell"><img src="${image}" alt=""><div class="product-name"><b>${name}</b>${publicationLabels ? `<div class="product-publication-labels">${publicationLabels}</div>` : ""}</div></div></td>
        <td data-label="Categoria">${categoryNames[product.category] || window.AureliaUI.escapeHTML(product.category || "—")}</td>
        <td data-label="Preço">${product.showPrice === false ? "Sob consulta" : window.AureliaFormat.currency(product.promotionalPrice || product.price)}</td>
        <td data-label="Status"><span class="status ${product.active ? "active" : "inactive"}">${product.active ? "Ativo" : "Inativo"}</span></td>
        <td data-label="Ações"><div class="row-actions">
          <a class="edit-action" href="editar-produto.html?id=${encodeURIComponent(product.id)}">Editar</a>
          <details class="row-action-menu">
            <summary aria-label="Mais ações para ${name}">Mais</summary>
            <div class="row-action-options">
              <a href="visualizacao-produto.html?id=${encodeURIComponent(product.id)}&return=${encodeURIComponent(window.location.search)}">Visualizar produto</a>
              <button type="button" data-action="toggle" data-id="${id}">${product.active ? "Desativar produto" : "Ativar produto"}</button>
              <button type="button" data-action="featured" data-id="${id}">${product.featured ? "Remover dos destaques" : "Adicionar aos destaques"}</button>
              <button type="button" data-action="newArrival" data-id="${id}">${product.newArrival ? "Remover das novidades" : "Adicionar às novidades"}</button>
              <button type="button" class="delete-action" data-action="delete" data-id="${id}">Excluir produto</button>
            </div>
          </details>
        </div></td>
      </tr>`;
    }).join("");
    const empty = visible.length === 0;
    const hasFilters = Boolean(query) || status !== "all" || category !== "all" || publication !== "all" || sort !== "updated";
    document.getElementById("emptyProducts").hidden = !empty;
    document.getElementById("tableWrap").hidden = visible.length === 0;
    document.getElementById("productCount").textContent = `${visible.length} ${visible.length === 1 ? "produto" : "produtos"}`;
    document.getElementById("clearProductFilters").hidden = !hasFilters;
    document.getElementById("emptyProductsTitle").textContent = products.length === 0 ? "Nenhum produto cadastrado" : "Nenhum produto encontrado";
    document.getElementById("emptyProductsMessage").textContent = products.length === 0
      ? "Cadastre sua primeira peça para começar a montar o catálogo da loja."
      : "Tente outro termo de busca ou ajuste os filtros selecionados.";
    document.getElementById("emptyClearFilters").hidden = !hasFilters || products.length === 0;
    document.getElementById("emptyAddProduct").hidden = products.length > 0;
    const returnState = encodeURIComponent(window.location.search);
    document.querySelectorAll('a[href="adicionar-produto.html"]').forEach(link => {
      link.href = `adicionar-produto.html?return=${returnState}`;
    });
    document.querySelectorAll('.row-actions .edit-action').forEach(link => {
      const productId = new URL(link.href).searchParams.get("id");
      link.href = `editar-produto.html?id=${encodeURIComponent(productId)}&return=${returnState}`;
    });
    document.querySelectorAll('.row-action-options a').forEach(link => {
      const productId = new URL(link.href).searchParams.get("id");
      link.href = `visualizacao-produto.html?id=${encodeURIComponent(productId)}&return=${returnState}`;
    });
  }

  function clearFilters() {
    document.getElementById("searchProducts").value = "";
    document.getElementById("filterStatus").value = "all";
    document.getElementById("filterCategory").value = "all";
    document.getElementById("filterPublication").value = "all";
    document.getElementById("sortProducts").value = "updated";
    syncUrl();
    render();
  }

  function syncUrl() {
    const params = new URLSearchParams();
    const query = document.getElementById("searchProducts").value.trim();
    const status = document.getElementById("filterStatus").value;
    const category = document.getElementById("filterCategory").value;
    const publication = document.getElementById("filterPublication").value;
    const sort = document.getElementById("sortProducts").value;
    if (query) params.set("q", query);
    if (status !== "all") params.set("filterStatus", status);
    if (category !== "all") params.set("category", category);
    if (publication !== "all") params.set("filterPublication", publication);
    if (sort !== "updated") params.set("sort", sort);
    const search = params.toString();
    const nextUrl = `${window.location.pathname}${search ? `?${search}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  }

  function closeOtherActionMenus(event) {
    const activeMenu = event.target.closest(".row-action-menu");
    document.querySelectorAll(".row-action-menu[open]").forEach(menu => {
      if (menu !== activeMenu) menu.open = false;
    });
    if (activeMenu) {
      const options = activeMenu.querySelector(".row-action-options");
      if (options) options.style.visibility = "hidden";
      window.requestAnimationFrame(() => {
        if (activeMenu.isConnected && activeMenu.open) positionActionMenu(activeMenu);
      });
    }
  }

  function positionOpenActionMenus() {
    document.querySelectorAll(".row-action-menu[open]").forEach(positionActionMenu);
  }

  function positionActionMenu(menu) {
    const summary = menu.querySelector("summary");
    const options = menu.querySelector(".row-action-options");
    if (!summary || !options) return;

    const anchor = summary.getBoundingClientRect();
    const popup = options.getBoundingClientRect();
    const gap = 6;
    const edge = 8;
    const spaceBelow = window.innerHeight - anchor.bottom - edge;
    const spaceAbove = anchor.top - edge;
    const opensUp = popup.height > spaceBelow && spaceAbove > spaceBelow;
    const top = opensUp
      ? Math.max(edge, anchor.top - popup.height - gap)
      : Math.min(anchor.bottom + gap, window.innerHeight - popup.height - edge);
    const left = Math.max(edge, Math.min(
      anchor.right - popup.width,
      window.innerWidth - popup.width - edge
    ));

    options.style.left = `${left}px`;
    options.style.top = `${top}px`;
    options.style.visibility = "visible";
  }

  function closeActionMenuOnEscape(event) {
    if (event.key !== "Escape") return;
    const openMenu = document.querySelector(".row-action-menu[open]");
    if (!openMenu) return;
    openMenu.open = false;
    openMenu.querySelector("summary").focus();
  }

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
  }

  function onAction(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    try {
      const product = window.AureliaStorage.getProduct(button.dataset.id);
      if (!product) throw new Error("Produto não encontrado.");
      if (button.dataset.action === "delete") {
        if (!window.confirm(`Excluir "${product.name}"? Esta ação não pode ser desfeita.`)) return;
        window.AureliaStorage.deleteProduct(product.id);
        window.AureliaUI.toast("Produto excluído.");
      } else if (button.dataset.action === "toggle") {
        window.AureliaStorage.toggleProductStatus(product.id);
        window.AureliaUI.toast(product.active ? "Produto desativado." : "Produto ativado.");
      } else if (button.dataset.action === "featured") {
        window.AureliaStorage.updateProduct(product.id, { featured: !product.featured });
        window.AureliaUI.toast(product.featured ? "Produto removido dos destaques." : "Produto adicionado aos destaques.");
      } else if (button.dataset.action === "newArrival") {
        window.AureliaStorage.updateProduct(product.id, { newArrival: !product.newArrival });
        window.AureliaUI.toast(product.newArrival ? "Produto removido das novidades." : "Produto adicionado às novidades.");
      }
      products = window.AureliaStorage.getProducts();
      render();
    } catch (error) { window.AureliaUI.handleError(error); }
  }
  window.AureliaProductsPage = { init };
}());
