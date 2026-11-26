<?php
if (session_status() === PHP_SESSION_NONE) session_start();
$erro = $_SESSION['erro'] ?? null;
unset($_SESSION['erro']);
?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aurelle | Entrar</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Italiana&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/styles.css" />
  <link rel="stylesheet" href="/styles/conta.css" />
</head>

<body class="account-body" data-page="login">
  <div class="account-shell">
    <header class="account-topbar">
      <a href="/" class="account-brand" aria-label="Voltar para a home">
        <span class="account-brand-mark">A</span>
        <span class="account-brand-name">AURELLE</span>
      </a>
      <div class="account-header-actions" data-account-header></div>
    </header>

    <main class="auth-shell">
      <div class="auth-brand">
        <span class="account-brand-mark">A</span>
        <span>AURELLE</span>
      </div>

      <div class="auth-header">
        <h1>Bem-vindo de volta</h1>
        <p>Entre para acessar seus favoritos e informações pessoais.</p>
      </div>

      <form class="auth-form" method="post" action="/login" novalidate>

        <?php if ($erro): ?>
          <p class="auth-error" role="alert" style="color:#b3261e;margin:0 0 16px;">
            <?= htmlspecialchars($erro) ?>
          </p>
        <?php endif; ?>

        <div class="field">
          <label for="loginEmail">E-mail</label>
          <div class="input-wrap">
            <input id="loginEmail" name="email_user" type="email" autocomplete="email" placeholder="nome@email.com" required />
          </div>
          <div class="field-message"></div>
        </div>

        <div class="field">
          <label for="loginPassword">Senha</label>
          <div class="input-wrap">
            <input id="loginPassword" name="password_user" type="password" autocomplete="current-password" placeholder="Sua senha" required />
            <button type="button" class="password-toggle" data-password-toggle="loginPassword" aria-label="Mostrar senha">Mostrar</button>
          </div>
          <div class="field-message"></div>
        </div>

        <button type="submit" class="auth-submit" name="autenticar">Entrar</button>

        <p class="auth-foot">Ainda não possui uma conta? <a href="/cadastro">Criar conta</a></p>
        <p class="auth-foot"><a href="/">Voltar para o início</a></p>
      </form>
    </main>
  </div>

  <!-- Mantenha só se o conta.js não interceptar o submit do login (apenas o botão "Mostrar"). -->
  <script src="/js/conta.js"></script>
</body>

</html>