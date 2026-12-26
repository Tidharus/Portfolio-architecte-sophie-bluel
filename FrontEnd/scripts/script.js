"use strict";

//récupere les travaux de l'API
const reponse = await fetch("http://localhost:5678/api/works");
const travaux = await reponse.json();

// console.log(travaux)

//Création des éléments figures des images travaux
const galerie = document.querySelector(".gallery");


//boucle "for" insertion dans le HTML figures des images travaux
//création travaux en Boucle pour ne pas répéter
function genererTravaux(travaux) {
  console.log(travaux);
for (let i = 0; i < travaux.length; i++) {

  const travail = travaux[i];
  const figureElement = document.createElement("figure");
  const imgElement = document.createElement("img");
  imgElement.src = travail.imageUrl;
  imgElement.alt = travail.title;
  const figcaptionElement = document.createElement("figcaption");
  figcaptionElement.textContent = travail.title;

  //Inserez dans le HTML 
  galerie.appendChild(figureElement);
  figureElement.appendChild(imgElement);
  figureElement.appendChild(figcaptionElement);
  }

}

// console.log(genererTravaux);

genererTravaux(travaux);

//Récupérations de la catégorie des bouttons dans l'API
const reponseCategories = await fetch("http://localhost:5678/api/categories");
const categories = await reponseCategories.json();

console.log(reponseCategories);
console.log(categories);

//Création des éléments buttons HTML class="filtres"
const btnFiltres = document.querySelector(".filtres");


const boutonTous = document.createElement("button");
boutonTous.textContent = "Tous";
boutonTous.classList.add("btn-filtre");
boutonTous.classList.add("btn-filtre--actif");
btnFiltres.appendChild(boutonTous); 

for (let i = 0; i < categories.length; i++) {
  const categorie = categories[i];
  const elementBouton = document.createElement("button");
  elementBouton.textContent = categorie.name;
  elementBouton.classList.add("btn-filtre");
  btnFiltres.appendChild(elementBouton);
// filtrage des different boutons
 elementBouton.addEventListener("click", function() {
  console.log("click");
  for (const bouton of tousLesBoutons) {
    bouton.classList.remove("btn-filtre--actif");
  }

  // 2. Le bouton cliqué devient vert
    elementBouton.classList.add("btn-filtre--actif");

  //garder le button cliqué 


   const travauxFiltres = travaux.filter(function(travail) {

    return travail.categoryId === categorie.id;
  });
  galerie.innerHTML = ""; //pour vider la galerie
  genererTravaux(travauxFiltres);
  // console.log(travauxFiltres);
 });
  
}

console.log(btnFiltres);

//triage des buttons 
//BOUTON TOUS 
const tousLesBoutons = document.querySelectorAll(".btn-filtre");

boutonTous.addEventListener("click", function(){
  console.log("clic tous");

 for (const bouton of tousLesBoutons) {
    bouton.classList.remove("btn-filtre--actif");
  }

   // 2. Le bouton cliqué devient vert
    boutonTous.classList.add("btn-filtre--actif");

    //vider la galerie et afficher le travail
  galerie.innerHTML = "";
  genererTravaux(travaux);
 
});

//ENLEVER apres creation du JS pour changer la couleur des bouttons 
//faire que tous les boutons change de couleur 
//il me faut enlever a tous les boutons et ajouter au clic 

// const tousLesBoutons = document.querySelectorAll(".btn-filtre");

// console.log(tousLesBoutons);
// for (const bouton of tousLesBoutons) {
//   bouton.classList.remove("btn-filtre--actif");
// }



