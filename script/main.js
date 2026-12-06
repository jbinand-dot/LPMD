// Mots de départ (toujours présents)
const motsParDefaut = [
    { texte: "Tu es la plus belle chose qui me soit arrivée.", auteur: "Justin" },
    { texte: "Chaque jour avec toi est un petit bonheur.", auteur: "Maman" },
    { texte: "Je pense à toi, et ça me fait sourire.", auteur: "Papa" }
];

const CLE_STOCKAGE = "petitsMotsDoux";

// Lit les mots ajoutés et sauvegardés dans le localStorage
function chargerMotsAjoutes() {
    try {
        const donnees = localStorage.getItem(CLE_STOCKAGE);
        return donnees ? JSON.parse(donnees) : [];
    } catch (erreur) {
        return [];
    }
}

// Enregistre uniquement les mots ajoutés par toi
function sauvegarderMotsAjoutes(mots) {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(mots));
}

const motsAjoutes = chargerMotsAjoutes();

// La variable utilisée par le bouton Afficher : défaut + ajouts
const motsDoux = [...motsParDefaut, ...motsAjoutes];

const btnAfficher = document.getElementById("btnAfficher");
const zoneTexte = document.getElementById("zoneTexte");
const btnValider = document.getElementById("btnValider");
const champTexte = document.getElementById("texteMot");
const champAuteur = document.getElementById("auteurMot");
const erreurAjout = document.getElementById("erreurAjout");
const modalElement = document.getElementById("modalAjouter");

let dernierIndex = -1;

btnAfficher.addEventListener("click", function () {
    let indexAleatoire;
    do {
        indexAleatoire = Math.floor(Math.random() * motsDoux.length);
    } while (indexAleatoire === dernierIndex && motsDoux.length > 1);

    dernierIndex = indexAleatoire;
    const mot = motsDoux[indexAleatoire];

    zoneTexte.innerHTML = "";

    const p = document.createElement("p");
    p.textContent = mot.texte;

    const auteur = document.createElement("p");
    auteur.textContent = "- " + mot.auteur + " -";
    auteur.classList.add("auteur");

    zoneTexte.append(p, auteur);
});

btnValider.addEventListener("click", function () {
    const texte = champTexte.value.trim();
    const auteur = champAuteur.value.trim();

    if (texte === "" || auteur === "") {
        erreurAjout.hidden = false;
        return;
    }

    const nouveauMot = { texte: texte, auteur: auteur };

    motsDoux.push(nouveauMot);
    motsAjoutes.push(nouveauMot);
    sauvegarderMotsAjoutes(motsAjoutes);

    // Remise à zéro du formulaire et fermeture de la popup
    champTexte.value = "";
    champAuteur.value = "";
    erreurAjout.hidden = true;
    bootstrap.Modal.getInstance(modalElement).hide();
});