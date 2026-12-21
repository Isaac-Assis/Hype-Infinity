// Hype Infinity: comportamento da página (WhatsApp, menu mobile, cabeçalho e ano do rodapé).
(function () {
  "use strict";

  // Número (com código do país) e mensagens dos botões de orçamento. Edite aqui.
  var WHATSAPP = {
    "number": "556191141108",
    "messages": {
      "geral": "Olá! Conheci a Hype Infinity pelo site e gostaria de solicitar um orçamento para um projeto personalizado.",
      "sistemas": "Olá! Conheci a Hype Infinity pelo site e gostaria de consultar um orçamento para desenvolvimento de um sistema.",
      "mods": "Olá! Gostaria de saber mais sobre os serviços de mods para jogos da Hype Infinity.",
      "plugins": "Olá! Gostaria de consultar a possibilidade de desenvolver um plugin para meu projeto.",
      "produtos": "Olá! Gostaria de consultar a disponibilidade e as informações dos produtos da Hype Infinity."
    }
  };

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var texto = WHATSAPP.messages[el.dataset.wa] || WHATSAPP.messages.geral;
    el.href = "https://wa.me/" + WHATSAPP.number + "?text=" + encodeURIComponent(texto);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");
  if (burger && menu) {
    var setMenu = function (aberto) {
      burger.setAttribute("aria-expanded", String(aberto));
      burger.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      menu.classList.toggle("is-open", aberto);
    };
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  var header = document.querySelector(".header");
  function aoRolar() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  aoRolar();
  window.addEventListener("scroll", aoRolar, { passive: true });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
