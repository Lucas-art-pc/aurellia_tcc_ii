// Interações da página de produto (os dados já vêm prontos do PHP)
(() => {
  const conteudo = document.getElementById('productContent');
  if (!conteudo) return; // produto não encontrado

  const $ = (id) => document.getElementById(id);
  const { id, nome, preco } = conteudo.dataset;
  const telefone = '5518998183116';

  const campoQtd = $('productQuantity');
  const quantidade = () => Math.max(1, parseInt(campoQtd.value, 10) || 1);

  $('quantityMinus').addEventListener('click', () => {
    campoQtd.value = Math.max(1, quantidade() - 1);
  });
  $('quantityPlus').addEventListener('click', () => {
    campoQtd.value = quantidade() + 1;
  });
  campoQtd.addEventListener('change', () => {
    campoQtd.value = quantidade();
  });

  // Sacola: um clique no botão padrão do carrinho para cada unidade
  // Sacola: uma única chamada, já com a quantidade escolhida
$('addProductToCart')?.addEventListener('click', () => {
  adicionarAoCarrinho(id, $('cartProxy'), quantidade());
});

  // WhatsApp
  const linkWhats = (texto) => `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
  const valor = preco
    ? Number(preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : 'sob consulta';

  $('buyProductWhatsApp').addEventListener('click', () => {
    const texto = `Olá! Quero comprar: ${nome} (cód. ${id})\nQuantidade: ${quantidade()}\nPreço unitário: ${valor}`;
    window.open(linkWhats(texto), '_blank', 'noopener');
  });
  $('productWhatsApp').href = linkWhats(`Olá! Tenho uma dúvida sobre: ${nome} (cód. ${id})`);

  // Favoritos (salvos no navegador)
  const botaoFav = $('favoriteToggle');
  const lerFavoritos = () => {
    try {
      return JSON.parse(localStorage.getItem('favoritos')) || [];
    } catch {
      return [];
    }
  };
  const pintarFavorito = (ativo) => {
    botaoFav.setAttribute('aria-pressed', String(ativo));
    botaoFav.setAttribute('aria-label', ativo ? 'Remover dos favoritos' : 'Adicionar aos favoritos');
    botaoFav.firstElementChild.textContent = ativo ? '♥' : '♡';
    botaoFav.lastElementChild.textContent = ativo ? 'Favoritado' : 'Favoritar';
  };
  botaoFav.addEventListener('click', () => {
    const lista = lerFavoritos();
    const ativo = !lista.includes(id);
    const nova = ativo ? [...lista, id] : lista.filter((item) => item !== id);
    try {
      localStorage.setItem('favoritos', JSON.stringify(nova));
    } catch {
      return;
    }
    pintarFavorito(ativo);
  });
  pintarFavorito(lerFavoritos().includes(id));

  // Ampliar imagem
  const lightbox = $('productLightbox');
  const abrir = (aberto) => {
    lightbox.hidden = !aberto;
    lightbox.classList.toggle('open', aberto);
    lightbox.setAttribute('aria-hidden', String(!aberto));
    if (aberto) {
      $('lightboxImage').src = $('productMainImage').src;
      $('lightboxImage').alt = nome;
      $('lightboxClose').focus();
    } else {
      $('productZoom').focus();
    }
  };
  $('productZoom').addEventListener('click', () => abrir(true));
  $('lightboxClose').addEventListener('click', () => abrir(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) abrir(false);
  });
})();