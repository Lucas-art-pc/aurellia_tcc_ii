<?php require_once __DIR__ . "/Layout/header.php" ?>
<link rel="stylesheet" href="/css/filtros.css">

<main class="category-page-main">
  <nav class="breadcrumbs" aria-label="Caminho da página">
    <a href="index.html#home">Início</a>
    <span aria-hidden="true">/</span>
    <span>Anéis</span>
  </nav>
  <section class="category-page-intro">
    <span class="eyebrow" id="categoryPageLabel">— Anéis</span>
    <h1 id="categoryPageTitle">Anéis</h1>
    <p id="categoryPageDescription">
      Explore os anéis disponíveis na coleção Aurélia.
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
      aria-label="Filtros da categoria">
      <form id="filtrosForm" class="filtro-form" novalidate>
        <div class="filtro-grupo">
          <label class="filtro-titulo" for="filtroBusca">Buscar</label>
          <input class="filtro-input" type="search" id="filtroBusca" placeholder="Nome da peça">
        </div>

        <fieldset class="filtro-grupo">
          <legend class="filtro-titulo">Preço (R$)</legend>
          <div class="filtro-preco">
            <input class="filtro-input" type="number" id="filtroPrecoMin" min="0" step="0.01" inputmode="decimal" placeholder="Mínimo" aria-label="Preço mínimo">
            <input class="filtro-input" type="number" id="filtroPrecoMax" min="0" step="0.01" inputmode="decimal" placeholder="Máximo" aria-label="Preço máximo">
          </div>
        </fieldset>

        <fieldset class="filtro-grupo">
          <legend class="filtro-titulo">Mostrar apenas</legend>
          <label class="filtro-opcao"><input type="checkbox" id="filtroPromocao"> Em promoção</label>
          <label class="filtro-opcao"><input type="checkbox" id="filtroNovidade"> Novidades</label>
          <label class="filtro-opcao"><input type="checkbox" id="filtroDestaque"> Em destaque</label>
        </fieldset>

        <button class="filtro-limpar" type="reset">Limpar filtros</button>
      </form>
    </aside>

    <div class="catalog-results">
      <div class="catalog-toolbar" id="categoryToolbar">
        <p
          class="category-product-count"
          id="categoryProductCount"
          aria-live="polite"><?= count($colares) ?> <?= count($colares) === 1 ? 'peça' : 'peças' ?></p>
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
          <?php foreach (array_values($colares) as $indice => $anel): ?>
            <?php
            $id     = (int) $anel->getId();
            $nome   = htmlspecialchars($anel->getNome());
            $link   = 'produto?id=' . $id;
            $mostrarPreco = $anel->isExibirPreco() && !$anel->isSobConsulta();

            // Ajuste a pasta para onde as fotos são salvas, dentro da pasta pública
            $pastaFotos = '/uploads/produtos/';

            $arquivo = (string) $anel->getImagem();
            if (!preg_match('#^(https?://|data:)#', $arquivo)) {
              // se o banco já guarda a pasta (ex.: images/anel.jpg), só garante a barra inicial
              $arquivo = str_contains($arquivo, '/')
                ? '/' . ltrim($arquivo, '/')
                : $pastaFotos . $arquivo;
            }
            $imagem = htmlspecialchars($arquivo);

            $precoJs = '';
            if ($mostrarPreco) {
              $valor = $anel->isEmPromocao() ? $anel->getPrecoPromocional() : $anel->getPreco();
              $precoJs = number_format((float) $valor, 2, '.', '');
            }
            ?>
            <article
              class="card product-card-reveal in"
              style="--card-index:<?= $indice ?>"
              data-f-id="<?= $id ?>"
              data-f-nome="<?= $nome ?>"
              data-f-preco="<?= $precoJs ?>"
              data-f-promocao="<?= $mostrarPreco && $anel->isEmPromocao() ? '1' : '0' ?>"
              data-f-novidade="<?= $anel->isNovidade() ? '1' : '0' ?>"
              data-f-destaque="<?= $anel->isDestaque() ? '1' : '0' ?>">
              <a class="card-detail-link card-img image-frame" href="<?= $link ?>" aria-label="Ver detalhes: <?= $nome ?>">

                <?php if ($anel->isDestaque() || $anel->isNovidade()): ?>
                  <span class="card-tags">
                    <?php if ($anel->isDestaque()): ?>
                      <span class="card-tag">Em destaque</span>
                    <?php endif; ?>
                    <?php if ($anel->isNovidade()): ?>
                      <span class="card-tag card-tag-new">Novidade</span>
                    <?php endif; ?>
                  </span>
                <?php endif; ?>

                <img class="card-photo-primary is-loaded" src="<?= $imagem ?>" alt="<?= $nome ?>" loading="lazy" decoding="async">
              </a>

              <div class="card-body">
                <span class="card-cat"><?= htmlspecialchars($anel->getCategoria()) ?></span>
                <h3 class="card-title">
                  <a class="card-title-link" href="<?= $link ?>"><?= $nome ?></a>
                </h3>

                <div class="card-price">
                  <?php if ($anel->isSobConsulta()): ?>
                    <b>Sob consulta</b>
                  <?php elseif ($mostrarPreco && $anel->isEmPromocao()): ?>
                    <b>R$&nbsp;<?= number_format($anel->getPrecoPromocional(), 2, ',', '.') ?></b>
                    <s>R$&nbsp;<?= number_format($anel->getPreco(), 2, ',', '.') ?></s>
                  <?php elseif ($mostrarPreco): ?>
                    <b>R$&nbsp;<?= number_format($anel->getPreco(), 2, ',', '.') ?></b>
                  <?php endif; ?>
                </div>

                <div class="card-actions">
                  <?php if ($mostrarPreco): ?>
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

        <p class="products-empty" id="productsEmpty" <?= empty($aneis) ? '' : 'hidden' ?>>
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

<script src="/js/filtros.js"></script>
</body>

</html>