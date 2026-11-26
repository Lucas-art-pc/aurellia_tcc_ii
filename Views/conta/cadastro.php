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
  <title>Aurelle | Cadastro</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Italiana&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/styles.css" />
  <link rel="stylesheet" href="/styles/conta.css" />
</head>

<body class="account-body" data-page="cadastro">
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
        <h1>Crie sua conta</h1>
        <p>Tenha uma experiência ainda mais exclusiva na nossa joalheria.</p>
      </div>

      <form id="signupForm" class="auth-form" method="post" action="/cadastro" novalidate>

        <?php if ($erro): ?>
          <p class="auth-error" role="alert" style="color:#b3261e;margin:0 0 16px;">
            <?= htmlspecialchars($erro) ?>
          </p>
        <?php endif; ?>

        <div class="field">
          <label for="fullName">Nome completo</label>
          <div class="input-wrap">
            <input id="fullName" name="name_user" type="text" autocomplete="name" placeholder="Seu nome completo" required />
          </div>
          <div class="field-message"></div>
        </div>

        <div class="field">
          <label for="signupEmail">E-mail</label>
          <div class="input-wrap">
            <input id="signupEmail" name="email_user" type="email" autocomplete="email" placeholder="nome@email.com" required />
          </div>
          <div class="field-message"></div>
        </div>

        <div class="field">
          <label for="passwordCreate">Senha</label>
          <div class="input-wrap">
            <input id="passwordCreate" name="password_user" type="password" autocomplete="new-password" placeholder="Crie uma senha" required />
            <button type="button" class="password-toggle" data-password-toggle="passwordCreate" aria-label="Mostrar senha">Mostrar</button>
          </div>
          <div class="field-message"></div>
        </div>

        <div class="field full">
          <div class="password-strategy">
            <strong>Força da senha</strong>
            <div class="strength-bar">
              <div class="strength-fill"></div>
            </div>
            <ul class="password-richness">
              <li data-check="length">✓ Mínimo de 8 caracteres</li>
              <li data-check="upper">✓ Uma letra maiúscula</li>
              <li data-check="lower">✓ Uma letra minúscula</li>
              <li data-check="number">✓ Um número</li>
              <li data-check="special">✓ Um caractere especial</li>
            </ul>
          </div>
        </div>

        <button type="submit" class="auth-submit" name="criar">Criar conta</button>

        <p class="auth-foot">Já possui uma conta? <a href="/login">Entrar</a></p>
      </form>
    </main>
  </div>

  <!-- Só mantenha este script se o conta.js NÃO interceptar o submit do #signupForm
       (ele deve cuidar apenas do botão "Mostrar" e da barra de força da senha). -->
  <script src="/js/conta.js"></script>
</body>

</html>