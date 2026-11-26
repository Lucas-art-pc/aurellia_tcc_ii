(function () {
  "use strict";
  function init() {
    const product = window.AureliaStorage.getProduct(new URLSearchParams(window.location.search).get("id"));
    if (!product) {
      window.location.replace("produtos.html");
      return;
    }
    const esc = window.AureliaUI.escapeHTML;
    document.getElementById("previewName").textContent = product.name;
    document.getElementById("previewCategory").textContent = product.category;
    document.getElementById("previewModel").textContent = product.model || "—";
    document.getElementById("previewPrice").textContent = product.showPrice === false ? "Sob consulta" : window.AureliaFormat.currency(product.promotionalPrice || product.price);
    document.getElementById("previewDescription").textContent = product.description || product.shortDescription || "Sem descrição cadastrada.";
    document.getElementById("previewStatus").innerHTML = `<span class="status ${product.active ? "active" : "inactive"}">${product.active ? "Ativo" : "Inativo"}</span> ${product.featured ? '<span class="featured-label">✦ Em destaque</span>' : ""} ${product.newArrival ? '<span class="featured-label">✦ Novidade</span>' : ""}`;
    document.getElementById("previewSpecs").innerHTML = Object.entries(product.specs || {}).map(([key, value]) => `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join("") || "<p>Nenhuma especificação cadastrada.</p>";
    const returnUrl = window.AureliaUI.productsReturnUrl(new URLSearchParams(window.location.search).get("return"));
    document.querySelector('.page-intro a[href="produtos.html"]').href = returnUrl;
    const gallery = product.images || [];
    document.getElementById("previewMain").src = window.AureliaUI.productImageUrl(gallery[0] || "");
    document.getElementById("previewGallery").innerHTML = gallery.map((src, index) => {
      const imageUrl = window.AureliaUI.productImageUrl(src);
      return `<button type="button" class="${index === 0 ? "selected" : ""}" data-src="${esc(imageUrl)}" aria-label="Ver imagem ${index + 1}"><img src="${esc(imageUrl)}" alt=""></button>`;
    }).join("");
    document.getElementById("previewGallery").addEventListener("click", event => {
      const button = event.target.closest("[data-src]");
      if (!button) return;
      document.getElementById("previewMain").src = button.dataset.src;
      document.querySelectorAll("#previewGallery button").forEach(item => item.classList.toggle("selected", item === button));
    });
    document.getElementById("editPreview").href = `editar-produto.html?id=${encodeURIComponent(product.id)}&return=${encodeURIComponent(returnUrl.slice("produtos.html".length))}`;
    document.getElementById("openSite").href = `../index.html#produtos`;
  }
  window.AureliaPreview = { init };
}());
