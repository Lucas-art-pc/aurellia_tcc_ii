<?php require_once __DIR__ . "/Layout/header.php" ?>
<main class="category-page-main">
  <nav class="breadcrumbs" aria-label="Caminho da página">
    <a href="index.html#home">Início</a>
    <span aria-hidden="true">/</span>
    <span>Pulseiras</span>
  </nav>
  <section class="category-page-intro">
    <span class="eyebrow" id="categoryPageLabel">— Pulseiras</span>
    <h1 id="categoryPageTitle">Pulseiras</h1>
    <p id="categoryPageDescription">
      Explore as pulseiras disponíveis na coleção Aurélia.
    </p>
  </section>
  <div class="catalog-shell">
    <button
      class="catalog-mobile-toggle"
      id="catalogMobileToggle"
      type="button"
      aria-controls="catalogFilters"
      aria-expanded="false">
      Filtrar <span id="catalogActiveFilterCount" aria-live="polite"></span>
    </button>
    <aside
      class="catalog-sidebar"
      id="catalogFilters"
      aria-label="Filtros da categoria"></aside>
    <div class="catalog-results">
      <div class="catalog-toolbar" id="categoryToolbar">
        <p
          class="category-product-count"
          id="categoryProductCount"
          aria-live="polite"></p>
        <div class="category-filter-group">
          <label for="sortProducts">Ordenar por</label>
          <select id="sortProducts" aria-label="Ordenar produtos">
            <option value="featured">Destaques</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="newest">Novidades</option>
          </select>
        </div>
      </div>
      <section
        class="category-page-products"
        id="categoryProducts"
        aria-label="Produtos desta categoria">
        <div class="grid-produtos" id="gridProdutos" aria-live="polite">
          <?php foreach (array_values($pulseiras) as $indice => $pulseira): ?>
            <?php
            $id     = (int) $pulseira->getId();
            $nome   = htmlspecialchars($pulseira->getNome());
            $imagem = htmlspecialchars($pulseira->getImagem());
            $link   = 'produto?id=' . $id;
            $mostrarPreco = $pulseira->isExibirPreco() && !$pulseira->isSobConsulta();
            ?>
            <article class="card product-card-reveal in" style="--card-index:<?= $indice ?>">
              <a class="card-detail-link card-img image-frame" href="<?= $link ?>" aria-label="Ver detalhes: <?= $nome ?>">

                <?php if ($pulseira->isDestaque() || $pulseira->isNovidade()): ?>
                  <span class="card-tags">
                    <?php if ($pulseira->isDestaque()): ?>
                      <span class="card-tag">Em destaque</span>
                    <?php endif; ?>
                    <?php if ($pulseira->isNovidade()): ?>
                      <span class="card-tag card-tag-new">Novidade</span>
                    <?php endif; ?>
                  </span>
                <?php endif; ?>

                <img class="card-photo-primary is-loaded" src="<?= $imagem ?>" alt="<?= $nome ?>" loading="lazy" decoding="async">
              </a>

              <div class="card-body">
                <span class="card-cat"><?= htmlspecialchars($pulseira->getCategoria()) ?></span>
                <h3 class="card-title">
                  <a class="card-title-link" href="<?= $link ?>"><?= $nome ?></a>
                </h3>

                <div class="card-price">
                  <?php if ($pulseira->isSobConsulta()): ?>
                    <b>Sob consulta</b>
                  <?php elseif ($mostrarPreco && $pulseira->isEmPromocao()): ?>
                    <b>R$&nbsp;<?= number_format($pulseira->getPrecoPromocional(), 2, ',', '.') ?></b>
                    <s>R$&nbsp;<?= number_format($pulseira->getPreco(), 2, ',', '.') ?></s>
                  <?php elseif ($mostrarPreco): ?>
                    <b>R$&nbsp;<?= number_format($pulseira->getPreco(), 2, ',', '.') ?></b>
                  <?php endif; ?>
                </div>

                <div class="card-actions">
                  <?php if ($mostrarPreco):
                    $precoJs = '';
                    if ($mostrarPreco) {
                      $valor = $pulseira->isEmPromocao() ? $pulseira->getPrecoPromocional() : $pulseira->getPreco();
                      $precoJs = number_format((float) $valor, 2, '.', ''); // ex.: 1234.50
                    }
                  ?>

                    <button class="card-add-cart" type="button" data-id="<?= $id ?>">Adicionar à sacola</button>
                  <?php endif; ?>
                  <button
                    class="card-quick"
                    type="button"
                    data-id="<?= $id ?>"
                    data-nome="<?= $nome ?>"
                    data-preco="<?= $precoJs ?>"
                    data-imagem="<?= $imagem ?>">Comprar pelo WhatsApp</button>
                </div>
              </div>
            </article>
          <?php endforeach; ?>
        </div>

        <p class="products-empty" id="productsEmpty" <?= empty($pulseiras) ? '' : 'hidden' ?>>
          Nenhuma peça encontrada nesta categoria.
        </p>
      </section>
    </div>
  </div>
</main>
<!-- FOOTER -->
<?php require_once __DIR__ . "/Layout/footer.php" ?>

<!-- SACOLA -->
<?php require_once __DIR__ . "/Components/modal-carrinho.php" ?>

</body>

</html>