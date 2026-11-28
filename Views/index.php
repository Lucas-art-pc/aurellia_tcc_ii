<?php require_once __DIR__ . "/Layout/header.php" ?>
<!-- HERO -->
<section id="home" class="hero" aria-label="Campanha Aurélia">
  <div class="hero-bg" aria-hidden="true">
    <div class="hero-bg-layer"></div>
    <div class="hero-bg-layer"></div>
  </div>
  <div class="hero-transition-veil" aria-hidden="true"></div>

  <div class="hero-content" id="heroContent">
    <span class="eyebrow hero-eyebrow">— Anéis Aurelle</span>
    <h1 class="hero-title" id="heroTitle">
      <span class="hero-title-line">Anéis para marcar</span>
      <span class="hero-title-line"><em>bons momentos.</em></span>
    </h1>
    <p class="hero-sub" id="heroDescription">
      Há mais de 30 anos, ajudamos você a escolher peças especiais, com
      atenção ao seu estilo e a cada detalhe.
    </p>
  </div>
  <div
    class="hero-controls"
    id="heroControls"
    role="group"
    aria-label="Navegação dos destaques"
    hidden>
    <div
      class="hero-pagination"
      id="heroPagination"
      role="group"
      aria-label="Selecionar slide da campanha"></div>
  </div>
</section>

<div
  class="brand-marquee"
  role="region"
  aria-label="Design para todos os dias. Seu estilo, seu brilho. Detalhes que falam.">
  <div class="brand-marquee-track" aria-hidden="true">
    <div class="brand-marquee-group">
      <span>Design para todos os dias</span><i>✦</i>
      <span>Seu estilo, seu brilho</span><i>✦</i>
      <span>Detalhes que falam</span><i>✦</i>
    </div>
    <div class="brand-marquee-group">
      <span>Design para todos os dias</span><i>✦</i>
      <span>Seu estilo, seu brilho</span><i>✦</i>
      <span>Detalhes que falam</span><i>✦</i>
    </div>

    <div class="brand-marquee-group">
      <span>Design para todos os dias</span><i>✦</i>
      <span>Seu estilo, seu brilho</span><i>✦</i>
      <span>Detalhes que falam</span><i>✦</i>
    </div>
  </div>
</div>

<!-- SOBRE A COLEÇÃO -->
<section
  class="category-section"
  id="categorias"
  aria-labelledby="categoryTitle">
  <div class="category-heading">
    <div>
      <span class="eyebrow">— Explore</span>
      <h2 id="categoryTitle">Encontre a sua <em>peça.</em></h2>
    </div>
    <div class="category-controls" aria-label="Navegação das categorias">
      <button
        class="category-arrow"
        id="categoryPrev"
        type="button"
        aria-label="Categorias anteriores">
        ←
      </button>
      <button
        class="category-arrow"
        id="categoryNext"
        type="button"
        aria-label="Próximas categorias">
        →
      </button>
    </div>
  </div>
  <div
    class="category-track"
    id="categoryTrack"
    tabindex="0"
    aria-label="Categorias de produtos"></div>
</section>

<!-- PRODUTOS -->
<section id="produtos" class="produtos">
  <div class="section-head reveal-up">
    <span class="eyebrow">Destaques </span>
    <h2>Produtos em <em>destaque.</em></h2>
    <p>Aqui estão os produtos que mais chamam atenção.</p>
  </div>

  <div class="product-carousel" id="newArrivalsCarousel">
    <section
      class="category-page-products"
      id="categoryProducts"
      aria-label="Produtos desta categoria">
      <div class="grid-produtos" id="gridProdutos" aria-live="polite">
        <?php foreach (array_values($destaques) as $indice => $brinco): ?>
          <?php
          $id     = (int) $brinco->getId();
          $nome   = htmlspecialchars($brinco->getNome());
          $imagem = htmlspecialchars($brinco->getImagem());
          $link   = 'produto?id=' . $id;
          $mostrarPreco = $brinco->isExibirPreco() && !$brinco->isSobConsulta();
          ?>
          <article class="card product-card-reveal in" style="--card-index:<?= $indice ?>">
            <a class="card-detail-link card-img image-frame" href="<?= $link ?>" aria-label="Ver detalhes: <?= $nome ?>">

              <?php if ($brinco->isDestaque() || $brinco->isNovidade()): ?>
                <span class="card-tags">
                  <?php if ($brinco->isDestaque()): ?>
                    <span class="card-tag">Em destaque</span>
                  <?php endif; ?>
                  <?php if ($brinco->isNovidade()): ?>
                    <span class="card-tag card-tag-new">Novidade</span>
                  <?php endif; ?>
                </span>
              <?php endif; ?>

              <img class="card-photo-primary is-loaded" src="<?= $imagem ?>" alt="<?= $nome ?>" loading="lazy" decoding="async">
            </a>

            <div class="card-body">
              <span class="card-cat"><?= htmlspecialchars($brinco->getCategoria()) ?></span>
              <h3 class="card-title">
                <a class="card-title-link" href="<?= $link ?>"><?= $nome ?></a>
              </h3>

              <div class="card-price">
                <?php if ($brinco->isSobConsulta()): ?>
                  <b>Sob consulta</b>
                <?php elseif ($mostrarPreco && $brinco->isEmPromocao()): ?>
                  <b>R$&nbsp;<?= number_format($brinco->getPrecoPromocional(), 2, ',', '.') ?></b>
                  <s>R$&nbsp;<?= number_format($brinco->getPreco(), 2, ',', '.') ?></s>
                <?php elseif ($mostrarPreco): ?>
                  <b>R$&nbsp;<?= number_format($brinco->getPreco(), 2, ',', '.') ?></b>
                <?php endif; ?>
              </div>

              <?php
              $precoFinal = $brinco->isEmPromocao() ? $brinco->getPrecoPromocional() : $brinco->getPreco();
              ?>
              <div class="card-actions">
                <?php $precoFinal = $brinco->isEmPromocao() ? $brinco->getPrecoPromocional() : $brinco->getPreco(); ?>


              </div>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
      <button
        class="product-carousel-arrow"
        id="newArrivalsPrevious"
        type="button"
        aria-label="Novidades anteriores"
        hidden>
        ←
      </button>
      <div
        class="featured-grid"
        id="newArrivalsGrid"
        tabindex="0"
        role="region"
        aria-label="Novidades da loja"
        hidden></div>
      <button
        class="product-carousel-arrow"
        id="newArrivalsNext"
        type="button"
        aria-label="Próximas novidades"
        hidden>
        →
      </button>
  </div>
  <p class="novelties-empty" id="newArrivalsEmpty">
    Em breve, novas peças por aqui. Acompanhe as novidades da loja.
  </p>
</section>
</section>

<!-- NOVIDADES -->
<section
  class="novelties-section"
  id="novidades"
  aria-labelledby="noveltiesTitle">
  <div class="section-head reveal-up">
    <span class="eyebrow">Novidades</span>
    <h2 id="noveltiesTitle">Novidades da <em>loja.</em></h2>
    <p>Conheça as peças que acabaram de chegar à coleção.</p>
  </div>
  <div class="product-carousel" id="newArrivalsCarousel">
    <section
      class="category-page-products"
      id="categoryProducts"
      aria-label="Produtos desta categoria">
      <div class="grid-produtos" id="gridProdutos" aria-live="polite">
        <?php foreach (array_values($novidades) as $indice => $brinco): ?>
          <?php
          $id     = (int) $brinco->getId();
          $nome   = htmlspecialchars($brinco->getNome());
          $imagem = htmlspecialchars($brinco->getImagem());
          $link   = 'produto?id=' . $id;

          $pastaFotos = '/uploads/produtos/';

            $arquivo = (string) $brinco->getImagem();
            if (!preg_match('#^(https?://|data:)#', $arquivo)) {
              // se o banco já guarda a pasta (ex.: images/anel.jpg), só garante a barra inicial
              $arquivo = str_contains($arquivo, '/')
                ? '/' . ltrim($arquivo, '/')
                : $pastaFotos . $arquivo;
            }
          $mostrarPreco = $brinco->isExibirPreco() && !$brinco->isSobConsulta();
          ?>
          <article class="card product-card-reveal in" style="--card-index:<?= $indice ?>">
            <a class="card-detail-link card-img image-frame" href="<?= $link ?>" aria-label="Ver detalhes: <?= $nome ?>">

              <?php if ($brinco->isDestaque() || $brinco->isNovidade()): ?>
                <span class="card-tags">
                  <?php if ($brinco->isDestaque()): ?>
                    <span class="card-tag">Em destaque</span>
                  <?php endif; ?>
                  <?php if ($brinco->isNovidade()): ?>
                    <span class="card-tag card-tag-new">Novidade</span>
                  <?php endif; ?>
                </span>
              <?php endif; ?>

              <img class="card-photo-primary is-loaded" src="<?= $arquivo ?>" alt="<?= $nome ?>" loading="lazy" decoding="async">
            </a>

            <div class="card-body">
              <span class="card-cat"><?= htmlspecialchars($brinco->getCategoria()) ?></span>
              <h3 class="card-title">
                <a class="card-title-link" href="<?= $link ?>"><?= $nome ?></a>
              </h3>

              <div class="card-price">
                <?php if ($brinco->isSobConsulta()): ?>
                  <b>Sob consulta</b>
                <?php elseif ($mostrarPreco && $brinco->isEmPromocao()): ?>
                  <b>R$&nbsp;<?= number_format($brinco->getPrecoPromocional(), 2, ',', '.') ?></b>
                  <s>R$&nbsp;<?= number_format($brinco->getPreco(), 2, ',', '.') ?></s>
                <?php elseif ($mostrarPreco): ?>
                  <b>R$&nbsp;<?= number_format($brinco->getPreco(), 2, ',', '.') ?></b>
                <?php endif; ?>
              </div>

              <?php
              $precoFinal = $brinco->isEmPromocao() ? $brinco->getPrecoPromocional() : $brinco->getPreco();
              ?>
              <div class="card-actions">
                <?php $precoFinal = $brinco->isEmPromocao() ? $brinco->getPrecoPromocional() : $brinco->getPreco(); ?>


              </div>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
      <button
        class="product-carousel-arrow"
        id="newArrivalsPrevious"
        type="button"
        aria-label="Novidades anteriores"
        hidden>
        ←
      </button>
      <div
        class="featured-grid"
        id="newArrivalsGrid"
        tabindex="0"
        role="region"
        aria-label="Novidades da loja"
        hidden></div>
      <button
        class="product-carousel-arrow"
        id="newArrivalsNext"
        type="button"
        aria-label="Próximas novidades"
        hidden>
        →
      </button>
  </div>
  <p class="novelties-empty" id="newArrivalsEmpty">
    Em breve, novas peças por aqui. Acompanhe as novidades da loja.
  </p>
</section>

<!-- CONTATO -->
<main class="contact-section" id="contato">
  <div class="section-top">
    <span class="top-line"></span>
    <span class="eyebrow">FALE COM A AURELLE</span>
  </div>

  <header class="intro">
    <h1>
      FALE COM A<br />
      EQUIPE.
    </h1>
    <p>
      Ficou com alguma dúvida? Nossa equipe está à disposição para
      conversar, tirar suas dúvidas e ajudar você a escolher o modelo ideal.
    </p>
  </header>

  <div class="contact-grid">
    <!-- WhatsApp -->
    <a
      class="contact-card whatsapp-card"
      href="https://wa.me/18996485507"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Moblyt pelo WhatsApp">
      <span class="card-symbol" aria-hidden="true">↗</span>

      <div class="card-content">
        <span class="card-label">ATENDIMENTO DIRETO</span>
        <h2>WHATSAPP</h2>
        <span class="card-info">(18) 99641-7009</span>
      </div>

      <span class="card-arrow" aria-hidden="true">↗</span>
    </a>

    <!-- Instagram -->
    <a
      class="instagram-card"
      href="https://instagram.com/moblyt.oficial"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Acessar o Instagram da Moblyt">
      <div class="instagram-copy">
        <span class="card-label">NOVIDADES E REFERÊNCIAS</span>
        <h2>INSTAGRAM</h2>
        <span class="card-info">@AURELLE</span>
      </div>

      <span class="card-arrow instagram-arrow" aria-hidden="true">↗</span>
    </a>
  </div>
</main>

<!-- FOOTER -->
<?php require_once __DIR__ . "/Layout/footer.php" ?>

<!-- SACOLA -->
<?php require_once __DIR__ . "/Components/modal-carrinho.php" ?>

</body>

</html>