<?php
// Espera receber $produto (?Products), vindo de selecionaProduto($id)
$produto = $produto ?? null;

if (!$produto) {
  http_response_code(404);
} else {
  $e = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8');
  $moeda = fn($v) => 'R$&nbsp;' . number_format((float) $v, 2, ',', '.');
  // campos opcionais: só aparecem se a classe Products tiver o getter
  $campo = fn(string $getter) => method_exists($produto, $getter) ? trim((string) $produto->$getter()) : '';

  $id        = (int) $produto->getId();
  $nome      = (string) $produto->getNome();
  $categoria = (string) $produto->getCategoria();
  $descricao = $campo('getDescricao');
  $codigo    = $campo('getCodigo');
  $material  = $campo('getMaterial');
  $cuidados  = $campo('getCuidados');

  $mostrarPreco = $produto->isExibirPreco() && !$produto->isSobConsulta();
  $precoJs = '';
  if ($mostrarPreco) {
    $valor = $produto->isEmPromocao() ? $produto->getPrecoPromocional() : $produto->getPreco();
    $precoJs = number_format((float) $valor, 2, '.', '');
  }

  $imagem = (string) $produto->getImagem();
  if ($imagem !== '' && !preg_match('#^(https?://|data:)#', $imagem)) {
    $imagem = str_contains($imagem, '/')
      ? '/' . ltrim($imagem, '/')
      : '/uploads/produtos/' . $imagem;
  }
}

require_once __DIR__ . "/Layout/header.php";
?>

  <main id="productMain" class="product-page">
    <?php if (!$produto): ?>
    <div id="productNotFound" class="product-not-found">
      <span class="eyebrow">— Peça indisponível</span>
      <h1>Não encontramos <em>este produto.</em></h1>
      <p>Ele pode ter sido removido ou não estar mais disponível.</p>
      <a class="btn btn-gold" href="/#produtos">Voltar à loja</a>
    </div>
    <?php else: ?>
    <div
      id="productContent"
      data-id="<?= $id ?>"
      data-nome="<?= $e($nome) ?>"
      data-preco="<?= $precoJs ?>">
      <nav class="product-breadcrumb" aria-label="Trilha de navegação">
        <a href="/">Início</a><span aria-hidden="true">/</span>
        <a id="productCategoryLink" href="/#categorias"><?= $e($categoria) ?></a><span aria-hidden="true">/</span>
        <span id="productBreadcrumbName" aria-current="page"><?= $e($nome) ?></span>
      </nav>

      <section class="product-layout" aria-labelledby="productName">
        <div class="product-gallery">
          <div class="product-main-image-wrap">
            <img id="productMainImage" class="product-main-image" src="<?= $e($imagem) ?>" alt="<?= $e($nome) ?>" />
            <button
              id="productZoom"
              class="product-zoom"
              type="button"
              aria-label="Ampliar imagem do produto">
              Ampliar <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div class="product-info">
          <span id="productEyebrow" class="eyebrow">— <?= $e($categoria) ?></span>
          <h1 id="productName"><?= $e($nome) ?></h1>
          <?php if ($codigo !== ''): ?>
            <p id="productCode" class="product-code">Código: <?= $e($codigo) ?></p>
          <?php endif; ?>
          <div class="product-price" id="productPrice">
            <?php if ($produto->isSobConsulta()): ?>
              <b>Sob consulta</b>
            <?php elseif ($mostrarPreco && $produto->isEmPromocao()): ?>
              <b><?= $moeda($produto->getPrecoPromocional()) ?></b>
              <s><?= $moeda($produto->getPreco()) ?></s>
            <?php elseif ($mostrarPreco): ?>
              <b><?= $moeda($produto->getPreco()) ?></b>
            <?php endif; ?>
          </div>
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
          <?php if ($mostrarPreco): ?>
            <button
              id="addProductToCart"
              class="btn btn-gold product-add-button"
              type="button">
              Adicionar à sacola <span aria-hidden="true">→</span>
            </button>
            <!-- acionado pelo produto-pagina.js; usa o mesmo carrinho da listagem -->
            <button
              id="cartProxy"
              class="card-add-cart"
              type="button"
              data-id="<?= $id ?>"
              data-nome="<?= $e($nome) ?>"
              data-preco="<?= $precoJs ?>"
              data-imagem="<?= $e($imagem) ?>"
              hidden></button>
          <?php endif; ?>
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
        <?php if ($descricao !== ''): ?>
          <details id="descriptionPanel" class="product-detail-panel" open>
            <summary>Descrição <span aria-hidden="true">+</span></summary>
            <div id="productDescription" class="product-detail-content"><?= nl2br($e($descricao)) ?></div>
          </details>
        <?php endif; ?>
        <?php if ($material !== ''): ?>
          <details id="specsPanel" class="product-detail-panel">
            <summary>Características <span aria-hidden="true">+</span></summary>
            <dl id="productSpecs" class="product-specs">
              <dt>Material</dt>
              <dd><?= $e($material) ?></dd>
            </dl>
          </details>
        <?php endif; ?>
        <?php if ($cuidados !== ''): ?>
          <details id="carePanel" class="product-detail-panel">
            <summary>
              Cuidados com a peça <span aria-hidden="true">+</span>
            </summary>
            <div id="productCare" class="product-detail-content"><?= nl2br($e($cuidados)) ?></div>
          </details>
        <?php endif; ?>
      </section>

    </div>
    <?php endif; ?>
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
    <img id="lightboxImage" alt="" />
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
  <script src="/js/admin/storage.js?v=retire-ring-seed-product-20261106-1"></script>
  <script src="/js/script.js?v=account-icon-dashboard-20261116-1"></script>
  <script src="/js/produto-pagina.js"></script>
</body>

</html>