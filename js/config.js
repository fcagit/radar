/* ============================================================
   RÉGLAGES DU SITE : c'est le SEUL fichier à modifier à la main.
   Remplissez les champs entre guillemets. Un champ vide reste
   visible sur les pages légales sous la forme « [À COMPLÉTER] ».
   ============================================================ */
window.RADAR_CONFIG = {

  // 1) CLÉ WEB3FORMS ---------------------------------------------------------
  // Remplacez VOTRE_CLE_WEB3FORMS par la clé reçue par e-mail (voir README.md).
  // Cette clé est publique par conception (elle est visible dans la page) :
  // elle ne permet que d'envoyer des demandes vers votre boîte e-mail.
  web3formsAccessKey: "56f05810-1c91-4f11-8db7-4b09db594f34",

  // 2) LIENS VERS LES RÉSEAUX SOCIAUX ----------------------------------------
  // Collez l'adresse complète du profil (https://…). Laissez "" tant que
  // vous n'avez pas vérifié le lien : un lien vide n'est pas affiché.
  social: {
    "TikTok": "",
    "YouTube": "",
    "Instagram": ""
  },

  // 3) INFORMATIONS LÉGALES (pages « Mentions légales » et « Confidentialité »)
  // Rien n'est rempli à votre place : aucune information n'a été inventée.
  // Voir README.md, partie « Mentions légales », pour choisir et vérifier.
  legal: {
    // "anonyme"  : vous éditez le site à titre NON professionnel et vous préférez ne pas
    //              afficher votre identité (elle est alors transmise à l'hébergeur).
    // "identifie": vous affichez votre nom et votre adresse sur la page.
    // À vérifier : si vous agissez à titre professionnel, l'anonymat n'est pas possible.
    editeurMode: "anonyme",

    editeurNom: "",        // Nom et prénom (mode "identifie" seulement)
    editeurAdresse: "",    // Adresse postale (mode "identifie" seulement)
    editeurSiret: "",      // Facultatif : seulement si vous agissez à titre professionnel

    // Adresse e-mail de contact, visible publiquement. Pour limiter le spam,
    // préférez une adresse dédiée à RADAR plutôt que votre adresse personnelle.
    contactEmail: "radar.site@proton.me",

    // Durée pendant laquelle VOUS conservez une demande après y avoir répondu.
    // Exemple de forme : "3 mois après l'envoi du résultat". À vous de décider.
    dureeConservation: "3 mois après l'envoi du résultat",

    // Date de dernière mise à jour des pages légales, par exemple "2 décembre 2026".
    miseAJour: "2 décembre 2026"
  }
};
