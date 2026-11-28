// Filtros e ordenação da página de categoria
(() => {
  const form = document.getElementById('filtrosForm');
  const grid = document.getElementById('gridProdutos');
  if (!form || !grid) return;

  const $ = (id) => document.getElementById(id);
  const busca = $('filtroBusca');
  const precoMin = $('filtroPrecoMin');
  const precoMax = $('filtroPrecoMax');
  const promocao = $('filtroPromocao');
  const novidade = $('filtroNovidade');
  const destaque = $('filtroDestaque');
  const ordenar = $('sortProducts');
  const contador = $('categoryProductCount');
  const ativos = $('catalogActiveFilterCount');
  const vazio = $('productsEmpty');
  const toggle = $('catalogMobileToggle');
  const sidebar = $('catalogFilters');

  const cards = Array.from(grid.querySelectorAll('.card'));

  // ignora acentos e maiúsculas na busca
  const normalizar = (texto) =>
    texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const numero = (valor) => (valor === '' ? null : Number(valor));

  function filtrar() {
    const termo = normalizar(busca.value);
    const min = numero(precoMin.value);
    const max = numero(precoMax.value);
    let visiveis = 0;

    cards.forEach((card) => {
      const d = card.dataset;
      const preco = numero(d.fPreco);

      const mostrar =
        normalizar(d.fNome).includes(termo) &&
        // peças sem preço visível saem quando há filtro de preço
        (min === null || (preco !== null && preco >= min)) &&
        (max === null || (preco !== null && preco <= max)) &&
        (!promocao.checked || d.fPromocao === '1') &&
        (!novidade.checked || d.fNovidade === '1') &&
        (!destaque.checked || d.fDestaque === '1');

      card.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    contador.textContent = `${visiveis} ${visiveis === 1 ? 'peça' : 'peças'}`;
    vazio.hidden = visiveis > 0;

    const total = [
      termo !== '',
      min !== null || max !== null,
      promocao.checked,
      novidade.checked,
      destaque.checked,
    ].filter(Boolean).length;
    ativos.textContent = total ? `(${total})` : '';
  }

  function ordenarCards() {
    const criterio = ordenar.value;

    // peças sem preço vão sempre para o final na ordenação por preço
    const porPreco = (a, b, direcao) => {
      const pa = numero(a.dataset.fPreco);
      const pb = numero(b.dataset.fPreco);
      if (pa === null || pb === null) return (pa === null) - (pb === null);
      return (pa - pb) * direcao;
    };

    const comparadores = {
      'featured': (a, b) => b.dataset.fDestaque - a.dataset.fDestaque,
      'price-asc': (a, b) => porPreco(a, b, 1),
      'price-desc': (a, b) => porPreco(a, b, -1),
      // novidades primeiro; depois, o maior id (cadastro mais recente)
      'newest': (a, b) =>
        b.dataset.fNovidade - a.dataset.fNovidade || b.dataset.fId - a.dataset.fId,
    };

    [...cards].sort(comparadores[criterio]).forEach((card) => grid.appendChild(card));
  }

  form.addEventListener('input', filtrar);
  form.addEventListener('change', filtrar);
  form.addEventListener('submit', (e) => e.preventDefault());
  // o reset só limpa os campos depois do evento, por isso o setTimeout
  form.addEventListener('reset', () => setTimeout(filtrar));
  ordenar.addEventListener('change', ordenarCards);

  toggle.addEventListener('click', () => {
    const aberto = sidebar.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(aberto));
  });

  ordenarCards();
  filtrar();
})();