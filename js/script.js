console.log("script chargé");
const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");
console.log(body);
console.log(bouton);function basculer() {
  body.classList.toggle("sombre");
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