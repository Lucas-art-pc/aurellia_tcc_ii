<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f5f0e6" />
  <title>Adicionar produto | Aurélia</title>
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

  <div data-admin-page="add">
    <section class="page-intro">
      <div>
        <span class="eyebrow">NOVO PRODUTO</span>
        <h2>Adicionar <em>produto.</em></h2>
        <p>Preencha os dados que serão usados na vitrine.</p>
      </div>
      <a class="admin-button secondary" href="/lista-produtos">← Voltar aos produtos</a>
    </section>

    <!-- ALTERADO: área para mensagem de erro vinda do controller (?erro=...) -->
    <p class="form-alert" id="formAlert" role="alert" hidden></p>

    <!-- ALTERADO: method, action e enctype (obrigatório para upload) -->
    <form
      class="product-form"
      id="productForm"
      method="post"
      action="/adicionar-produto"
      enctype="multipart/form-data">
      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Informações do produto</h3>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field wide"><span>Nome do produto *</span><input
              name="name"
              required
              maxlength="100"
              placeholder="Ex.: Colar Constelação" /></label>
          <label class="form-field"><span>Categoria *</span><select name="category" required>
              <option value="aneis">Anéis</option>
              <option value="brincos">Brincos</option>
              <option value="colares">Colares</option>
              <option value="pulseiras">Pulseiras</option>
            </select></label>
          <label class="form-field"><span>Subcategoria</span><select name="subcategory">
              <option value="">Nenhuma subcategoria</option>

              <optgroup label="Anéis">
                <option value="solitarios">Solitários</option>
                <option value="noivado">Noivado</option>
                <option value="prata">Prata</option>
                <option value="ouro">Ouro</option>
                <option value="aparadores">Aparadores</option>
                <option value="pedras">Com pedras</option>
              </optgroup>

              <optgroup label="Brincos">
                <option value="argolas">Argolas</option>
                <option value="pontos-de-luz">Pontos de luz</option>
                <option value="delicados">Delicados</option>
                <option value="pedras">Com pedras</option>
                <option value="perolas">Pérolas</option>
              </optgroup>

              <optgroup label="Colares">
                <option value="pingentes">Com pingente</option>
                <option value="chokers">Chokers</option>
                <option value="delicados">Delicados</option>
                <option value="pedras">Com pedras</option>
                <option value="perolas">Pérolas</option>
              </optgroup>

              <optgroup label="Pulseiras">
                <option value="delicadas">Delicadas</option>
                <option value="pingentes">Com pingentes</option>
                <option value="pedras">Com pedras</option>
                <option value="materiais">Materiais</option>
              </optgroup>
            </select>
          </label>
          <label class="form-field"><span>Modelo</span><input
              name="model"
              maxlength="80"
              placeholder="Ex.: Constelação" /></label>
          <label class="form-field wide"><span>Descrição do produto</span><textarea
              name="description"
              rows="4"
              placeholder="Texto que aparecerá na seção Descrição do produto no site"></textarea><small>Texto informativo; para atualizar os filtros, edite as
              características abaixo.</small></label>
        </div>
      </section>

      <!-- ALTERADO: seção alinhada ao padrão e com name em todos os campos -->
      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Detalhes da peça</h3>
            <p>Informe as características e os cuidados da peça.</p>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field"><span>Material</span><select name="material">
              <option value="">Nenhum material informado</option>
              <option value="ouro_18k">Ouro 18k</option>
            </select></label>
          <label class="form-field"><span>Cor</span><select name="color">
              <option value="">Nenhuma cor informada</option>
              <option value="dourado">Dourado</option>
              <option value="prateado">Prateado</option>
            </select></label>
          <label class="form-field"><span>Pedra</span><input
              name="stone"
              type="text"
              maxlength="80"
              placeholder="Pedra utilizada na semijoia" /></label>
          <label class="form-field"><span>Tamanho *</span><input
              name="size"
              type="number"
              min="0"
              step="any"
              required
              placeholder="Ex.: 16" /></label>
          <label class="form-field wide"><span>Cuidados com a peça</span><textarea
              name="careInstructions"
              rows="2"
              placeholder="Orientações específicas cadastradas para este produto"></textarea></label>
        </div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Preço</h3>
          </div>
        </div>
        <div class="form-grid">
          <label class="form-field"><span>Preço (R$) *</span><input
              name="price"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="0,00" /></label><label class="form-field"><span>Preço promocional (R$)</span><input
              name="promotionalPrice"
              type="number"
              min="0"
              step="0.01"
              placeholder="Opcional" /></label>
          <label class="check-field"><input type="checkbox" name="showPrice" checked /><span>Exibir preço na vitrine</span></label><label class="check-field"><input type="checkbox" name="consultation" /><span>Produto sob consulta</span></label>
        </div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Imagens</h3>
            <p>
              Envie fotos de até 2 MB. A primeira imagem será a principal.
            </p>
          </div>
        </div>
        <label class="upload-zone" for="imageFiles"><span class="upload-icon">↑</span><b>Escolher imagens</b><small>JPG, PNG ou WebP · Até 2 MB por arquivo · Otimizadas ao
            salvar</small>
          <!-- ALTERADO: name="images[]" para o PHP receber um array de arquivos -->
          <input
            id="imageFiles"
            name="images[]"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple /></label>
        <p class="image-empty" id="imageEmpty">
          Ainda não há imagens selecionadas.
        </p>
        <div class="image-preview-grid" id="imagePreview"></div>
      </section>

      <section class="panel-card form-section">
        <div class="form-section-heading">
          <div>
            <h3>Publicação</h3>
            <p>Defina onde o produto será exibido na loja.</p>
          </div>
        </div>
        <div class="publish-options">
          <label class="check-field"><input type="checkbox" name="active" checked /><span>Produto ativo</span></label><label class="check-field"><input type="checkbox" name="featured" /><span>Mostrar em destaque</span></label><label class="check-field"><input type="checkbox" name="newArrival" /><span>Mostrar em novidades</span></label>
        </div>
        <p class="publish-help">
          Destaques e novidades aparecem em seções próprias na página inicial.
          As seleções são independentes; para exibir na loja, mantenha o
          produto ativo.
        </p>
      </section>

      <div class="form-actions">
        <!-- ALTERADO: mesma rota do botão "Voltar" -->
        <a class="admin-button secondary" href="/lista-produtos">Cancelar</a><button class="admin-button primary" type="submit">
          Salvar produto
        </button>
      </div>
    </form>
  </div>

  <!-- ALTERADO: exibe o erro enviado pelo controller via ?erro= -->
  <script>
    (function() {
      var erro = new URLSearchParams(window.location.search).get("erro");
      if (!erro) return;
      var alerta = document.getElementById("formAlert");
      alerta.textContent = erro; // textContent evita injeção de HTML
      alerta.hidden = false;
    })();
  </script>

  <script src="js/admin/storage.js?v=retire-ring-seed-product-20261106-1"></script>
  <script src="js/admin/format.js"></script>
  <script src="js/admin/ui.js?v=remove-alliances-20261103-6"></script>
  <script src="js/admin/dashboard.js"></script>
  <script src="js/admin/produtos.js"></script>
  <script src="js/produto-form.js?v=retire-ring-seed-product-20261106-1"></script>
  <script src="js/admin/visualizacao.js"></script>
  <script src="js/configuracoes.js"></script>
  <script src="js/admin/admin.js"></script>
  <script src="/js/admin/sidebar.js"></script>
</body>

</html>