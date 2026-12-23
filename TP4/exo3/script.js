"use strict";

// Données Students : [matricule, nom, prénom, note, autre valeur].
// La note est le quatrième élément de chaque enregistrement.
const Students = [
    [1000, "JOHN", "DOE", 14, 5],
    [2000, "BOB", "CARLTON", 7, 1],
    [3000, "RAYANE", "SMITH", 13, 3]
];

// Fonction B : reçoit une note (nombre/float) et retourne un booléen.
// Règle déduite des résultats demandés : une note >= 10 donne ADMIS.
function B(note) {
    return note >= 10;
}

// Fonction A : parcourt Students, appelle B pour chaque note et affiche le résultat.
// Boucle for : référence indiquée dans l'énoncé, slide 45.
function A() {
    for (let i = 0; i < Students.length; i++) {
        const matricule = Students[i][0];
        const note = Students[i][3];

        if (B(note)) {
            console.log(matricule + ": ADMIS");
        } else {
            console.log(matricule + ": AJOURNÉ");
        }
    }
}

// Le bouton lance la fonction A.
document.getElementById("btnDeliberation").addEventListener("click", A);
