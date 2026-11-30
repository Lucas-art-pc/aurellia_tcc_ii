(function () {
  "use strict";

  var VERMELHO = "#b3261e";

  // Regras da senha (as chaves são os valores de data-check no HTML)
  var REGRAS = {
    length: function (s) { return s.length >= 8; },
    upper: function (s) { return /\p{Lu}/u.test(s); },
    lower: function (s) { return /\p{Ll}/u.test(s); },
    number: function (s) { return /\d/.test(s); },
    special: function (s) { return /[^\p{L}\p{N}\s]/u.test(s); }
  };

  function senhaForte(senha) {
    return Object.keys(REGRAS).every(function (nome) {
      return REGRAS[nome](senha);
    });
  }

  // Botão "Mostrar / Ocultar" senha
  function iniciarMostrarSenha() {
    document.querySelectorAll("[data-password-toggle]").forEach(function (botao) {
      var input = document.getElementById(botao.dataset.passwordToggle);
      if (!input) return;

      botao.addEventListener("click", function () {
        var mostrar = input.type === "password";

        input.type = mostrar ? "text" : "password";
        botao.textContent = mostrar ? "Ocultar" : "Mostrar";
        botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
      });
    });
  }

  // Barra de força e lista de requisitos (só existem no cadastro)
  function iniciarForcaSenha() {
    var input = document.getElementById("passwordCreate");
    var barra = document.querySelector(".strength-fill");
    if (!input) return;

    function atualizar() {
      var atendidas = 0;

      Object.keys(REGRAS).forEach(function (nome) {
        var ok = REGRAS[nome](input.value);
        var item = document.querySelector('[data-check="' + nome + '"]');

        if (ok) atendidas++;
        if (item) {
          item.classList.toggle("valid", ok);
          item.style.color = ok ? "#2e7d32" : "";
        }
      });

      if (barra) {
        barra.style.width = (atendidas / Object.keys(REGRAS).length) * 100 + "%";
        barra.style.background =
          atendidas <= 2 ? VERMELHO : atendidas <= 4 ? "#c98a00" : "#2e7d32";
      }
    }

    input.addEventListener("input", atualizar);
    atualizar();
  }

  // Retorna a mensagem de erro do campo, ou "" se estiver válido
  function mensagemDeErro(input) {
    // A senha pode estar visível (type="text"), por isso é identificada pelo name
    var ehSenha = input.name === "password_user";

    if (ehSenha ? input.value === "" : input.value.trim() === "") {
      return "Preencha este campo.";
    }
    if (input.type === "email" && input.validity.typeMismatch) {
      return "Informe um e-mail válido.";
    }
    // Exige senha forte só ao criar a conta, nunca no login
    if (input.id === "passwordCreate" && !senhaForte(input.value)) {
      return "A senha ainda não atende a todos os requisitos.";
    }
    return "";
  }

  function validarCampo(input) {
    var campo = input.closest(".field");
    var saida = campo.querySelector(".field-message");
    var erro = mensagemDeErro(input);

    campo.classList.toggle("has-error", erro !== "");
    input.setAttribute("aria-invalid", erro !== "" ? "true" : "false");

    if (saida) {
      saida.textContent = erro;
      saida.style.color = VERMELHO;
    }

    return erro === "";
  }

  // Se estiver tudo certo, o formulário é enviado normalmente para o PHP (POST)
  function iniciarValidacao() {
    document.querySelectorAll(".auth-form").forEach(function (form) {
      var inputs = Array.from(form.querySelectorAll(".field input"));

      inputs.forEach(function (input) {
        input.addEventListener("input", function () {
          if (input.getAttribute("aria-invalid") === "true") validarCampo(input);
        });
      });

      form.addEventListener("submit", function (evento) {
        var invalidos = inputs.filter(function (input) {
          return !validarCampo(input);
        });

        if (invalidos.length > 0) {
          evento.preventDefault();
          invalidos[0].focus();
        }
      });
    });
  }

  iniciarMostrarSenha();
  iniciarForcaSenha();
  iniciarValidacao();
})();