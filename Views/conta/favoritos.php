<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aurelle | Favoritos</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Italiana&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css" />
  <link rel="stylesheet" href="css/conta.css?v=account-reference-20261116-13" />
</head>
<body class="account-body account-area-body" data-page="favoritos">
  <div class="account-shell">
    <header class="account-topbar">
      <a href="../index.html" class="account-brand" aria-label="Voltar para a home">
        <span class="account-brand-mark">A</span>
        <span class="account-brand-name">AURELLE</span>
      </a>
      <div class="account-header-actions" data-account-header></div>
    </header>

    <div class="account-layout">
      <aside class="account-sidebar">
        <div class="brand-block">
          <span class="account-home-avatar" aria-hidden="true">
            <svg viewBox="0 0 64 64" focusable="false">
              <circle cx="32" cy="23" r="13"></circle>
              <path d="M8 59c1.8-13 10.7-20 24-20s22.2 7 24 20"></path>
            </svg>
          </span>
          <span class="account-sidebar-greeting">Olá, <span data-user-first-name>!</span></span>
        </div>
        <nav class="account-nav" aria-label="Menu da conta">
          <a href="dados.html" data-navigate="dados">Dados pessoais</a>
          <a href="favoritos.html" class="active" data-navigate="favoritos">Favoritos</a>
        </nav>
        <div class="account-sidebar-footer">
          <button type="button" data-logout> Sair </button>
        </div>
      </aside>

      <main class="account-main">
        <a class="account-home-link" href="../index.html">← Voltar para a loja</a>
        <header class="page-intro">
          <h2>Meus favoritos</h2>
        </header>
        <div id="favoritesList" class="favorite-grid"></div>
      </main>
    </div>
  </div>

  <script src="js/conta.js?v=account-header-links-20261116-1"></script>
</body>
</html>
