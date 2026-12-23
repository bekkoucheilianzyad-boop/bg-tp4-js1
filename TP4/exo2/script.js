"use strict";

// Tableau simple : une liste de trois étudiants.
const etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

// Objet : un étudiant décrit par ses propriétés.
const etudiant = {
    nom: "John",
    prenom: "DOE",
    age: 30
};

// Tableau d'objets : chaque élément du tableau représente un étudiant.
const tableauEtudiants = [
    { nom: "nom1", prenom: "prenom1", age: 21 },
    { nom: "nom2", prenom: "prenom2", age: 22 },
    { nom: "nom3", prenom: "prenom3", age: 23 }
];

// f1 affiche les éléments du tableau simple.
function f1() {
    // Boucle for : référence indiquée dans l'énoncé, slide 45.
    for (let i = 0; i < etudiants.length; i++) {
        console.log(etudiants[i]);
    }
}

// f2 affiche l'objet étudiant.
function f2() {
    console.log(etudiant);
}

// f3 affiche les informations de chaque objet étudiant sur une ligne.
function f3() {
    // Boucle for : référence indiquée dans l'énoncé, slide 45.
    for (let i = 0; i < tableauEtudiants.length; i++) {
        const e = tableauEtudiants[i];
        console.log(e.nom + "-" + e.prenom + "-" + e.age);
    }
}

// Événements des trois boutons.
document.getElementById("btnTableau").addEventListener("click", f1);
document.getElementById("btnObjet").addEventListener("click", f2);
document.getElementById("btnTableauObjets").addEventListener("click", f3);
