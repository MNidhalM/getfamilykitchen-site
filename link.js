// Pages de lien (7.22) : invitation et recette envoyée.
// Avec l'app installée, iOS ouvre l'app sans afficher cette page (liens
// universels). Sinon, la page montre le code et un bouton qui ouvre l'app.
// Le code d'invitation ou d'envoi est après « # » : il n'est jamais envoyé
// au serveur. La connexion se fait par un code à 6 chiffres reçu par e-mail
// (7.24), sans page de lien. Aucun traceur, aucun cookie,
// aucune requête vers un autre site.
(function () {
  "use strict";
  var texts = {
    fr: {
      joinTitle: "Rejoindre une famille",
      joinIntro: "On vous invite à rejoindre une famille sur Family Kitchen. Voici le code d'invitation :",
      joinManual: "Si le bouton ne marche pas : dans l'app, touchez « Rejoindre une famille » (ou, dans l'onglet Famille, « Rejoindre une autre famille »), puis tapez ce code.",
      recipeTitle: "Une recette pour vous",
      recipeIntro: "Une famille vous a envoyé une recette sur Family Kitchen. Voici son code :",
      recipeManual: "Si le bouton ne marche pas : dans l'app, touchez « Ajouter une recette », puis « Recette reçue », et tapez ce code.",
      open: "Ouvrir dans Family Kitchen",
      noApp: "Pas encore l'app ? Family Kitchen arrive bientôt sur l'App Store pour iPhone et iPad.",
      broken: "Ce lien est incomplet. Demandez à la personne qui vous l'a envoyé de le partager à nouveau.",
      home: "Découvrir Family Kitchen"
    },
    en: {
      joinTitle: "Join a family",
      joinIntro: "You're invited to join a family on Family Kitchen. Here is the invitation code:",
      joinManual: "If the button doesn't work: in the app, tap “Join a family” (or, in the Family tab, “Join another family”), then type this code.",
      recipeTitle: "A recipe for you",
      recipeIntro: "A family sent you a recipe on Family Kitchen. Here is its code:",
      recipeManual: "If the button doesn't work: in the app, tap “Add a recipe”, then “Received recipe”, and type this code.",
      open: "Open in Family Kitchen",
      noApp: "Don't have the app yet? Family Kitchen is coming soon to the App Store for iPhone and iPad.",
      broken: "This link is incomplete. Ask the person who sent it to share it again.",
      home: "Discover Family Kitchen"
    }
  };
  var lang = (navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";
  var t = texts[lang];
  document.documentElement.lang = lang;
  var nodes = document.querySelectorAll("[data-text]");
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].textContent = t[nodes[i].getAttribute("data-text")];
  }
  var kind = document.body.getAttribute("data-kind");
  document.title = t[kind + "Title"] + " · Family Kitchen";
  if (lang === "en") {
    document.getElementById("home").setAttribute("href", "/en/");
  }
  var open = document.getElementById("open");

  var raw = "";
  try { raw = decodeURIComponent(location.hash.slice(1)); } catch (e) { raw = ""; }
  if (!raw) {
    raw = new URLSearchParams(location.search).get("code") || "";
  }
  var code = raw.toUpperCase().replace(/[\s-]/g, "");
  // Même forme que dans l'app : 8 caractères, sans I, O, 0 ni 1.
  if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) {
    document.getElementById("found").hidden = true;
    document.getElementById("broken").hidden = false;
    return;
  }
  document.getElementById("code").textContent = code;
  open.setAttribute("href", "familykitchen://" + kind + "?code=" + encodeURIComponent(code));
})();
