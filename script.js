(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.getElementById("nav-toggle");
  var yearEl = document.getElementById("year");
  var form = document.getElementById("quote-form");
  var statusEl = document.getElementById("form-status");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("PLACEHOLDER") !== -1) {
        e.preventDefault();
        statusEl.textContent =
          "Configura Formspree: sustituye PLACEHOLDER en el atributo action del formulario por tu ID. Consulta DOCUMENTACION.pdf.";
        statusEl.className = "form-status error";
        return;
      }

      statusEl.textContent = "Enviando…";
      statusEl.className = "form-status";
    });
  }
})();
