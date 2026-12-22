// Quiz sur les attributs HTML — projet pédagogique.

"use strict";

const QUESTIONS = [
  {
    enonce: "À quoi sert l'attribut `id` ?",
    reponses: [
      "À donner une couleur à un élément",
      "À identifier un élément de façon unique sur la page",
      "À créer un lien vers une autre page"
    ],
    bonne: 1,
    explication: "L'`id` donne un nom unique. Chaque `id` ne peut exister qu'une seule fois par page."
  },
  {
    enonce: "Quelle est la différence entre `id` et `class` ?",
    reponses: [
      "`id` s'utilise une fois, `class` peut s'utiliser plusieurs fois",
      "Aucune différence",
      "`class` est plus important qu'`id`"
    ],
    bonne: 0,
    explication: "L'`id` est unique, la `class` est réutilisable sur plusieurs éléments."
  },
  {
    enonce: "Quel attribut est obligatoire pour un lien `<a>` ?",
    reponses: ["target", "href", "title"],
    bonne: 1,
    explication: "`href` indique la destination du lien. Sans lui, le lien ne sert à rien."
  },
  {
    enonce: "À quoi sert l'attribut `alt` sur une image ?",
    reponses: [
      "À donner une taille à l'image",
      "À décrire l'image si elle ne charge pas ou pour l'accessibilité",
      "À ajouter un lien sur l'image"
    ],
    bonne: 1,
    explication: "`alt` décrit l'image. C'est crucial pour les personnes malvoyantes et les lecteurs d'écran."
  },
  {
    enonce: "Comment ouvrir un lien dans un nouvel onglet ?",
    reponses: [
      '<a href="…" new-tab>',
      '<a href="…" target="_blank">',
      '<a href="…" open-new>'
    ],
    bonne: 1,
    explication: 'L\'attribut `target="_blank"` fait ouvrir le lien dans un nouvel onglet.'
  },
  {
    enonce: "À quoi servent les attributs `data-*` ?",
    reponses: [
      "À styliser avec CSS",
      "À stocker des données personnalisées pour JavaScript",
      "À créer des formulaires"
    ],
    bonne: 1,
    explication: "Les `data-*` permettent de stocker des infos qu'on peut lire avec JavaScript."
  },
  {
    enonce: "Quel attribut affiche un infobulle au survol ?",
    reponses: ["hover", "title", "tooltip"],
    bonne: 1,
    explication: "L'attribut `title` affiche un texte quand on passe la souris dessus."
  },
  {
    enonce: "Comment faire un formulaire avec un label cliquable ?",
    reponses: [
      '<label id="…"> et <input>',
      '<label for="…"> et <input id="…">',
      '<label class="…"> et <input>'
    ],
    bonne: 1,
    explication: "L'attribut `for` du label pointe vers l'`id` du champ. Clique sur le label = focus sur le champ."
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
            "Score : " + bonnes + " / " + questions.length + " — bravo, tu progresses !";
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
