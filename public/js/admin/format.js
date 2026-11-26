(function () {
  "use strict";
  const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  window.AureliaFormat = {
    currency: value => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
    date: value => value ? dateFormat.format(new Date(value)) : "—",
    relative: value => {
      const diff = Date.now() - new Date(value).getTime();
      if (!Number.isFinite(diff) || diff < 0) return "agora";
      if (diff < 60000) return "agora";
      if (diff < 3600000) return `há ${Math.floor(diff / 60000)} min`;
      if (diff < 86400000) return `há ${Math.floor(diff / 3600000)} h`;
      return `há ${Math.floor(diff / 86400000)} dias`;
    }
  };
}());
