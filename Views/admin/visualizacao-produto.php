<?php
/** @var \Usuario\Tcc\Model\Products $produto  vindo do VisualizarProdutoController */

$h = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8');
$moeda = fn($v) => 'R$ ' . number_format((float) $v, 2, ',', '.');

$imagem = $produto->getImagem();
$imagemUrl = $imagem ? '/uploads/produtos/' . rawurlencode($imagem) : '';

$promocional = $produto->getPrecoPromocional();
$temPromocao = $promocional !== null && $promocional > 0 && $promocional < $produto->getPreco();
?>
<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f5f0e6" />
  <title>Visualização do produto | Aurélia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="/styles/admin.css?v=admin-refinement-20261020-2" />
  <link rel="stylesheet" href="/styles/responsive.css?v=admin-refinement-20261020-2" />
  <link rel="stylesheet" href="/styles/sidebar.css" />
</head>

<body class="au-layout">
  <?php require __DIR__ . '/../Components/sidebar-admin.php'; ?>

  <div data-admin-page="preview">
    <section class="page-intro">
      <div>
        <span class="eyebrow">— PRÉVIA ADMINISTRATIVA</span>
        <h2>Uma peça, <em>todos os detalhes.</em></h2>
        <p>Visualize as informações cadastradas para este produto.</p>
      </div>
      <a class="admin-button secondary" href="/lista-produtos">← Voltar aos produtos</a>
    </section>

    <section class="panel-card preview-card">
      <div class="preview-media">
        <?php if ($imagemUrl): ?>
          <img id="previewMain" src="<?= $h($imagemUrl) ?>" alt="<?= $h($produto->getNome()) ?>" />
        <?php else: ?>
          <p class="preview-model">Foto não cadastrada</p>
        <?php endif; ?>
      </div>

      <div class="preview-info">
        <span class="eyebrow" id="previewCategory"><?= $h(mb_strtoupper($produto->getCategoria(), 'UTF-8')) ?></span>
        <h2 id="previewName"><?= $h($produto->getNome()) ?></h2>

        <?php if ($produto->getSubcategoria()): ?>
          <p class="preview-model">Subcategoria: <?= $h($produto->getSubcategoria()) ?></p>
        <?php endif; ?>

        <?php if ($produto->getModelo()): ?>
          <p class="preview-model" id="previewModel">Modelo: <?= $h($produto->getModelo()) ?></p>
        <?php endif; ?>

        <strong class="preview-price" id="previewPrice">
          <?php if ($produto->isSobConsulta()): ?>
            Sob consulta
          <?php elseif ($temPromocao): ?>
            <?= $moeda($promocional) ?>
            <s style="font-weight:400;opacity:.6;margin-left:8px;"><?= $moeda($produto->getPreco()) ?></s>
          <?php else: ?>
            <?= $moeda($produto->getPreco()) ?>
          <?php endif; ?>
        </strong>
        <?php if (!$produto->isExibirPreco() && !$produto->isSobConsulta()): ?>
          <p class="preview-model">Preço oculto no site</p>
        <?php endif; ?>

        <?php if ($produto->getDescricao()): ?>
          <p class="preview-description" id="previewDescription"><?= nl2br($h($produto->getDescricao())) ?></p>
        <?php endif; ?>

        <?php if ($produto->getCuidados()): ?>
          <div class="preview-specs">
            <span class="eyebrow">CUIDADOS</span>
            <p class="preview-description"><?= nl2br($h($produto->getCuidados())) ?></p>
          </div>
        <?php endif; ?>

        <div class="preview-status">
          <span class="eyebrow">PUBLICAÇÃO</span>
          <div id="previewStatus">
            <span class="status-pill"><?= $produto->isAtivo() ? 'Publicado' : 'Rascunho' ?></span>
            <?php if ($produto->isDestaque()): ?><span class="status-pill">Em destaque</span><?php endif; ?>
            <?php if ($produto->isNovidade()): ?><span class="status-pill">Novidade</span><?php endif; ?>
          </div>
        </div>

        <div class="preview-actions">
          <a class="admin-button primary" id="editPreview" href="/editar-produto?id=<?= (int) $produto->getId() ?>">
            Editar produto <span>→</span>
          </a>
          <a class="admin-button secondary" id="openSite" href="/produto?id=<?= (int) $produto->getId() ?>"
            target="_blank" rel="noopener">Abrir no site ↗</a>
        </div>
      </div>
    </section>
  </div>

  <script src="/js/admin/ui.js"></script>
  <script src="/js/admin/admin.js"></script>
  <script src="/js/admin/sidebar.js"></script>
</body>

</html>