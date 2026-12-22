// Mini-quiz sur les balises HTML — projet pédagogique.
// Le quiz est régénéré à chaque chargement : l'ordre des questions
// et des réponses change, ce qui évite de répondre de mémoire.

"use strict";

const QUESTIONS = [
  {
    enonce: "Quelle balise crée un paragraphe de texte ?",
    reponses: ["<p>", "<paragraphe>", "<texte>"],
    bonne: 0,
    explication: "<p> vient de l'anglais « paragraph »."
  },
  {
    enonce: "Comment s'écrit la balise de fermeture d'un titre <h1> ?",
    reponses: ["<h1>", "</h1>", "<h1/>"],
    bonne: 1,
    explication: "La fermeture reprend le nom de la balise précédé d'un slash : /."
  },
  {
    enonce: "Quelle balise affiche une image ?",
    reponses: ["<image>", "<img src=\"…\">", "<media>"],
    bonne: 1,
    explication: "<img> est orpheline : elle se suffit à elle-même et prend les attributs src et alt."
  },
  {
    enonce: "À quoi sert l'attribut href sur un lien <a> ?",
    reponses: [
      "À indiquer la destination du lien",
      "À changer la couleur du texte",
      "À donner la taille de la police"
    ],
    bonne: 0,
    explication: "La balise <a> dit « je suis un lien », l'attribut href dit « vers où »."
  },
  {
    enonce: "Quelle balise donne l'élément d'une liste à puces ?",
    reponses: ["<puce>", "<item>", "<li>"],
    bonne: 2,
    explication: "<li> = « list item ». Les <li> vivent toujours dans une <ul> ou une <ol>."
  },
  {
    enonce: "Laquelle de ces balises est orpheline (pas de fermeture) ?",
    reponses: ["<strong>", "<br>", "<h2>"],
    bonne: 1,
    explication: "<br> provoque juste un saut de ligne : elle n'a aucun contenu à encadrer."
  },
  {
    enonce: "Où place-t-on le contenu visible par le visiteur ?",
    reponses: ["Dans <head>", "Dans <html> mais hors <body>", "Dans <body>"],
    bonne: 2,
    explication: "<head> contient les infos invisibles (titre d'onglet…), <body> le contenu affiché."
  },
  {
    enonce: "Que fait <!-- un commentaire --> ?",
    reponses: [
      "Il affiche une note dans la page",
      "Il n'affiche rien : c'est une note pour les développeurs",
      "Il bloque le chargement de la page"
    ],
    bonne: 1,
    explication: "Le commentaire est visible uniquement dans le code source de la page."
  }
];

function melanger(tableau) {
  const copie = tableau.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function construireQuiz() {
  const zone = document.getElementById("zone-quiz");
  const scoreFinal = document.getElementById("score-quiz");
  const btnRejouer = document.getElementById("btn-rejouer");

  zone.innerHTML = "";
  scoreFinal.hidden = true;
  btnRejouer.hidden = true;

  const questions = melanger(QUESTIONS);
  let repondues = 0;
  let bonnes = 0;

  questions.forEach(function (question) {
    const bloc = document.createElement("div");
    bloc.className = "question";

    const enonce = document.createElement("p");
    enonce.className = "enonce";
    enonce.textContent = question.enonce;
    bloc.appendChild(enonce);

    const explication = document.createElement("p");
    explication.className = "note";
    explication.hidden = true;

    // On mélange aussi l'ordre des réponses.
    const ordre = melanger(question.reponses.map(function (_, index) {
      return index;
    }));

    ordre.forEach(function (indexReponse) {
      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.textContent = question.reponses[indexReponse];
      bouton.addEventListener("click", function () {
        if (bloc.dataset.termine === "1") return;
        bloc.dataset.termine = "1";
        repondues++;
        if (indexReponse === question.bonne) {
          bouton.classList.add("bonne");
          bonnes++;
        } else {
          bouton.classList.add("mauvaise");
        }
        explication.textContent = "💡 " + question.explication;
        explication.hidden = false;
        if (repondues === questions.length) {
          scoreFinal.textContent =
            "Score : " + bonnes + " / " + questions.length + " — bravo, continue !";
          scoreFinal.hidden = false;
          btnRejouer.hidden = false;
        }
      });
      bloc.appendChild(bouton);
    });

    bloc.appendChild(explication);
    zone.appendChild(bloc);
  });

  btnRejouer.addEventListener("click", construireQuiz);
}

construireQuiz();
