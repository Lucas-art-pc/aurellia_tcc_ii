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
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles/admin.css?v=admin-refinement-20261020-2" />
    <link
      rel="stylesheet"
      href="styles/responsive.css?v=admin-refinement-20261020-2"
    />
  </head>
  <body>
    <div data-admin-page="preview">
      <section class="page-intro">
        <div>
          <span class="eyebrow">— PRÉVIA ADMINISTRATIVA</span>
          <h2>Uma peça, <em>todos os detalhes.</em></h2>
          <p>Visualize as informações cadastradas para este produto.</p>
        </div>
        <a class="admin-button secondary" href="produtos.html"
          >← Voltar aos produtos</a
        >
      </section>
      <section class="panel-card preview-card">
        <div class="preview-media">
          <img id="previewMain" alt="" />
          <div class="preview-gallery" id="previewGallery"></div>
        </div>
        <div class="preview-info">
          <span class="eyebrow" id="previewCategory"></span>
          <h2 id="previewName"></h2>
          <p class="preview-model" id="previewModel"></p>
          <strong class="preview-price" id="previewPrice"></strong>
          <p class="preview-description" id="previewDescription"></p>
          <div class="preview-status">
            <span class="eyebrow">PUBLICAÇÃO</span>
            <div id="previewStatus"></div>
          </div>
          <div class="preview-specs">
            <span class="eyebrow">ESPECIFICAÇÕES</span>
            <dl id="previewSpecs"></dl>
          </div>
          <div class="preview-actions">
            <a class="admin-button primary" id="editPreview" href="#"
              >Editar produto <span>→</span></a
            ><a
              class="admin-button secondary"
              id="openSite"
              href="../index.html"
              target="_blank"
              rel="noopener"
              >Abrir no site ↗</a
            >
          </div>
        </div>
      </section>
    </div>
    <script src="js/admin/storage.js?v=retire-ring-seed-product-20261106-1"></script>
    <script src="js/admin/format.js"></script>
    <script src="js/admin/ui.js?v=remove-alliances-20261103-6"></script>
    <script src="js/admin/dashboard.js"></script>
    <script src="js/admin/produtos.js"></script>
    <script src="js/produto-form.js?v=retire-ring-seed-product-20261106-1"></script>
    <script src="js/admin/visualizacao.js"></script>
    <script src="js/configuracoes.js"></script>
    <script src="js/admin/admin.js"></script>
  </body>
</html>
