<?php
/** @var array $produto  montado pelo VisualizarProdutoController */
$h = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8');
$moeda = fn($v) => 'R$ ' . number_format((float) $v, 2, ',', '.');
$imagemPrincipal = $produto['imagens'][0] ?? '';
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
</head>

<body>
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
        <?php if ($imagemPrincipal): ?>
          <img id="previewMain" src="<?= $h($imagemPrincipal) ?>" alt="<?= $h($produto['nome']) ?>" />
        <?php else: ?>
          <img id="previewMain" alt="" hidden />
          <p class="preview-model">Foto não cadastrada</p>
        <?php endif; ?>

        <?php if (count($produto['imagens']) > 1): ?>
          <div class="preview-gallery" id="previewGallery">
            <?php foreach ($produto['imagens'] as $i => $src): ?>
              <button type="button" class="preview-thumb<?= $i === 0 ? ' active' : '' ?>"
                data-src="<?= $h($src) ?>" aria-label="Ver foto <?= $i + 1 ?>">
                <img src="<?= $h($src) ?>" alt="" loading="lazy" />
              </button>
            <?php endforeach; ?>
          </div>
        <?php endif; ?>
      </div>

      <div class="preview-info">
        <span class="eyebrow" id="previewCategory"><?= $h(mb_strtoupper($produto["categoria"], "UTF-8")) ?></span>
        <h2 id="previewName"><?= $h($produto['nome']) ?></h2>

        <?php if ($produto['modelo'] !== ''): ?>
          <p class="preview-model" id="previewModel">Modelo: <?= $h($produto["modelo"]) ?></p>
        <?php endif; ?>

        <strong class="preview-price" id="previewPrice">
          <?php if ($produto['sob_consulta'] || $produto['preco'] === null): ?>
            Sob consulta
          <?php else: ?>
            <?= $moeda($produto['preco']) ?>
            <?php if ($produto['preco_de']): ?>
              <s style="font-weight:400;opacity:.6;margin-left:8px;"><?= $moeda($produto['preco_de']) ?></s>
            <?php endif; ?>
          <?php endif; ?>
        </strong>
        <?php if (!$produto['exibir_preco'] && !$produto['sob_consulta']): ?>
          <p class="preview-model">Preço oculto no site</p>
        <?php endif; ?>

        <?php if ($produto['descricao'] !== ''): ?>
          <p class="preview-description" id="previewDescription"><?= nl2br($h($produto['descricao'])) ?></p>
        <?php endif; ?>

        <?php if ($produto['cuidados'] !== ''): ?>
          <div class="preview-specs">
            <span class="eyebrow">CUIDADOS</span>
            <p class="preview-description"><?= nl2br($h($produto['cuidados'])) ?></p>
          </div>
        <?php endif; ?>

        <div class="preview-status">
          <span class="eyebrow">PUBLICAÇÃO</span>
          <div id="previewStatus">
            <span class="status-pill"><?= $produto['publicado'] ? 'Publicado' : 'Rascunho' ?></span>
            <?php if ($produto['destaque']): ?><span class="status-pill">Em destaque</span><?php endif; ?>
            <?php if ($produto['novidade']): ?><span class="status-pill">Novidade</span><?php endif; ?>
          </div>
        </div>

        <?php if ($produto['specs']): ?>
          <div class="preview-specs">
            <span class="eyebrow">ESPECIFICAÇÕES</span>
            <dl id="previewSpecs">
              <?php foreach ($produto['specs'] as $rotulo => $valor): ?>
                <div>
                  <dt><?= $h($rotulo) ?></dt>
                  <dd><?= $h(is_array($valor) ? implode(', ', $valor) : $valor) ?></dd>
                </div>
              <?php endforeach; ?>
            </dl>
          </div>
        <?php endif; ?>

        <div class="preview-actions">
          <a class="admin-button primary" id="editPreview" href="/editar-produto?id=<?= (int) $produto['id'] ?>">
            Editar produto <span>→</span>
          </a>
          <a class="admin-button secondary" id="openSite" href="/produto?id=<?= (int) $produto['id'] ?>"
            target="_blank" rel="noopener">Abrir no site ↗</a>
        </div>
      </div>
    </section>
  </div>

  <script>
    // Troca a foto principal ao clicar numa miniatura
    document.querySelectorAll('.preview-thumb').forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var main = document.getElementById('previewMain');
        main.src = thumb.dataset.src;
        document.querySelectorAll('.preview-thumb').forEach(function (t) { t.classList.remove('active'); });
        thumb.classList.add('active');
      });
    });
  </script>

  <!-- Mantido só o necessário para o layout do admin (menu lateral etc.).
       Se o menu sumir, recoloque storage.js e ui.js. -->
  <script src="/js/admin/ui.js"></script>
  <script src="/js/admin/admin.js"></script>
</body>

</html>