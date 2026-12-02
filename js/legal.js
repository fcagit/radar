(function () {
  "use strict";
  var L = (window.RADAR_CONFIG || {}).legal || {};

  // Champs simples : <span data-legal="contactEmail" data-label="adresse e-mail de contact">
  var nodes = document.querySelectorAll("[data-legal]");
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i], key = el.getAttribute("data-legal");
    var v = typeof L[key] === "string" ? L[key].trim() : "";
    if (v) {
      el.textContent = v;
      if (el.tagName === "A" && key === "contactEmail") el.href = "mailto:" + v;
    } else {
      el.textContent = "[À COMPLÉTER : " + (el.getAttribute("data-label") || key) + "]";
      el.classList.add("todo");
      if (el.tagName === "A") el.removeAttribute("href");
    }
  }

  // Blocs selon le mode d'édition (anonyme / identifie)
  var mode = typeof L.editeurMode === "string" ? L.editeurMode.trim() : "";
  var valide = mode === "anonyme" || mode === "identifie";
  var blocs = document.querySelectorAll("[data-mode]");
  for (var j = 0; j < blocs.length; j++) {
    blocs[j].hidden = !valide || blocs[j].getAttribute("data-mode") !== mode;
  }
  var manque = document.querySelectorAll("[data-mode-manquant]");
  for (var k = 0; k < manque.length; k++) manque[k].hidden = valide;

  // SIRET : affiché seulement s'il est renseigné
  var siret = document.querySelectorAll("[data-si-siret]");
  for (var m = 0; m < siret.length; m++) siret[m].hidden = !(typeof L.editeurSiret === "string" && L.editeurSiret.trim());
})();
