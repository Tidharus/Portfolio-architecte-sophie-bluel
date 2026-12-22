"use strict";

//récupere les travaux de l'API
const reponse = await fetch("http://localhost:5678/api/works");
const travaux = await reponse.json();

console.log(travaux)

//cree la gallerie 
// const galerie = document.querySelector(".gallery");
// console.log(galerie);

// // const travail = travaux[0];
// const travail = travaux;
// console.log(travail);

// const figureElement = document.createElement("figure");
// console.log(figureElement);

// const imgElement = document.createElement("img");
// console.log(imgElement);

// imgElement.src = travail.imageUrl;
// console.log(travail.imageUrl);

// imgElement.alt = travail.title;
// console.log(travail.title);

// const figcaptionElement = document.createElement("figcaption");
// figcaptionElement.textContent = travail.title;
// console.log(figcaptionElement);

// //Inserez dans le HTML 
// galerie.appendChild(figureElement);
// figureElement.appendChild(imgElement);
// figureElement.appendChild(figcaptionElement);

const galerie = document.querySelector(".gallery");


//boucle for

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
