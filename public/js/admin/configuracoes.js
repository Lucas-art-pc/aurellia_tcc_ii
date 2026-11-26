(function () {
  "use strict";
  function init() {
    const form = document.getElementById("settingsForm");
    const defaults = { adminName: "Administradora", username: "admin@aurelia.com.br", company: "Aurélia", whatsapp: "(31) 99999-0000", instagram: "@aurelia", address: "Belo Horizonte, MG", theme: "light", notifications: true };
    const settings = window.AureliaStorage.readValue("aureliaAdminSettings", defaults);
    applyTheme(settings.theme);
    Object.entries(settings).forEach(([key, value]) => {
      const input = form.elements[key];
      if (input) {
        if (input.type === "checkbox") input.checked = Boolean(value);
        else input.value = value;
      }
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      data.notifications = form.elements.notifications.checked;
      const password = form.elements.newPassword.value;
      const confirmation = form.elements.confirmPassword.value;
      if (password && password !== confirmation) {
        window.AureliaUI.toast("A confirmação de senha não corresponde.", "error");
        return;
      }
      try {
        const credentials = window.AureliaStorage.readValue("aureliaAdminCredentials", { password: "aurelia2026" });
        if (password || data.username !== credentials.username) {
          window.AureliaStorage.saveValue("aureliaAdminCredentials", { username: data.username, password: password || credentials.password });
        }
        delete data.newPassword;
        delete data.confirmPassword;
        window.AureliaStorage.saveValue("aureliaAdminSettings", data);
        applyTheme(data.theme);
        window.AureliaUI.toast("Configurações salvas.");
        form.elements.newPassword.value = "";
        form.elements.confirmPassword.value = "";
      } catch (error) { window.AureliaUI.handleError(error); }
    });
  }
  function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    document.body.dataset.theme = selectedTheme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = selectedTheme === "dark" ? "#0b0b0d" : "#f5f0e6";
  }
  window.AureliaSettings = { init };
}());
