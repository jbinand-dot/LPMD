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

const btnExporter = document.getElementById("btnExporter");
const btnImporter = document.getElementById("btnImporter");
const fichierImport = document.getElementById("fichierImport");

// EXPORT : télécharge les mots ajoutés dans un fichier .json
btnExporter.addEventListener("click", function () {
    const contenu = JSON.stringify(motsAjoutes, null, 2);
    const blob = new Blob([contenu], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const lien = document.createElement("a");
    lien.href = url;
    lien.download = "petits-mots-doux.json";
    lien.click();

    URL.revokeObjectURL(url);
});

// IMPORT : le bouton ouvre le sélecteur de fichier caché
btnImporter.addEventListener("click", function () {
    fichierImport.click();
});

fichierImport.addEventListener("change", async function () {
    const fichier = fichierImport.files[0];
    if (!fichier) return;

    try {
        const donnees = JSON.parse(await fichier.text());

        if (!Array.isArray(donnees)) {
            throw new Error("Le fichier doit contenir une liste.");
        }

        let nbAjoutes = 0;

        donnees.forEach(function (mot) {
            const valide = mot
                && typeof mot.texte === "string"
                && typeof mot.auteur === "string"
                && mot.texte.trim() !== ""
                && mot.auteur.trim() !== "";

            if (!valide) return;

            const nouveau = { texte: mot.texte.trim(), auteur: mot.auteur.trim() };

            const dejaPresent = motsDoux.some(function (m) {
                return m.texte === nouveau.texte && m.auteur === nouveau.auteur;
            });

            if (!dejaPresent) {
                motsDoux.push(nouveau);
                motsAjoutes.push(nouveau);
                nbAjoutes++;
            }
        });

        sauvegarderMotsAjoutes(motsAjoutes);
        alert(nbAjoutes + " nouveau(x) mot(s) importé(s).");
    } catch (erreur) {
        alert("Import impossible : fichier JSON invalide.");
    }

    // Permet de réimporter le même fichier ensuite
    fichierImport.value = "";
});