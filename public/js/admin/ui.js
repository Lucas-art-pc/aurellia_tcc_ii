(function () {
  "use strict";

  const titles = { dashboard: "Visão geral", products: "Produtos", add: "Adicionar produto", edit: "Editar produto", preview: "Visualização do produto", settings: "Configurações" };

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function productImageUrl(source) {
    const value = String(source == null ? "" : source);
    return value.startsWith("images/") ? `../${value}` : value;
  }

  function productsReturnUrl(value) {
    const requested = new URLSearchParams(value || "");
    const safe = new URLSearchParams();
    const searchQuery = requested.get("q");
    const status = requested.get("filterStatus");
    const category = requested.get("category");
    const publication = requested.get("filterPublication");
    const sort = requested.get("sort");
    if (searchQuery) safe.set("q", searchQuery);
    if (["true", "false"].includes(status)) safe.set("filterStatus", status);
    if (["aneis", "brincos", "colares", "pulseiras"].includes(category)) safe.set("category", category);
    if (["featured", "newArrival"].includes(publication)) safe.set("filterPublication", publication);
    if (["updated", "name", "price-asc", "price-desc"].includes(sort) && sort !== "updated") safe.set("sort", sort);
    const queryString = safe.toString();
    return `produtos.html${queryString ? `?${queryString}` : ""}`;
  }

  function loadAdminLayout() {
    const app = document.querySelector("[data-admin-page]");
    if (!app) return;
    const page = app.dataset.adminPage;
    const activeLinks = { dashboard: "dashboard", products: "products", add: "products", edit: "products", preview: "products", settings: "settings" };
    const active = activeLinks[page];
    const settings = window.AureliaStorage.readValue("aureliaAdminSettings", { adminName: "Administradora" });
    document.body.dataset.theme = settings.theme === "dark" ? "dark" : "light";
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = settings.theme === "dark" ? "#0b0b0d" : "#f5f0e6";
    app.insertAdjacentHTML("beforebegin", `
      <aside class="sidebar" id="sidebar">
        <a class="admin-brand" href="/dashboard"><span class="brand-mark">A</span><span class="brand-name">AURÉLIA</span></a>
        <div class="sidebar-group-label">VISÃO GERAL</div>
        <nav class="side-nav" aria-label="Navegação administrativa">
          <a class="${active === "dashboard" ? "current" : ""}" href="/dashboard"${active === "dashboard" ? ' aria-current="page"' : ""}>Dashboard</a>
          <div class="sidebar-group-label">CATÁLOGO</div>
          <a class="${active === "products" ? "current" : ""}" href="/produtos"${active === "products" ? ' aria-current="page"' : ""}>Produtos</a>
        </nav>
        <div class="sidebar-bottom"><button type="button" data-logout>Sair</button></div>
        <div class="sidebar-foot">AURÉLIA · ATELIER DIGITAL</div>
      </aside>
      <div class="admin-main">
        <header class="admin-header">
          <button class="menu-toggle" type="button" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded="false">☰</button>
          <div><span class="header-kicker">AURÉLIA · ADMINISTRAÇÃO</span><h1>${escapeHTML(titles[page] || "Painel")}</h1></div>
          <div class="header-actions"><a class="site-link" href="../index.html" target="_blank" rel="noopener">Ver site <span>↗</span></a><div class="admin-profile"><span class="profile-avatar">A</span><span><b>${escapeHTML(settings.adminName || "Administradora")}</b><small>Conta principal</small></span></div></div>
        </header>
        <main class="admin-content">${app.innerHTML}</main>
      </div>
      <div class="sidebar-scrim" data-menu-close></div>
      <div class="toast-region" aria-live="polite" aria-atomic="true"></div>
    `);
    app.remove();
    document.querySelector("[data-logout]").addEventListener("click", () => {
      if (window.confirm("Você deseja realmente sair?")) window.AureliaAuth.logout();
    });
    const toggle = document.querySelector(".menu-toggle");
    const sidebar = document.getElementById("sidebar");
    const mobileNavigation = window.matchMedia("(max-width: 760px)");
    sidebar.inert = mobileNavigation.matches;
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      sidebar.inert = mobileNavigation.matches && !open;
    });
    const closeMenu = restoreFocus => {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
      sidebar.inert = mobileNavigation.matches;
      if (restoreFocus) toggle.focus();
    };
    document.querySelector("[data-menu-close]").addEventListener("click", () => closeMenu(false));
    document.querySelector(".side-nav").addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && document.body.classList.contains("menu-open")) closeMenu(true);
    });
    const syncNavigation = event => {
      if (!event.matches) closeMenu(false);
      sidebar.inert = event.matches && !document.body.classList.contains("menu-open");
    };
    if (mobileNavigation.addEventListener) mobileNavigation.addEventListener("change", syncNavigation);
    else if (mobileNavigation.addListener) mobileNavigation.addListener(syncNavigation);
  }

  function toast(message, type) {
    const region = document.querySelector(".toast-region");
    if (!region) return;
    const item = document.createElement("div");
    item.className = `toast ${type || "success"}`;
    item.setAttribute("role", type === "error" ? "alert" : "status");
    item.textContent = message;
    region.append(item);
    window.setTimeout(() => item.remove(), 3600);
  }

  function handleError(error) {
    console.error(error);
    toast(error.message || "Ocorreu um erro inesperado.", "error");
  }

  window.AureliaUI = { loadAdminLayout, toast, handleError, escapeHTML, productImageUrl, productsReturnUrl };
}());
