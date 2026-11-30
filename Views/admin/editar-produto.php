<?php
/**
 * @var array       $produto  dados atuais do produto (EditarProdutoController)
 * @var string      $csrf
 * @var string|null $erro
 */
$h = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8');
$checked = fn($v) => $v ? 'checked' : '';

$subcategorias = [
  'aneis'     => ['solitarios' => 'Solitários', 'noivado' => 'Noivado', 'prata' => 'Prata', 'ouro' => 'Ouro', 'aparadores' => 'Aparadores', 'pedras' => 'Com pedras'],
  'brincos'   => ['argolas' => 'Argolas', 'pontos-de-luz' => 'Pontos de luz', 'delicados' => 'Delicados', 'pedras' => 'Com pedras', 'perolas' => 'Pérolas'],
  'colares'   => ['pingentes' => 'Com pingente', 'chokers' => 'Chokers', 'delicados' => 'Delicados', 'pedras' => 'Com pedras', 'perolas' => 'Pérolas'],
  'pulseiras' => ['delicadas' => 'Delicadas', 'pingentes' => 'Com pingentes', 'pedras' => 'Com pedras', 'materiais' => 'Materiais'],
];
?>
<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f5f0e6" />
  <title>Editar produto | Aurélia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="/styles/admin.css" />
  <link rel="stylesheet" href="/styles/responsive.css" />
  <link rel="stylesheet" href="/styles/sidebar.css" />
</head>

<body class="au-layout">
  <?php require __DIR__ . '/../Components/sidebar-admin.php'; ?>

  <div data-admin-page="edit">
    <section class="page-intro">
      <div>
        <span class="eyebrow">CATÁLOGO</span>
        <h2>Editar <em>produto.</em></h2>
        <p>Atualize os dados e salve as alterações.</p>
      </div>
      <a class="admin-button secondary" href="/lista-produtos">← Voltar aos produtos</a>
    </section>

    <?php if (!empty($erro)): ?>
      <p class="form-error" role="alert" style="color:#b3261e;margin:0 0 16px;"><?= $h($erro) ?></p>
    <?php endif; ?>

    <form class="product-form" id="productForm" method="post"
      action="/editar-produto?id=<?= (int) $produto['id'] ?>" enctype="multipart/form-data">
      <input type="hidden" name="id" value="<?= (int) $produto['id'] ?>" />
      <input type="hidden" name="csrf_token" value="<?= $h($csrf) ?>" />

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Informações do produto</h3>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field wide">
            <span>Nome do produto *</span>
            <input name="name" required maxlength="100" placeholder="Nome do produto" value="<?= $h($produto['nome']) ?>" />
          </label>

          <label class="form-field">
            <span>Categoria *</span>
            <select name="category" id="category" required>
              <?php foreach (['aneis' => 'Anéis', 'brincos' => 'Brincos', 'colares' => 'Colares', 'pulseiras' => 'Pulseiras'] as $valor => $rotulo): ?>
                <option value="<?= $valor ?>" <?= $produto['categoria'] === $valor ? 'selected' : '' ?>><?= $rotulo ?></option>
              <?php endforeach; ?>
            </select>
          </label>

          <label class="form-field">
            <span>Subcategoria</span>
            <select name="subcategory" id="subcategory">
              <option value="">Nenhuma subcategoria</option>
            </select>
          </label>

          <label class="form-field">
            <span>Modelo</span>
            <input name="model" maxlength="80" placeholder="Modelo (opcional)" value="<?= $h($produto['modelo']) ?>" />
          </label>

          <label class="form-field wide">
            <span>Descrição do produto</span>
            <textarea name="description" rows="4" placeholder="Texto que aparecerá na seção Descrição do produto no site"><?= $h($produto['descricao']) ?></textarea>
          </label>
        </div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Detalhes da peça</h3>
            <p>Informe os cuidados da peça.</p>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field wide">
            <span>Cuidados com a peça</span>
            <textarea name="careInstructions" rows="2" placeholder="Orientações específicas cadastradas para este produto"><?= $h($produto['cuidados']) ?></textarea>
          </label>
        </div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Preço</h3>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field">
            <span>Preço (R$) *</span>
            <input name="price" type="number" min="0" step="0.01" required value="<?= $h($produto['preco']) ?>" />
          </label>
          <label class="form-field">
            <span>Preço promocional (R$)</span>
            <input name="promotionalPrice" type="number" min="0" step="0.01" value="<?= $h($produto['promocional']) ?>" />
          </label>
          <label class="check-field">
            <input type="checkbox" name="showPrice" <?= $checked($produto['exibir_preco']) ?> />
            <span>Exibir preço na vitrine</span>
          </label>
          <label class="check-field">
            <input type="checkbox" name="consultation" <?= $checked($produto['sob_consulta']) ?> />
            <span>Produto sob consulta</span>
          </label>
        </div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Imagem</h3>
            <p>Envie uma foto de até 2 MB. Se não enviar, a imagem atual é mantida.</p>
          </div>
        </div>

        <?php if ($produto['imagem'] !== ''): ?>
          <div class="image-preview-grid" id="imagePreview">
            <img src="<?= $h($produto['imagem']) ?>" alt="<?= $h($produto['nome']) ?>" style="max-width:180px;border-radius:8px;" />
          </div>
        <?php else: ?>
          <p class="image-empty" id="imageEmpty">Ainda não há imagem cadastrada.</p>
        <?php endif; ?>

        <label class="upload-zone" for="imageFile">
          <span class="upload-icon">↑</span><b>Trocar imagem</b>
          <small>JPG, PNG ou WebP · Até 2 MB</small>
          <input id="imageFile" name="imagem" type="file" accept="image/jpeg,image/png,image/webp" />
        </label>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Publicação</h3>
            <p>Defina onde o produto será exibido na loja.</p>
          </div>
        </div>
        <div class="publish-options">
          <label class="check-field">
            <input type="checkbox" name="active" <?= $checked($produto['ativo']) ?> />
            <span>Produto ativo</span>
          </label>
          <label class="check-field">
            <input type="checkbox" name="featured" <?= $checked($produto['destaque']) ?> />
            <span>Mostrar em destaque</span>
          </label>
          <label class="check-field">
            <input type="checkbox" name="newArrival" <?= $checked($produto['novidade']) ?> />
            <span>Mostrar em novidades</span>
          </label>
        </div>
        <p class="publish-help">
          Destaques e novidades aparecem em seções próprias na página inicial.
          As seleções são independentes; para exibir na loja, mantenha o produto ativo.
        </p>
      </section>

      <div class="form-actions">
        <a class="admin-button secondary" href="/lista-produtos">Cancelar</a>
        <button class="admin-button primary" type="submit">Salvar alterações</button>
      </div>
    </form>
  </div>

  <script>
    // Subcategorias dependem da categoria escolhida
    (function () {
      var mapa = <?= json_encode($subcategorias, JSON_UNESCAPED_UNICODE) ?>;
      var atual = <?= json_encode($produto['subcategoria'], JSON_UNESCAPED_UNICODE) ?>;
      var categoria = document.getElementById('category');
      var sub = document.getElementById('subcategory');

      function preencher(selecionada) {
        var opcoes = mapa[categoria.value] || {};
        sub.innerHTML = '<option value="">Nenhuma subcategoria</option>';
        var achou = false;
        Object.keys(opcoes).forEach(function (valor) {
          var o = document.createElement('option');
          o.value = valor;
          o.textContent = opcoes[valor];
          if (valor === selecionada) { o.selected = true; achou = true; }
          sub.appendChild(o);
        });
        // Mantém um valor antigo que não esteja na lista padrão
        if (selecionada && !achou) {
          var extra = document.createElement('option');
          extra.value = selecionada;
          extra.textContent = selecionada;
          extra.selected = true;
          sub.appendChild(extra);
        }
      }

      categoria.addEventListener('change', function () { preencher(''); });
      preencher(atual);
    })();

    // Prévia da nova imagem escolhida
    document.getElementById('imageFile').addEventListener('change', function (e) {
      var arquivo = e.target.files[0];
      if (!arquivo) return;
      var area = document.getElementById('imagePreview');
      if (!area) {
        area = document.createElement('div');
        area.id = 'imagePreview';
        area.className = 'image-preview-grid';
        e.target.closest('.upload-zone').before(area);
        var vazio = document.getElementById('imageEmpty');
        if (vazio) vazio.hidden = true;
      }
      area.innerHTML = '';
      var img = document.createElement('img');
      img.src = URL.createObjectURL(arquivo);
      img.style.cssText = 'max-width:180px;border-radius:8px;';
      area.appendChild(img);
    });
  </script>

  <!-- Só o necessário para o layout do admin (menu lateral etc.) -->
  <script src="/js/admin/ui.js"></script>
  <script src="/js/admin/admin.js"></script>
  <script src="/js/admin/sidebar.js"></script>
</body>

</html>