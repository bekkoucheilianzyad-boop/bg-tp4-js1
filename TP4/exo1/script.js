"use strict";

// Fonctions (référence de la diapositive du cours à compléter).
// Chaque fonction affiche la valeur demandée avec console.log().

function f1() {
    console.log("John");
}

function f2() {
    console.log("Doe");
}

function f3() {
    console.log("John-Doe");
}

function f4() {
    console.log(30);
}

function f5() {
    console.log(15);
}

function f6() {
    console.log(3.14);
}

// Événements : associer chaque bouton à la fonction correspondante.
document.getElementById("btnNom").addEventListener("click", f1);
document.getElementById("btnPrenom").addEventListener("click", f2);
document.getElementById("btnNomPrenom").addEventListener("click", f3);
document.getElementById("btnAge").addEventListener("click", f4);
document.getElementById("btnNote").addEventListener("click", f5);
document.getElementById("btnPi").addEventListener("click", f6);
