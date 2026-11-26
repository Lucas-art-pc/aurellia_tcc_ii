(function () {
  "use strict";

  const app = document.querySelector("[data-admin-page]");
  if (!app) return;

  if (app.dataset.adminPage === "login") {
    if (window.AureliaAuth.isAuthenticated()) window.location.replace("dashboard");
    const form = document.getElementById("loginForm");
    const password = document.getElementById("password");
    document.getElementById("togglePassword").addEventListener("click", event => {
      const visible = password.type === "password";
      password.type = visible ? "text" : "password";
      event.currentTarget.textContent = visible ? "Ocultar" : "Mostrar";
      event.currentTarget.setAttribute("aria-label", visible ? "Ocultar senha" : "Mostrar senha");
      event.currentTarget.setAttribute("aria-pressed", String(visible));
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const button = form.querySelector('[type="submit"]');
      const error = document.getElementById("loginError");
      error.textContent = "";
      button.disabled = true;
      button.classList.add("loading");
      button.querySelector("span").textContent = "Verificando...";
      window.setTimeout(() => {
        const ok = window.AureliaAuth.login(document.getElementById("username").value, password.value);
        if (ok) {
          window.location.assign("dashboard");
          return;
        }
        error.textContent = "E-mail ou senha incorretos.";
        button.disabled = false;
        button.classList.remove("loading");
        button.querySelector("span").textContent = "Entrar no painel";
      }, 450);
    });
    return;
  }

  window.AureliaAuth.requireAuth();
  window.AureliaUI.loadAdminLayout();
  const page = app.dataset.adminPage;
  if (page === "dashboard") window.AureliaDashboard.init();
  if (page === "products") window.AureliaProductsPage.init();
  if (page === "add" || page === "edit") window.AureliaProductForm.init(page);
  if (page === "preview") window.AureliaPreview.init();
  if (page === "settings") window.AureliaSettings.init();
}());
