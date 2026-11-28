(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const normalizar = (texto) =>
    String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  function iniciar() {
    const tbody = document.querySelector("#productsTable tbody");
    if (!tbody) return;

    const busca = $("searchProducts");
    const status = $("filterStatus");
    const categoria = $("filterCategory");
    const exibicao = $("filterPublication");
    const ordenar = $("sortProducts");
    const contador = $("productCount");
    const tabela = $("tableWrap");
    const vazio = $("emptyProducts");
    const vazioTitulo = $("emptyProductsTitle");
    const vazioMensagem = $("emptyProductsMessage");
    const btnLimpar = $("clearProductFilters");
    const btnLimparVazio = $("emptyClearFilters");
    const btnAdicionar = $("emptyAddProduct");

    const linhas = Array.from(tbody.querySelectorAll("tr"));
    const total = linhas.length;

    // Restaura filtros da URL (?q=...&filterStatus=...&category=...)
    const params = new URLSearchParams(window.location.search);
    busca.value = params.get("q") || "";
    status.value = params.get("filterStatus") || "all";
    categoria.value = params.get("category") || "all";
    exibicao.value = params.get("filterPublication") || "all";
    ordenar.value = params.get("sort") || "updated";

    const comparadores = {
      updated: (a, b) => a.dataset.ordem - b.dataset.ordem,
      name: (a, b) => a.dataset.nome.localeCompare(b.dataset.nome, "pt-BR"),
      "price-asc": (a, b) => a.dataset.preco - b.dataset.preco,
      "price-desc": (a, b) => b.dataset.preco - a.dataset.preco,
    };

    function filtrosAtivos() {
      return (
        busca.value.trim() !== "" ||
        status.value !== "all" ||
        categoria.value !== "all" ||
        exibicao.value !== "all"
      );
    }

    function passa(linha) {
      const d = linha.dataset;
      const termo = normalizar(busca.value);

      if (termo && !normalizar(d.busca).includes(termo)) return false;
      if (status.value !== "all" && d.ativo !== status.value) return false;
      if (categoria.value !== "all" && d.categoria !== categoria.value) return false;
      if (exibicao.value === "featured" && d.destaque !== "1") return false;
      if (exibicao.value === "newArrival" && d.novidade !== "1") return false;
      return true;
    }

    function atualizarUrl() {
      const p = new URLSearchParams();
      if (busca.value.trim()) p.set("q", busca.value.trim());
      if (status.value !== "all") p.set("filterStatus", status.value);
      if (categoria.value !== "all") p.set("category", categoria.value);
      if (exibicao.value !== "all") p.set("filterPublication", exibicao.value);
      if (ordenar.value !== "updated") p.set("sort", ordenar.value);
      const qs = p.toString();
      history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
    }

    function aplicar() {
      const comparar = comparadores[ordenar.value] || comparadores.updated;

      // Reordena e mostra/esconde
      linhas.sort(comparar).forEach((linha) => {
        linha.hidden = !passa(linha);
        tbody.appendChild(linha);
      });

      const visiveis = linhas.filter((l) => !l.hidden).length;
      contador.textContent = visiveis === 1 ? "1 produto" : visiveis + " produtos";

      const ativos = filtrosAtivos();
      btnLimpar.hidden = !ativos;

      const semResultado = visiveis === 0;
      tabela.hidden = semResultado;
      vazio.hidden = !semResultado;

      if (semResultado) {
        const catalogoVazio = total === 0;
        vazioTitulo.textContent = catalogoVazio
          ? "Nenhum produto cadastrado"
          : "Nenhum produto encontrado";
        vazioMensagem.textContent = catalogoVazio
          ? "Adicione a primeira peça do catálogo."
          : "Experimente ajustar a busca ou os filtros.";
        btnLimparVazio.hidden = catalogoVazio;
        btnAdicionar.hidden = !catalogoVazio;
      }

      atualizarUrl();
    }

    function limpar() {
      busca.value = "";
      status.value = "all";
      categoria.value = "all";
      exibicao.value = "all";
      ordenar.value = "updated";
      aplicar();
      busca.focus();
    }

    busca.addEventListener("input", aplicar);
    [status, categoria, exibicao, ordenar].forEach((el) =>
      el.addEventListener("change", aplicar)
    );
    btnLimpar.addEventListener("click", limpar);
    btnLimparVazio.addEventListener("click", limpar);

    aplicar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();