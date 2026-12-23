"use strict";

//récupere les travaux de l'API
const reponse = await fetch("http://localhost:5678/api/works");
const travaux = await reponse.json();

console.log(travaux)

//Création des éléments figures des images travaux
const galerie = document.querySelector(".gallery");


//boucle "for" insertion dans le HTML figures des images travaux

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
  
}

console.log(btnFiltres);

