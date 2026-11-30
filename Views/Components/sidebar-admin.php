<?php
$rotaAtual = rtrim(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/', '/') ?: '/';

// 'rotas' = todas as URLs em que o item deve aparecer como ativo
$menuAdmin = [
    ['rotulo' => 'Visão geral',       'url' => '/dashboard',        'rotas' => ['/dashboard']],
    ['rotulo' => 'Produtos',          'url' => '/lista-produtos',   'rotas' => ['/lista-produtos', '/visualizar-produto', '/editar-produto']],
    ['rotulo' => 'Adicionar produto', 'url' => '/cadastro-produto', 'rotas' => ['/cadastro-produto']],
];
?>
<header class="au-topbar">
  <button type="button" class="au-toggle" aria-controls="auSidebar" aria-expanded="false" aria-label="Abrir menu">
    <span></span><span></span><span></span>
  </button>
  <a class="au-brand" href="/dashboard">Aurelle</a>
</header>

<aside class="au-sidebar" id="auSidebar">
  <div class="au-sidebar-head">
    <a class="au-brand" href="/dashboard">Aurelle</a>
    <small>Painel administrativo</small>
  </div>

  <nav class="au-nav" aria-label="Menu do admin">
    <?php foreach ($menuAdmin as $item): ?>
      <a href="<?= $item['url'] ?>"<?= in_array($rotaAtual, $item['rotas'], true) ? ' class="is-active" aria-current="page"' : '' ?>>
        <?= $item['rotulo'] ?>
      </a>
    <?php endforeach; ?>
  </nav>

  <div class="au-sidebar-foot">
    <a href="/">Ver loja</a>
    <form action="/logout" method="post">
      <button type="submit">Sair</button>
    </form>
  </div>
</aside>

<div class="au-backdrop" hidden></div>