<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f5f0e6" />
  <title>Produtos | Aurélia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="/styles/admin.css?v=products-toolbar-20261022-1" />
  <link rel="stylesheet" href="/styles/styles.css" />
  <link rel="stylesheet" href="/styles/responsive.css?v=products-toolbar-20261022-1" />
  <link
    rel="stylesheet"
    href="styles/responsive.css?v=products-toolbar-20261022-1" />
  <link rel="stylesheet" href="/styles/sidebar.css" />
</head>

<body class="au-layout">
  <?php require __DIR__ . '/../Components/sidebar-admin.php'; ?>

  <div data-admin-page="products">
    <section class="page-intro">
      <div>
        <span class="eyebrow">CATÁLOGO</span>
        <h2>Produtos <em>da loja.</em></h2>
        <p>Pesquise e atualize as peças que aparecem na vitrine.</p>
      </div>
      <a class="admin-button primary" href="/cadastro-produto">Adicionar produto</a>
    </section>
    <section class="panel-card product-manager">
      <div class="product-toolbar">
        <label class="search-box"><span aria-hidden="true">⌕</span><input
            id="searchProducts"
            type="search"
            placeholder="Buscar nome, modelo ou descrição..."
            aria-label="Buscar produto por nome, modelo ou descrição" /></label>
        <div class="filter-group">
          <label><span>Status</span><select id="filterStatus">
              <option value="all">Todos</option>
              <option value="true">Ativos</option>
              <option value="false">Inativos</option>
            </select></label>
          <label><span>Categoria</span><select id="filterCategory">
              <option value="all">Todas</option>
              <option value="aneis">Anéis</option>
              <option value="brincos">Brincos</option>
              <option value="colares">Colares</option>
              <option value="pulseiras">Pulseiras</option>
            </select></label>
          <label><span>Exibição</span><select id="filterPublication">
              <option value="all">Todos</option>
              <option value="featured">Em destaque</option>
              <option value="newArrival">Novidades</option>
            </select></label>
          <label><span>Ordenar</span><select id="sortProducts">
              <option value="updated">Atualizados recentemente</option>
              <option value="name">Nome: A–Z</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
            </select></label>
        </div>
      </div>
      <div class="table-meta">
        <span id="productCount">0 produtos</span><button
          class="text-link clear-filters"
          id="clearProductFilters"
          type="button"
          hidden>
          Limpar busca e filtros
        </button>
      </div>
      <div class="table-wrap" id="tableWrap">
        <table class="admin-table products-table" id="productsTable">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($produtos as $i => $produto):
              $promo = $produto->getPrecoPromocional();
              $precoFinal = ($promo !== null && $promo > 0 && $promo < $produto->getPreco())
                ? $promo
                : $produto->getPreco();
            ?>
              <tr
                data-ordem="<?= $i ?>"
                data-busca="<?= htmlspecialchars(implode(' ', [
                              $produto->getNome(),
                              $produto->getModelo(),
                              $produto->getDescricao(),
                            ])) ?>"
                data-nome="<?= htmlspecialchars($produto->getNome()) ?>"
                data-categoria="<?= htmlspecialchars($produto->getCategoria()) ?>"
                data-ativo="<?= $produto->isAtivo() ? 'true' : 'false' ?>"
                data-destaque="<?= $produto->isDestaque() ? '1' : '0' ?>"
                data-novidade="<?= $produto->isNovidade() ? '1' : '0' ?>"
                data-preco="<?= (float) $precoFinal ?>">
                <td><?= htmlspecialchars($produto->getNome()) ?></td>
                <td><?= htmlspecialchars($produto->getCategoria()) ?></td>
                <td>R$ <?= number_format($produto->getPreco(), 2, ',', '.') ?></td>
                <td><?= $produto->isAtivo() ? 'Ativo' : 'Inativo' ?></td>
                <td>
                  <a href="/visualizar-produto?id=<?= (int) $produto->getId() ?>">Ver</a>
                  <a href="/editar-produto?id=<?= (int) $produto->getId() ?>">Editar</a>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
      <div class="empty-state" id="emptyProducts" hidden>
        <h3 id="emptyProductsTitle">Nenhum produto encontrado</h3>
        <p id="emptyProductsMessage">
          Experimente ajustar a busca ou os filtros.
        </p>
        <button
          class="admin-button secondary"
          id="emptyClearFilters"
          type="button">
          Limpar busca e filtros</button>
        <a class="admin-button primary" id="emptyAddProduct" href="/cadastro-produto" hidden>Adicionar produto</a>
      </div>
    </section>
  </div>
  <script src="/js/admin/storage.js"></script>
  <script src="/js/admin/ui.js"></script>
  <script src="/js/admin/admin.js"></script>
  <script src="/js/admin/filtro-produtos.js"></script>
  <script src="/js/admin/sidebar.js"></script>
</body>

</html>