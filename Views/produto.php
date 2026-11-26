<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Produto | Aurelle</title>
  <meta
    name="description"
    content="Conheça os detalhes das peças da coleção Aurelle." />
  <meta property="og:type" content="product" />
  <meta property="og:title" content="Produto | Aurelle" />
  <meta
    property="og:description"
    content="Conheça os detalhes das peças da coleção Aurelle." />
  <meta property="og:image" content="" />
  <meta property="og:url" content="" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Produto | Aurelle" />
  <meta
    name="twitter:description"
    content="Conheça os detalhes das peças da coleção Aurelle." />
  <meta name="twitter:image" content="" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
    rel="stylesheet" />
  <link
    rel="stylesheet"
    href="styles/styles.css?v=nav-current-contrast-20261022-1" />
</head>

<body data-product-page>
  <a class="skip-link" href="#productMain">Ir para o produto</a>
  <header id="nav" class="nav">
    <div class="nav-inner">
      <a href="index.html#home" class="brand"><span class="brand-mark">A</span><span class="brand-name">AURELLE</span></a>
      <nav id="mainMenu" class="nav-links" aria-label="Navegação principal">
        <a href="index.html#home">Início</a>
        <a href="aneis.html">Anéis</a>
        <a href="brincos.html">Brincos</a>
        <a href="colares.html">Colares</a>
        <a href="pulseiras.html">Pulseiras</a>
        <a href="index.html#destaques">Destaques</a><a href="index.html#contato">Contato</a>
      </nav>
      <div class="nav-actions">
        <div class="account-trigger" data-account-trigger-wrap>
          <button
            type="button"
            class="icon-btn account-btn"
            data-account-trigger
            aria-label="Entrar na minha conta">
            <svg class="account-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6.5 7a6.5 6.5 0 0 1 13 0"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <button
          class="icon-btn cart"
          type="button"
          aria-label="Abrir sacola"
          aria-controls="cartPanel"
          aria-expanded="false">
          <svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3.5 4.5h2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.2a1.6 1.6 0 0 0 1.6-1.3l1.4-6.8H6.2" />
            <circle cx="9.5" cy="19.5" r="1" />
            <circle cx="17.5" cy="19.5" r="1" />
          </svg>
          <span class="cart-dot" aria-live="polite">0</span>
        </button>
        <button
          id="burger"
          class="burger"
          type="button"
          aria-label="Abrir menu"
          aria-controls="mainMenu"
          aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <button
      class="mobile-menu-scrim"
      type="button"
      aria-label="Fechar menu"
      tabindex="-1"
      hidden></button>
  </header>

  <main id="productMain" class="product-page">
    <div id="productNotFound" class="product-not-found" hidden>
      <span class="eyebrow">— Peça indisponível</span>
      <h1>Não encontramos <em>este produto.</em></h1>
      <p>Ele pode ter sido removido ou não estar mais disponível.</p>
      <a class="btn btn-gold" href="/#produtos">Voltar à loja</a>
    </div>
    <div id="productContent" hidden>
      <nav class="product-breadcrumb" aria-label="Trilha de navegação">
        <a href="/">Início</a><span aria-hidden="true">/</span>
        <a id="productCategoryLink" href="/#categorias"></a><span aria-hidden="true">/</span>
        <span id="productBreadcrumbName" aria-current="page"></span>
      </nav>

      <section class="product-layout" aria-labelledby="productName">
        <div class="product-gallery">
          <div class="product-main-image-wrap">
            <img id="productMainImage" class="product-main-image" alt="" />
            <button
              id="productZoom"
              class="product-zoom"
              type="button"
              aria-label="Ampliar imagem do produto">
              Ampliar <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div
            id="productThumbnails"
            class="product-thumbnails"
            role="group"
            aria-label="Imagens do produto"></div>
        </div>

        <div class="product-info">
          <span id="productEyebrow" class="eyebrow"></span>
          <h1 id="productName"></h1>
          <p id="productCode" class="product-code"></p>
          <div class="product-price" id="productPrice"></div>
          <div id="productVariation" class="product-variation"></div>
          <div class="product-purchase-row">
            <div class="product-quantity">
              <span class="product-field-label">Quantidade</span>
              <div class="quantity-control">
                <button
                  id="quantityMinus"
                  type="button"
                  aria-label="Diminuir quantidade">
                  −
                </button>
                <input
                  id="productQuantity"
                  type="number"
                  min="1"
                  step="1"
                  value="1"
                  inputmode="numeric"
                  aria-label="Quantidade" />
                <button
                  id="quantityPlus"
                  type="button"
                  aria-label="Aumentar quantidade">
                  +
                </button>
              </div>
            </div>
            <button
              id="favoriteToggle"
              class="product-favorite"
              type="button"
              aria-pressed="false"
              aria-label="Adicionar aos favoritos">
              <span aria-hidden="true">♡</span><span>Favoritar</span>
            </button>
          </div>
          <button
            id="addProductToCart"
            class="btn btn-gold product-add-button"
            type="button">
            Adicionar à sacola <span aria-hidden="true">→</span>
          </button>
          <button
            id="buyProductWhatsApp"
            class="btn product-whatsapp-buy"
            type="button">
            Comprar pelo WhatsApp <span aria-hidden="true">↗</span>
          </button>
          <a
            id="productWhatsApp"
            class="product-contact-link"
            target="_blank"
            rel="noopener">Tire dúvidas pelo WhatsApp <span aria-hidden="true">↗</span></a>
          <p
            id="productActionFeedback"
            class="product-action-feedback"
            role="status"
            aria-live="polite"></p>
          <div class="product-assurances">
            <span>Compra e atendimento direto com a Aurélia</span>
          </div>
        </div>
      </section>

      <section class="product-details" aria-label="Informações do produto">
        <details id="descriptionPanel" class="product-detail-panel">
          <summary>Descrição <span aria-hidden="true">+</span></summary>
          <div id="productDescription" class="product-detail-content"></div>
        </details>
        <details id="specsPanel" class="product-detail-panel" hidden>
          <summary>Características <span aria-hidden="true">+</span></summary>
          <dl id="productSpecs" class="product-specs"></dl>
        </details>
        <details id="carePanel" class="product-detail-panel" hidden>
          <summary>
            Cuidados com a peça <span aria-hidden="true">+</span>
          </summary>
          <div id="productCare" class="product-detail-content"></div>
        </details>
      </section>

      <section
        id="relatedSection"
        class="related-products"
        aria-labelledby="relatedTitle"
        hidden>
        <div class="section-head">
          <span class="eyebrow">— Complete sua combinação</span>
          <h2 id="relatedTitle">Você também pode <em>gostar.</em></h2>
        </div>
        <div id="relatedProducts" class="grid-produtos"></div>
      </section>
    </div>
  </main>

  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="brand">
          <span class="brand-name">AURELLE</span>
        </a>
        <p class="footer-about">
          Explore as peças da coleção e escolha como quer continuar sua
          compra.
        </p>
      </div>
      <div>
        <h4>Explore</h4>
        <a href="index.html">Início</a>
        <a href="index.html#novidades">Novidades</a>
        <a href="historia.html">Nossa história</a>
        <a href="index.html#contato">Fale conosco</a>
      </div>
      <div>
        <h4>Atendimento</h4>
        <a href="index.html#contato">Fale conosco</a>
        <a href="https://wa.me/5518998183116" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Aurélia</span><span>Atendimento direto pelo WhatsApp.</span>
    </div>
  </footer>

  <div
    id="productLightbox"
    class="product-lightbox"
    role="dialog"
    aria-modal="true"
    aria-label="Imagem ampliada do produto"
    aria-hidden="true"
    hidden>
    <button
      id="lightboxClose"
      class="lightbox-close"
      type="button"
      aria-label="Fechar imagem ampliada">
      ×
    </button>
    <button
      id="lightboxPrevious"
      class="lightbox-arrow previous"
      type="button"
      aria-label="Imagem anterior">
      ←
    </button>
    <img id="lightboxImage" alt="" />
    <button
      id="lightboxNext"
      class="lightbox-arrow next"
      type="button"
      aria-label="Próxima imagem">
      →
    </button>
    <p id="lightboxCounter" class="lightbox-counter"></p>
  </div>

  <div class="cart-overlay" id="cartOverlay" aria-hidden="true"></div>
  <aside
    class="cart-panel"
    id="cartPanel"
    role="dialog"
    aria-modal="true"
    aria-labelledby="cartTitle"
    aria-hidden="true">
    <div class="cart-header">
      <div>
        <span class="eyebrow">— Sua seleção</span>
        <h2 id="cartTitle">Minha <em>sacola</em></h2>
      </div>
      <button class="cart-close" id="cartClose" aria-label="Fechar sacola">
        ×
      </button>
    </div>
    <div class="cart-items" id="cartItems"></div>
    <div class="cart-empty" id="cartEmpty">
      <p>Carrinho vazio</p>
      <button class="btn btn-gold" id="continueShopping">
        Continuar comprando
      </button>
    </div>
    <div class="cart-footer" id="cartFooter">
      <div class="cart-total">
        <span>Total</span><strong id="cartTotal">R$ 0,00</strong>
      </div>
      <button class="btn btn-gold full" id="checkoutBtn">
        Finalizar pelo WhatsApp →
      </button>
    </div>
  </aside>
  <script src="js/admin/storage.js?v=retire-ring-seed-product-20261106-1"></script>
  <script src="js/script.js?v=account-icon-dashboard-20261116-1"></script>
  <script src="js/produto.js?v=remove-alliances-20261103-6"></script>
</body>

</html>