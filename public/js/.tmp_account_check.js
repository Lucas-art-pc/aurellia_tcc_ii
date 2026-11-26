const fs = require('fs');
const path = require('path');
const store = {};
const localStorage = {
  getItem(key) {
    return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
  },
  setItem(key, value) {
    store[key] = String(value);
  },
  removeItem(key) {
    delete store[key];
  },
  clear() {
    Object.keys(store).forEach((key) => delete store[key]);
  }
};
const sessionStore = {};
const sessionStorage = {
  getItem(key) {
    return Object.prototype.hasOwnProperty.call(sessionStore, key) ? sessionStore[key] : null;
  },
  setItem(key, value) {
    sessionStore[key] = String(value);
  },
  removeItem(key) {
    delete sessionStore[key];
  }
};
const document = {
  body: { dataset: { page: 'login' } },
  querySelector() { return null; },
  querySelectorAll() { return []; },
  addEventListener() {}
};
const window = { location: { href: '', replace(value) { this.href = value; } } };

Object.assign(globalThis, { localStorage, sessionStorage, document, window, console });

const source = fs.readFileSync(path.join(__dirname, 'conta', 'js', 'conta.js'), 'utf8');
const patched = source.replace(/}\(\);\s*$/, 'globalThis.__test = { services, ui }; }());');

const vm = require('vm');
vm.runInNewContext(patched, globalThis);
const { services } = globalThis.__test;

services.ensureSeed();

const valid = services.register({
  name: 'Ana Souza',
  email: 'ana@test.com',
  password: 'Senha@123',
  confirmPassword: 'Senha@123',
  acceptsNews: true
});
if (!valid.success) throw new Error('register-valid-failed');

const duplicate = services.register({
  name: 'Outra Pessoa',
  email: 'ana@test.com',
  password: 'Senha@123',
  confirmPassword: 'Senha@123',
  acceptsNews: true
});
if (duplicate.success) throw new Error('duplicate-email-should-fail');

const loginOk = services.login({ email: 'ana@test.com', password: 'Senha@123', remember: true });
if (!loginOk.success) throw new Error('login-valid-failed');
if (!services.isAuthenticated()) throw new Error('session-not-active-after-login');

const loginWrong = services.login({ email: 'ana@test.com', password: 'SenhaErrada', remember: false });
if (loginWrong.success) throw new Error('wrong-password-should-fail');

services.logout();
if (services.isAuthenticated()) throw new Error('session-not-cleared-after-logout');

console.log('account-flows-ok');
