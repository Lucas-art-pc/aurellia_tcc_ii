<?php require_once __DIR__ . "/Layout/header.php" ?>

    <main class="category-page-main story-page-main" id="historia">
      <nav class="breadcrumbs" aria-label="Caminho da página">
        <a href="/">Início</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nossa história</span>
      </nav>

      <section class="story-intro" aria-labelledby="storyTitle">
        <div class="story-intro-copy">
          <span class="eyebrow">— Nossa história</span>
          <h1 id="storyTitle">Criando espaço para <em>novas histórias.</em></h1>
          <p>
            A AURELLE nasceu de uma paixão: encontrar beleza nos detalhes e
            compartilhar essa beleza com pessoas especiais. Desde o começo,
            buscamos fazer de cada escolha uma experiência próxima, cuidadosa e
            cheia de significado.
          </p>
          <p>
            Reunimos anéis, pulseiras, brincos e colares para acompanhar
            diferentes estilos e fases da vida. Uma peça pode celebrar uma
            conquista, guardar a lembrança de alguém querido ou simplesmente
            trazer brilho a um dia comum. É assim que a AURELLE se aproxima de
            cada história: valorizando os momentos e as pessoas que dão sentido
            a eles.
          </p>
          <div class="story-actions">
            <a class="btn btn-gold" href="index.html#produtos"
              >Conheça os destaques da loja <span aria-hidden="true">→</span></a
            >
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
   <?php require_once __DIR__ . "/Layout/footer.php" ?>

    <!-- SACOLA -->
    <?php require_once __DIR__ . "/Components/modal-carrinho.php" ?>
    
  </body>
</html>
