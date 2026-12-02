(function () {
  "use strict";
  var cfg = window.RADAR_CONFIG || {};
  var PLACEHOLDER = "VOTRE_CLE_WEB3FORMS";
  var ENDPOINT = "https://api.web3forms.com/submit";

  // --- Liens sociaux : affichés seulement s'ils sont renseignés dans config.js
  var list = document.getElementById("social");
  var empty = document.getElementById("social-empty");
  var shown = 0;
  Object.keys(cfg.social || {}).forEach(function (name) {
    var url = cfg.social[name];
    if (typeof url === "string" && /^https:\/\//i.test(url)) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = url; a.textContent = name; a.rel = "noopener"; a.target = "_blank";
      li.appendChild(a); list.appendChild(li); shown++;
    }
  });
  if (!shown) { list.hidden = true; } else if (empty) { empty.hidden = true; }

  // --- Formulaire
  var form = document.getElementById("form-demande");
  if (!form) return;
  var status = document.getElementById("form-status");
  var button = document.getElementById("envoyer");
  var keyField = document.getElementById("access_key");
  var keyReady = cfg.web3formsAccessKey && cfg.web3formsAccessKey !== PLACEHOLDER;
  if (keyReady) keyField.value = cfg.web3formsAccessKey;

  function say(msg, kind) {
    status.textContent = msg;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  }

  function validate() {
    var ok = true, first = null;
    function bad(el, msg) { el.classList.add("invalid"); if (!first) { first = el; say(msg, "error"); } ok = false; }
    ["f-email", "f-objet", "f-prix", "f-lien"].forEach(function (id) { document.getElementById(id).classList.remove("invalid"); });

    var email = document.getElementById("f-email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) bad(email, "Indiquez une adresse e-mail valide pour recevoir le résultat.");
    if (!form.querySelector('input[name="plateforme"]:checked')) { ok = false; if (!first) { first = form.querySelector('input[name="plateforme"]'); say("Choisissez Leboncoin ou Vinted.", "error"); } }
    var objet = document.getElementById("f-objet");
    if (!objet.value.trim()) bad(objet, "Indiquez le nom de l'objet.");
    var prix = document.getElementById("f-prix");
    if (!/^\d+([.,]\d{1,2})?$/.test(prix.value.trim())) bad(prix, "Indiquez le prix demandé en chiffres (exemple : 60).");
    var lien = document.getElementById("f-lien");
    if (lien.value.trim() && !/^https?:\/\/\S+$/i.test(lien.value.trim())) bad(lien, "Le lien doit commencer par https://");
    if (!form.querySelector('input[name="consentement"]').checked) { ok = false; if (!first) { first = form.querySelector('input[name="consentement"]'); say("Cochez la case d'acceptation pour continuer.", "error"); } }
    if (first && first.focus) first.focus();
    return ok;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    say("", "");
    if (!keyReady) {
      say("Formulaire pas encore activé : la clé Web3Forms n'a pas été renseignée dans js/config.js.", "error");
      return;
    }
    if (!validate()) return;

    button.disabled = true;
    var label = button.textContent;
    button.textContent = "Envoi en cours…";
    var data = new FormData(form);
    data.set("prix_demande", String(data.get("prix_demande")).replace(",", "."));

    fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.success, j: j }; }); })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          say("Demande bien reçue. Je l'analyse à la main et vous envoie le résultat par e-mail. Le délai varie selon le nombre de demandes ; pensez à regarder vos courriers indésirables.", "ok");
        } else {
          say("L'envoi a échoué. Réessayez dans quelques minutes.", "error");
        }
      })
      .catch(function () { say("Impossible d'envoyer la demande (connexion ?). Réessayez dans quelques minutes.", "error"); })
      .then(function () { button.disabled = false; button.textContent = label; });
  });
})();
