(function () {
  "use strict";
  function init() {
    const products = window.AureliaStorage.getProducts();
    document.getElementById("statTotal").textContent = products.length;
    const activeProducts = products.filter(item => item.active).length;
    const inactiveProducts = products.length - activeProducts;
    document.getElementById("statActive").textContent = activeProducts;
    document.getElementById("statInactive").textContent = inactiveProducts;
    document.getElementById("statFeatured").textContent = products.filter(item => item.featured).length;
    document.getElementById("statNewArrivals").textContent = products.filter(item => item.newArrival).length;
    document.getElementById("inactiveNotice").hidden = inactiveProducts === 0;
    document.getElementById("inactiveNoticeCount").textContent = inactiveProducts;
    const recent = products.slice().sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)).slice(0, 5);
    const tbody = document.getElementById("recentProducts");
    tbody.innerHTML = recent.map(product => {
      const id = encodeURIComponent(product.id);
      const name = window.AureliaUI.escapeHTML(product.name);
      const image = window.AureliaUI.escapeHTML(window.AureliaUI.productImageUrl(product.images && product.images[0]));
      return `<tr><td data-label="Produto"><div class="product-cell"><img src="${image}" alt=""><b>${name}</b></div></td><td data-label="Preço">${product.showPrice === false ? "Sob consulta" : window.AureliaFormat.currency(product.promotionalPrice || product.price)}</td><td data-label="Status"><span class="status ${product.active ? "active" : "inactive"}">${product.active ? "Ativo" : "Inativo"}</span></td><td data-label="Atualizado">${window.AureliaFormat.relative(product.updatedAt || product.createdAt)}</td><td data-label="Ações"><div class="row-actions"><a class="edit-action" href="/editar-produto?id=${id}" aria-label="Editar ${name}">Editar</a><a href="/visualizar-produto?id=${id}">Visualizar</a></div></td></tr>`;
    }).join("");
    document.getElementById("recentProductsWrap").hidden = recent.length === 0;
    document.getElementById("recentProductsEmpty").hidden = recent.length > 0;
  }
  window.AureliaDashboard = { init };
}());
