/* =====================================================
   quiz.js - Chapitre 4 (JavaScript)
   Rôle : corriger le quiz quand on clique sur « Valider »
   ===================================================== */

// 1) TABLEAU D'OBJETS : une entrée par question
//    nom     = valeur de l'attribut name des cases HTML
//    correct = tableau des valeurs (value) des bonnes réponses
const questions = [
  { nom: "q1", correct: ["a"] },
  { nom: "q2", correct: ["c"] },
  { nom: "q3", correct: ["b"] },
  { nom: "q4", correct: ["c"] },
  { nom: "q5", correct: ["b"] },
  { nom: "q6", correct: ["c"] },
  { nom: "q7", correct: ["a"] },
  { nom: "q8", correct: ["c"] },
  { nom: "q9", correct: ["d"] },
  { nom: "q10", correct: ["b"] },
  { nom: "q11", correct: ["a", "c"] },
  { nom: "q12", correct: ["a", "c"] }
];

// 2) ÉVÉNEMENTS : on branche les fonctions avec addEventListener
//    (2ème manière du cours, plus propre que onclick="..." dans le HTML)
const btnValider = document.getElementById("btnValider");
const formulaire = document.getElementById("quiz");
btnValider.addEventListener("click", corriger);
formulaire.addEventListener("reset", effacerResultat);

// 3) FONCTION PRINCIPALE
function corriger() {
  // a) Compter les questions sans réponse (boucle for...of)
  let nonRepondues = 0;
  for (const q of questions) {
    const cochees = document.querySelectorAll('input[name="' + q.nom + '"]:checked');
    if (cochees.length === 0) {
      nonRepondues++;
    }
  }
  // confirm() : boîte OK / Annuler (cours : entrées/sorties)
  if (nonRepondues > 0) {
    const continuer = confirm(nonRepondues + " question(s) sans réponse. Valider quand même ?");
    if (continuer === false) {
      return; // on arrête la fonction : l'utilisateur veut compléter
    }
  }

  // b) Correction question par question
  let score = 0;
  const liste = document.getElementById("corrections");
  liste.innerHTML = ""; // on vide l'ancienne correction

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const fieldset = document.getElementById("f" + q.nom);

    // Réponses données par le visiteur
    const cochees = document.querySelectorAll('input[name="' + q.nom + '"]:checked');
    const donnees = [];
    for (const c of cochees) {
      donnees.push(c.value);
    }

    // Comparaison : on trie puis on transforme en texte ("a,c") pour comparer
    const juste = donnees.sort().join(",") === q.correct.join(",");
    if (juste) {
      score++;
    }

    // Style du bloc : on ajoute une classe CSS (.juste ou .faux)
    fieldset.classList.remove("juste", "faux");
    fieldset.classList.add(juste ? "juste" : "faux");

    // Texte de la (ou des) bonne(s) réponse(s), lu directement dans le HTML
    const textes = [];
    for (const valeur of q.correct) {
      const input = document.querySelector('input[name="' + q.nom + '"][value="' + valeur + '"]');
      textes.push(input.parentElement.textContent.trim());
    }

    // Ajout d'une ligne <li> dans la liste de correction
    const li = document.createElement("li");
    li.className = juste ? "ok" : "ko";
    li.textContent = (juste ? "✔ Correct" : "✘ Faux") +
                     " – Bonne réponse : " + textes.join("  et  ");
    liste.appendChild(li);
  }

  // c) Calcul de la note (sur 12 puis ramenée sur 20)
  const total = questions.length;
  const noteSur20 = (score / total * 20).toFixed(2);
  document.getElementById("note").textContent =
    "Votre note : " + score + " / " + total + "  (" + noteSur20 + " / 20)";

  // d) Appréciation avec if / else if / else
  let message;
  if (score >= total * 0.8) {
    message = "Excellent ! Vous maîtrisez très bien les bases du web.";
  } else if (score >= total * 0.5) {
    message = "Bien, mais relisez les points ratés ci-dessous.";
  } else {
    message = "À revoir : consultez les cours HTML, CSS et JavaScript.";
  }
  document.getElementById("appreciation").textContent = message;

  // e) Afficher la zone de résultat et y descendre
  const zone = document.getElementById("resultat");
  zone.hidden = false;
  zone.scrollIntoView({ behavior: "smooth" });
}

// 4) Bouton « Recommencer » : on nettoie les couleurs et on cache le résultat
function effacerResultat() {
  for (const q of questions) {
    document.getElementById("f" + q.nom).classList.remove("juste", "faux");
  }
  document.getElementById("resultat").hidden = true;
}
