<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#f5f0e6" />
    <title>Acesso administrativo | Aurélia</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles/admin.css?v=admin-login-20261027-2" />
    <link
      rel="stylesheet"
      href="styles/responsive.css?v=admin-refinement-20261020-2"
    />
  </head>
  <body class="login-page">
    <main class="login-shell" data-admin-page="login">
      <a class="admin-brand login-brand" href="../index.html"
        ><span class="brand-mark">A</span
        ><span class="brand-name">AURELLE</span></a
      >
      <div class="login-card">
        <span class="eyebrow">— ATELIER DIGITAL</span>
        <h1>Bem-vinda de volta</h1>
        <p>Entre com suas credenciais para acessar a gestão da coleção.</p>
        <form id="loginForm">
          <label class="form-field"
            ><span>E-mail ou usuário</span
            ><input
              id="username"
              name="username"
              type="text"
              inputmode="email"
              autocomplete="username"
              placeholder="admin@aurelia.com.br"
              required
          /></label>
          <label class="form-field password-field"
            ><span>Senha</span
            ><input
              id="password"
              name="password"
              type="password"
              autocomplete="current-password"
              placeholder="Sua senha"
              required
            /><button
              id="togglePassword"
              type="button"
              aria-label="Mostrar senha"
              aria-controls="password"
              aria-pressed="false"
            >
              Mostrar
            </button></label
          >
          <p class="form-error" id="loginError" role="alert"></p>
          <button class="admin-button primary login-submit" type="submit">
            <span>Entrar no painel</span>
          </button>
        </form>
        <details class="login-demo">
          <summary>Acesso de demonstração</summary>
          <p>
            Usuário: <b>admin@aurelia.com.br</b><br />Senha: <b>aurelia2026</b>
          </p>
        </details>
      </div>
      <p class="login-footer">© 2026 Aurélia · Acesso reservado</p>
    </main>
    <script src="js/admin/storage.js?v=retire-ring-seed-product-20261106-1"></script>
    <script src="js/admin/admin.js"></script>
  </body>
</html>
