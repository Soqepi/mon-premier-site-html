// Quiz sur les balises avancées HTML — projet pédagogique.

"use strict";

const QUESTIONS = [
  {
    enonce: "À quoi sert la balise <code>&lt;header&gt;</code> ?",
    reponses: [
      "À créer un tableau",
      "À marquer l'en-tête d'une page ou d'une section",
      "À ajouter un lien"
    ],
    bonne: 1,
    explication: "<code>&lt;header&gt;</code> est sémantique : elle dit « c'est l'en-tête »."
  },
  {
    enonce: "Quelle balise utilise-t-on pour intégrer une vidéo ?",
    reponses: [
      '<code>&lt;film&gt;</code>',
      '<code>&lt;video&gt;</code>',
      '<code>&lt;media&gt;</code>'
    ],
    bonne: 1,
    explication: "La balise <code>&lt;video&gt;</code> intègre une vidéo avec des contrôles (play, pause, volume)."
  },
  {
    enonce: "À quoi sert <code>&lt;details&gt;</code> et <code>&lt;summary&gt;</code> ?",
    reponses: [
      "À créer des tableaux",
      "À créer des volets déroulants interactifs (sans JavaScript)",
      "À ajouter des images"
    ],
    bonne: 1,
    explication: "C'est du HTML pur : clique sur <code>&lt;summary&gt;</code> pour afficher/masquer le contenu."
  },
  {
    enonce: "Laquelle est une balise sémantique ?",
    reponses: [
      '<code>&lt;div&gt;</code>',
      '<code>&lt;section&gt;</code>',
      '<code>&lt;span&gt;</code>'
    ],
    bonne: 1,
    explication: "<code>&lt;section&gt;</code> dit « c'est une section logique ». <code>&lt;div&gt;</code> ne dit rien."
  },
  {
    enonce: "Que font les attributs <code>aria-*</code> ?",
    reponses: [
      "Ils changent les couleurs",
      "Ils aident les lecteurs d'écran et l'accessibilité",
      "Ils créent des animations"
    ],
    bonne: 1,
    explication: "ARIA (Accessible Rich Internet Applications) aide les personnes en situation de handicap."
  },
  {
    enonce: "À quoi sert l'attribut <code>alt</code> sur une image ?",
    reponses: [
      "À créer une ombre",
      "À décrire l'image pour l'accessibilité et si elle ne charge pas",
      "À ajouter une bordure"
    ],
    bonne: 1,
    explication: "<code>alt</code> est crucial : malvoyants, images cassées, SEO. Toujours le remplir !"
  },
  {
    enonce: "Comment crée-t-on une image avec une légende ?",
    reponses: [
      '<code>&lt;image&gt;&lt;caption&gt;</code>',
      '<code>&lt;img&gt;&lt;title&gt;</code>',
      '<code>&lt;figure&gt;&lt;figcaption&gt;</code>'
    ],
    bonne: 2,
    explication: "<code>&lt;figure&gt;</code> + <code>&lt;figcaption&gt;</code> sont spécialement faits pour ça."
  },
  {
    enonce: "Laquelle de ces balises est une liste déroulante ?",
    reponses: [
      '<code>&lt;dropdown&gt;</code>',
      '<code>&lt;select&gt;</code>',
      '<code>&lt;menu&gt;</code>'
    ],
    bonne: 1,
    explication: "<code>&lt;select&gt;</code> crée une liste déroulante avec des <code>&lt;option&gt;</code>."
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
    enonce.innerHTML = question.enonce;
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
      bouton.innerHTML = question.reponses[indexReponse];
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
        explication.innerHTML = "💡 " + question.explication;
        explication.hidden = false;
        if (repondues === questions.length) {
          scoreFinal.textContent =
            "Score : " + bonnes + " / " + questions.length + " — tu es un expert !";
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
