console.log("script chargé");
const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");
console.log(body);
console.log(bouton);
let clics = 0;

function basculer() {
  body.classList.toggle("sombre");
  clics = clics + 1;
  console.log("Clics mode sombre : " + clics);
}

bouton.addEventListener("click", basculer);
const projets = ["Portfolio personnel", "Premiers programmes en langage C", "Logique formelle et gestion de versions"];
for (const projet of projets) {
  console.log(projet);
}
const titre = document.querySelector("#titre-projets");
console.log(titre);
if (titre === null) {
  console.log("Pas de titre projets sur cette page");
} else {
  titre.textContent = `Mes projets (${projets.length})`;
}
const projets = ["Portfolio personnel", "Premiers programmes en langage C", "Logique formelle et gestion de versions", "Projet final Linux, GitHub et Docker"];