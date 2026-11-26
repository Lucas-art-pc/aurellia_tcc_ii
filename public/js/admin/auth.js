(function () {
  "use strict";

  const SESSION_KEY = "aureliaAdminSession";
  const DEFAULT_USER = "admin@aurelia.com.br";
  const DEFAULT_PASSWORD = "aurelia2026";

  function isAuthenticated() {
    return sessionStorage.getItem(SESSION_KEY) === "active";
  }

  function requireAuth() {
    if (!isAuthenticated()) window.location.replace("index.html");
  }

  function login(username, password) {
    const credentials = window.AureliaStorage.readValue("aureliaAdminCredentials", null);
    const user = credentials ? credentials.username : DEFAULT_USER;
    const secret = credentials ? credentials.password : DEFAULT_PASSWORD;
    if (username.trim().toLowerCase() !== user.toLowerCase() || password !== secret) return false;
    sessionStorage.setItem(SESSION_KEY, "active");
    return true;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("index.html");
  }

  window.AureliaAuth = { isAuthenticated, requireAuth, login, logout };
}());
