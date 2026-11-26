<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aurelle | Dados pessoais</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Italiana&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles/styles.css" />
  <link rel="stylesheet" href="css/conta.css?v=account-reference-20261116-13" />
</head>
<body class="account-body account-area-body" data-page="dados">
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
          <a href="dados.html" class="active" data-navigate="dados">Dados pessoais</a>
          <a href="favoritos.html" data-navigate="favoritos">Favoritos</a>
        </nav>
        <div class="account-sidebar-footer">
          <button type="button" data-logout> Sair </button>
        </div>
      </aside>

      <main class="account-main">
        <a class="account-home-link" href="../index.html">← Voltar para a loja</a>
        <header class="page-intro">
          <h2>Dados pessoais</h2>
        </header>

        <section class="account-profile-view" aria-label="Resumo dos dados pessoais">
          <dl class="account-profile-summary">
            <div><dt>Nome</dt><dd data-profile-first-name></dd></div>
            <div><dt>Sobrenome</dt><dd data-profile-last-name></dd></div>
            <div class="account-profile-email"><dt>Email</dt><dd data-profile-email></dd></div>
            <div><dt>CPF</dt><dd data-profile-cpf></dd></div>
            <div><dt>Gênero</dt><dd data-profile-gender></dd></div>
            <div><dt>Data de nascimento</dt><dd data-profile-birth></dd></div>
            <div><dt>Telefone</dt><dd data-profile-phone></dd></div>
          </dl>
          <button type="button" class="account-profile-edit" data-edit-profile>EDITAR</button>
        </section>

        <section class="account-panel account-profile-editor" hidden>
          <form id="profileForm" class="auth-form" method="post" novalidate>
            <div class="form-grid">
              <div class="field full">
                <label for="profileName">Nome completo</label>
                <div class="input-wrap"><input id="profileName" name="name" type="text" /></div>
              </div>
              <div class="field">
                <label for="profileCpf">CPF</label>
                <div class="input-wrap"><input id="profileCpf" name="cpf" type="text" /></div>
              </div>
              <div class="field">
                <label for="profileGender">Gênero</label>
                <div class="input-wrap"><input id="profileGender" name="gender" type="text" autocomplete="sex" /></div>
              </div>
              <div class="field">
                <label for="profileBirth">Data de nascimento</label>
                <div class="input-wrap"><input id="profileBirth" name="birth" type="date" /></div>
              </div>
              <div class="field">
                <label for="profilePhone">Celular</label>
                <div class="input-wrap"><input id="profilePhone" name="phone" type="tel" /></div>
              </div>
              <div class="field full">
                <label for="profileEmail">E-mail</label>
                <div class="input-wrap"><input id="profileEmail" name="email" type="email" placeholder="seu@email.com" /></div>
              </div>
            </div>
            <div class="form-actions">
              <span class="field-message" id="profileStatus"></span>
              <button type="submit" class="primary-btn">Salvar alterações</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  </div>

  <script src="js/conta.js?v=account-header-links-20261116-1"></script>
</body>
</html>
