// Quiz sur le CSS — projet pédagogique.

"use strict";

const QUESTIONS = [
  {
    enonce: "À quoi sert le CSS ?",
    reponses: [
      "À ajouter du contenu à une page",
      "À styliser et mettre en page le HTML",
      "À faire tourner le serveur"
    ],
    bonne: 1,
    explication: "Le CSS change l'apparence du HTML : couleurs, polices, mise en page, animations…"
  },
  {
    enonce: "Comment cible-t-on tous les <code>&lt;p&gt;</code> avec le CSS ?",
    reponses: [
      "avec <code>.p { }</code>",
      "avec <code>p { }</code>",
      "avec <code>#p { }</code>"
    ],
    bonne: 1,
    explication: "Une balise seule se cible par son nom : <code>p { }</code>."
  },
  {
    enonce: "Quelle est la différence entre <code>margin</code> et <code>padding</code> ?",
    reponses: [
      "Aucune, c'est la même chose",
      "<code>padding</code> est l'espace intérieur, <code>margin</code> est l'espace extérieur",
      "<code>margin</code> est toujours plus grand"
    ],
    bonne: 1,
    explication: "Le <code>padding</code> est entre le contenu et la bordure. Le <code>margin</code> est entre la bordure et les autres éléments."
  },
  {
    enonce: "Comment change-t-on la couleur du texte en CSS ?",
    reponses: [
      '<code>text-color: red;</code>',
      '<code>color: red;</code>',
      '<code>font-color: red;</code>'
    ],
    bonne: 1,
    explication: "La propriété s'appelle <code>color</code>. Et <code>background</code> pour le fond."
  },
  {
    enonce: "À quoi sert <code>display: flex</code> ?",
    reponses: [
      "À ajouter une ombre",
      "À créer une mise en page flexible (lignes/colonnes)",
      "À changer la police"
    ],
    bonne: 1,
    explication: "Flexbox est un système pour organiser les éléments horizontalement ou verticalement."
  },
  {
    enonce: "Laquelle de ces sélecteurs est la plus spécifique ?",
    reponses: [
      '<code>p { }</code>',
      '<code>.importante { }</code>',
      '<code>#titre { }</code>'
    ],
    bonne: 2,
    explication: "L'ID (<code>#</code>) est plus spécifique que la classe (<code>.</code>), qui est plus spécifique que la balise seule."
  },
  {
    enonce: "Comment écrire une couleur en CSS ?",
    reponses: [
      "Que avec des noms : <code>red</code>, <code>blue</code>",
      "Que avec de l'hexadécimal : <code>#FF0000</code>",
      "Plusieurs formats : noms, hex, RGB, etc."
    ],
    bonne: 2,
    explication: "On peut utiliser des noms (<code>red</code>), de l'hexadécimal (<code>#FF0000</code>), ou RGB (<code>rgb(255, 0, 0)</code>)."
  },
  {
    enonce: "Où devrait-on mettre le CSS ?",
    reponses: [
      "Dans l'attribut <code>style=""</code> de chaque balise",
      "Dans un fichier <code>.css</code> séparé (recommandé)",
      "N'importe où, c'est pareil"
    ],
    bonne: 1,
    explication: "Un fichier CSS séparé est plus propre, plus réutilisable, et plus facile à maintenir."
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
            "Score : " + bonnes + " / " + questions.length + " — tu progresses bien !";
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
