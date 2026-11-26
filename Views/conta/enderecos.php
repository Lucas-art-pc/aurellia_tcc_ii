<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aurelle | Endereços</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Italiana&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css" />
  <link rel="stylesheet" href="css/conta.css?v=account-reference-20261116-13" />
</head>
<body class="account-body account-area-body" data-page="enderecos">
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
          <a href="favoritos.html" data-navigate="favoritos">Favoritos</a>
        </nav>
        <div class="account-sidebar-footer">
          <button type="button" data-logout> Sair </button>
        </div>
      </aside>

      <main class="account-main">
        <a class="account-home-link" href="../index.html">← Voltar para a loja</a>
        <header class="page-intro">
          <h2>Meus endereços</h2>
          <p>Gerencie seus locais preferidos para entrega.</p>
        </header>

        <section class="account-panel">
          <form id="addressForm" class="auth-form" method="post">
            <input id="addressId" name="id" type="hidden" />
            <div class="form-grid">
              <div class="field">
                <label for="addressLabel">Apelido</label>
                <div class="input-wrap"><input id="addressLabel" name="label" type="text" placeholder="Casa, trabalho, etc." required /></div>
              </div>
              <div class="field">
                <label for="addressName">Destinatário</label>
                <div class="input-wrap"><input id="addressName" name="name" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressCep">CEP</label>
                <div class="input-wrap"><input id="addressCep" name="cep" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressStreet">Rua</label>
                <div class="input-wrap"><input id="addressStreet" name="street" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressNumber">Número</label>
                <div class="input-wrap"><input id="addressNumber" name="number" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressComplement">Complemento</label>
                <div class="input-wrap"><input id="addressComplement" name="complement" type="text" /></div>
              </div>
              <div class="field">
                <label for="addressNeighborhood">Bairro</label>
                <div class="input-wrap"><input id="addressNeighborhood" name="neighborhood" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressCity">Cidade</label>
                <div class="input-wrap"><input id="addressCity" name="city" type="text" required /></div>
              </div>
              <div class="field">
                <label for="addressState">Estado</label>
                <div class="input-wrap">
                  <select id="addressState" name="state" required>
                    <option value="">Selecione</option>
                    <option>SP</option>
                    <option>RJ</option>
                    <option>MG</option>
                    <option>RS</option>
                    <option>PR</option>
                    <option>SC</option>
                  </select>
                </div>
              </div>
              <div class="field full checkbox-row">
                <input id="primaryAddress" name="primary" type="checkbox" />
                <label for="primaryAddress">Definir como endereço principal</label>
              </div>
            </div>
            <div class="form-actions">
              <button type="button" class="secondary-btn" data-cancel-address-edit hidden>Cancelar edição</button>
              <button type="submit" class="primary-btn">Salvar endereço</button>
            </div>
          </form>
        </section>

        <section class="account-panel account-address-list-panel">
          <div class="account-panel-header">
            <h2>Lista de endereços</h2>
          </div>
          <div id="addressList" class="address-list"></div>
        </section>
      </main>
    </div>
  </div>

  <script src="js/conta.js?v=account-header-links-20261116-1"></script>
</body>
</html>
