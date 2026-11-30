<?php require_once __DIR__ . "/Layout/header.php" ?>

    <main class="category-page-main" id="contato">
      <nav class="breadcrumbs" aria-label="Caminho da página">
        <a href="/">Início</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contato</span>
      </nav>

      <section class="contato" aria-labelledby="contatoTitle">
        <div class="contato-escrever">
          <h1 id="contatoTitle">Fale com a <em>Aurelle</em></h1>
          <p class="contato-lead">
            Pergunte sobre uma peça, um pedido ou os cuidados com a sua joia.
            A conversa continua no WhatsApp.
          </p>

          <form id="contatoForm">
            <fieldset class="contato-assuntos">
              <legend>Sobre o que é?</legend>
              <label><input type="radio" name="assunto" value="uma peça" checked /><span>Uma peça</span></label>
              <label><input type="radio" name="assunto" value="meu pedido" /><span>Meu pedido</span></label>
              <label><input type="radio" name="assunto" value="cuidados com a joia" /><span>Cuidados</span></label>
              <label><input type="radio" name="assunto" value="outro assunto" /><span>Outro</span></label>
            </fieldset>

            <label class="contato-campo">
              <span>Seu nome</span>
              <input type="text" name="nome" maxlength="80" autocomplete="name" pattern=".*\S.*" required />
            </label>

            <label class="contato-campo">
              <span>Sua mensagem</span>
              <textarea name="mensagem" rows="3" maxlength="500" required></textarea>
            </label>

            <button class="btn btn-gold" type="submit">Enviar pelo WhatsApp</button>
          </form>
        </div>

        <aside class="contato-previa" aria-label="Prévia da mensagem">
          <h2>É assim que sua mensagem vai chegar</h2>
          <p class="contato-balao" id="contatoPrevia"></p>
          <div class="contato-direto">
            <p>Prefere escrever direto?</p>
            <a href="https://wa.me/5518996485507" target="_blank" rel="noopener">(18) 99648 - 5507</a>
          </div>
        </aside>
      </section>
    </main>

    <style>
      .contato {
        --tinta: #2f2a24;
        --suave: #6f665a;
        --ouro: #8a6a3b;
        --linha: #cfc2a8;
        --veludo: #3b2231;
        --papel: #fbf7ee;
        display: grid;
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
        box-sizing: border-box;
        width: min(1080px, 100% - 32px);
        margin: 24px auto 80px;
        border: 1px solid var(--linha);
        color: var(--tinta);
        font-family: Inter, sans-serif;
      }
      .contato *, .contato *::before { box-sizing: border-box; }

      .contato-escrever { padding: clamp(24px, 5vw, 56px); }
      .contato h1 {
        margin: 0 0 12px;
        font: 400 clamp(2.4rem, 5vw, 3.6rem)/1.05 "Cormorant Garamond", serif;
      }
      .contato-lead { max-width: 42ch; margin: 0 0 32px; line-height: 1.6; color: var(--suave); }
      .contato form { display: grid; gap: 24px; justify-items: start; }

      .contato-assuntos { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
      .contato-assuntos legend { margin-bottom: 10px; padding: 0; font-size: 14px; }
      .contato-assuntos label { position: relative; cursor: pointer; }
      .contato-assuntos input { position: absolute; opacity: 0; }
      .contato-assuntos span {
        display: block;
        padding: 9px 16px;
        border: 1px solid var(--linha);
        border-radius: 999px;
        font-size: 14px;
      }
      .contato-assuntos input:checked + span { border-color: var(--veludo); background: var(--veludo); color: var(--papel); }
      .contato-assuntos input:focus-visible + span { outline: 2px solid var(--ouro); outline-offset: 2px; }

      .contato-campo { display: grid; gap: 4px; width: 100%; font-size: 14px; }
      .contato-campo input,
      .contato-campo textarea {
        width: 100%;
        padding: 8px 0;
        border: 0;
        border-bottom: 1px solid var(--linha);
        border-radius: 0;
        background: transparent;
        color: inherit;
        font: 16px Inter, sans-serif;
        resize: vertical;
      }
      .contato-campo input:focus,
      .contato-campo textarea:focus { outline: 0; border-bottom-color: var(--ouro); box-shadow: 0 1px 0 var(--ouro); }

      .contato-previa {
        display: flex;
        flex-direction: column;
        padding: clamp(24px, 4vw, 44px);
        background: var(--veludo);
        color: var(--papel);
      }
      .contato-previa h2 {
        margin: 0 0 24px;
        color: inherit;
        font: 400 1.5rem/1.3 "Cormorant Garamond", serif;
      }
      .contato-balao {
        position: relative;
        align-self: flex-end;
        max-width: 100%;
        margin: 0 8px 40px 0;
        padding: 16px 18px;
        border-radius: 16px 0 16px 16px;
        background: var(--papel);
        color: var(--tinta);
        font-size: 15px;
        line-height: 1.55;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
      .contato-balao::before {
        content: "";
        position: absolute;
        top: 0;
        right: -8px;
        border-top: 10px solid var(--papel);
        border-right: 8px solid transparent;
      }
      .contato-direto { margin-top: auto; }
      .contato-direto p { margin: 0 0 4px; font-size: 14px; opacity: .8; }
      .contato-direto a { color: inherit; font: 500 1.7rem "Cormorant Garamond", serif; font-variant-numeric: lining-nums; }
      .contato-direto a:focus-visible { outline: 2px solid var(--papel); outline-offset: 3px; }

      @media (max-width: 760px) {
        .contato { grid-template-columns: minmax(0, 1fr); }
        .contato .btn { width: 100%; }
      }
    </style>

    <script>
      (() => {
        const form = document.getElementById("contatoForm");
        const previa = document.getElementById("contatoPrevia");

        const montarMensagem = () => {
          const { nome, assunto, mensagem } = Object.fromEntries(new FormData(form));
          return `Olá! Meu nome é ${nome.trim() || "…"}.\nQuero falar sobre ${assunto}.\n\n${mensagem.trim() || "…"}`;
        };
        const atualizar = () => { previa.textContent = montarMensagem(); };

        form.addEventListener("input", atualizar);
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          window.open(
            `https://wa.me/5518996485507?text=${encodeURIComponent(montarMensagem())}`,
            "_blank",
            "noopener"
          );
        });
        atualizar();
      })();
    </script>

    <!-- FOOTER -->
    <?php require_once __DIR__ . "/Layout/footer.php" ?>

    <!-- SACOLA -->
    <?php require_once __DIR__ . "/Components/modal-carrinho.php" ?>

  </body>
</html>