(() => {
  const botao = document.querySelector('.au-toggle');
  const fundo = document.querySelector('.au-backdrop');
  if (!botao || !fundo) return;

  const definirMenu = (aberto) => {
    document.body.classList.toggle('au-menu-aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    fundo.hidden = !aberto;
  };

  botao.addEventListener('click', () => definirMenu(true));
  fundo.addEventListener('click', () => definirMenu(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('au-menu-aberto')) {
      definirMenu(false);
      botao.focus();
    }
  });

  // ao voltar para a tela grande, fecha o menu mobile
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => {
    if (e.matches) definirMenu(false);
  });
})();