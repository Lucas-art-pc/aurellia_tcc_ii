<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#f5f0e6" />
    <title>Visão geral | Aurélia</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles/admin.css" />
    <link
      rel="stylesheet"
      href="styles/responsive.css"
    />
  </head>
  <body>
    <div data-admin-page="dashboard">
      <section class="welcome-row">
        <div>
          <span class="eyebrow">VISÃO GERAL</span>
          <h2>Resumo dos <em>produtos.</em></h2>
          <p>
            Acompanhe o catálogo e acesse rapidamente as tarefas mais comuns.
          </p>
        </div>
        <a class="admin-button primary" href="/cadastro-produto"
          >Adicionar produto</a
        >
      </section>
      <section class="stats-grid" aria-label="Resumo de produtos">
        <a class="stat-card" href="/lista-produtos"
          ><div class="stat-top"><span>Produtos cadastrados</span></div>
          <strong><?=  $contadorProdutos ?></strong>
          <small>Ver catálogo</small>
          </a
        >
        <a class="stat-card" href="produtos.html?filterStatus=true"
          ><div class="stat-top"><span>Ativos na vitrine</span></div>
          <strong><?=  $contadorAtivos ?></strong
          ><small>Ver produtos ativos</small></a
        >
        <a class="stat-card" href="produtos.html?filterStatus=false"
          ><div class="stat-top"><span>Inativos</span></div>
          <strong><?=  $contadorProdutos - $contadorAtivos?></strong
          ><small>Revisar publicação</small></a
        >
        <a class="stat-card" href="produtos.html?filterPublication=featured"
          ><div class="stat-top"><span>Em destaque</span></div>
          <strong id="statFeatured">0</strong
          ><small>Gerenciar destaques</small></a
        >
        <a class="stat-card" href="produtos.html?filterPublication=newArrival"
          ><div class="stat-top"><span>Novidades</span></div>
          <strong id="statNewArrivals">0</strong
          ><small>Gerenciar novidades</small></a
        >
      </section>
      <section
        class="attention-notice"
        id="inactiveNotice"
        aria-live="polite"
        hidden
      >
        <p>
          <strong id="inactiveNoticeCount">0</strong> produtos estão inativos e
          não aparecem na loja.
        </p>
        <a class="text-link" href="produtos.html?filterStatus=false"
          >Revisar produtos inativos</a
        >
      </section>
      <section class="panel-card recent-panel">
        <div class="panel-heading">
          <div>
            <h3>Produtos atualizados recentemente</h3>
            <p>Retome o trabalho sem procurar cada peça no catálogo.</p>
          </div>
          <a class="text-link" href="produtos.html">Ver todos</a>
        </div>
        <div class="table-wrap" id="recentProductsWrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Atualizado</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <?php foreach ($produtosAtualizados as $produto): ?>
              <tr>
                <td><?= htmlspecialchars($produto->getNome()) ?></td>
                <td>R$ <?= number_format($produto->getPreco(), 2, ',', '.') ?></td>
                <td><?= $produto->isAtivo() ? 'Ativo' : 'Inativo' ?></td>
                <td><?= htmlspecialchars($produto->getAtualizadoEm()) ?></td>
                <td>
                  <a href="/visualizar-produto?id=<?= (int) $produto->getId() ?>">Ver</a>
                  <a href="/editar-produto?id=<?= (int) $produto->getId() ?>">Editar</a>
                </td>
              </tr>
            <?php endforeach; ?>
            </tbody>
          </table>
        </div>
        <div class="empty-state" id="recentProductsEmpty" hidden>
          <h3>Seu catálogo está vazio</h3>
          <p>Cadastre a primeira peça para começar a montar a vitrine.</p>
          <a class="admin-button primary" href="/cadastro-produto"
            >Adicionar produto</a
          >
        </div>
      </section>
    </div>
    
    
    <script src="js/admin/format.js"></script>
    <script src="js/admin/ui.js?v=remove-alliances-20261103-6"></script>
    <script src="js/admin/dashboard.js"></script>
    <script src="js/admin/visualizacao.js"></script>
    <script src="js/admin/configuracoes.js"></script>
    <script src="js/admin/admin.js"></script>
  </body>
</html>
