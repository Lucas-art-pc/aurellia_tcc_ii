<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Aurelle | Coleção de semijoias</title>
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
    <meta
      name="description"
      content="Explore a coleção Aurélia e fale conosco sobre as peças pelo WhatsApp."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://images.unsplash.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles/styles.css" />
    <link rel="stylesheet" href="styles/filtros.css" />
  </head>
  <body>
    <!-- NAV -->
    <header id="nav" class="nav">
      <div class="nav-inner">
        <a href="/" class="brand">
          <span class="brand-mark" aria-hidden="true">A</span>
          <span class="brand-name">AURELLE</span>
        </a>
        <nav id="mainMenu" class="nav-links" aria-label="Navegação principal">
          <a href="/" aria-current="page">Início</a>
          <a href="/aneis">Anéis</a>
          <a href="/brincos">Brincos</a>
          <a href="/colares">Colares</a>
          <a href="/pulseiras">Pulseiras</a>
          <a href="/contato">Historia</a>
        </nav>
        <div class="nav-actions">
          <div class="account-trigger" data-account-trigger-wrap>
            <button
              type="button"
              class="icon-btn account-btn"
              data-account-trigger
              aria-label="Entrar na minha conta"
            >
              <svg class="account-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6.5 7a6.5 6.5 0 0 1 13 0"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              class="icon-btn logout-btn"
              data-logout-btn
              aria-label="Sair da conta"
              title="Sair"
              hidden
            >
              <svg class="account-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
          <button
            class="icon-btn cart"
            type="button"
            aria-label="Abrir sacola"
            aria-controls="cartPanel"
            aria-expanded="false"
          >
            <svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3.5 4.5h2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.2a1.6 1.6 0 0 0 1.6-1.3l1.4-6.8H6.2"
              />
              <circle cx="9.5" cy="19.5" r="1" />
              <circle cx="17.5" cy="19.5" r="1" />
            </svg>
            <span class="cart-dot" aria-live="polite">0</span>
          </button>
          <button
            id="burger"
            class="burger"
            type="button"
            aria-label="Abrir menu"
            aria-controls="mainMenu"
            aria-expanded="false"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <button
        class="mobile-menu-scrim"
        type="button"
        aria-label="Fechar menu"
        tabindex="-1"
        hidden
      ></button>
    </header>