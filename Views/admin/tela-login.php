<?php
if (session_status() === PHP_SESSION_NONE) session_start();
$erro = $_SESSION['erro_admin'] ?? null;
unset($_SESSION['erro_admin']);
?>
<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f5f0e6" />
  <title>Acesso administrativo | Aurelle</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Italiana&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="/styles/admin.css?v=admin-login-20261027-2" />
  <link rel="stylesheet" href="/styles/responsive.css?v=admin-refinement-20261020-2" />
</head>

<body class="login-page">
  <main class="login-shell" data-admin-page="login">
    <a class="admin-brand login-brand" href="/">
      <span class="brand-mark">A</span>
      <span class="brand-name">AURELLE</span>
    </a>

    <div class="login-card">
      <span class="eyebrow">— ATELIER DIGITAL</span>
      <h1>Bem-vinda de volta</h1>
      <p>Entre com suas credenciais para acessar a gestão da coleção.</p>

      <form method="post" action="/login-admin">
        <label class="form-field">
          <span>E-mail ou usuário</span>
          <input
            id="username"
            name="email_user"
            type="text"
            inputmode="email"
            autocomplete="username"
            placeholder="admin@aurelle.com.br"
            required />
        </label>

        <label class="form-field password-field">
          <span>Senha</span>
          <input
            id="password"
            name="password_user"
            type="password"
            autocomplete="current-password"
            placeholder="Sua senha"
            required />
          <button
            id="togglePassword"
            type="button"
            aria-label="Mostrar senha"
            aria-controls="password"
            aria-pressed="false">
            Mostrar
          </button>
        </label>

        <p class="form-error" id="loginError" role="alert"><?= $erro ? htmlspecialchars($erro) : '' ?></p>

        <button class="admin-button primary login-submit" type="submit" name="autenticar">
          <span>Entrar no painel</span>
        </button>
      </form>
    </div>

    <p class="login-footer">© 2026 Aurelle · Acesso reservado</p>
  </main>

  <!-- Atenção: se o admin.js interceptar o submit deste form (preventDefault + localStorage),
       o login nunca chega ao PHP. Mantenha nele só o botão "Mostrar" senha. -->
  <script src="/js/admin/admin.js"></script>
</body>

</html>