// Mots de départ (toujours présents)
const motsParDefaut = [
    { texte: "« Croyez en vos rêves et ils se réaliseront peut-être. Croyez en vous, et ils se réaliseront sûrement. »", auteur: "Martin Luther King" },
    { texte: "« Tous nos rêves peuvent devenir réalité, encore faut-il avoir le courage de les poursuivre. »", auteur: "Walt Disney" },
    { texte: "« Les contes de fées ne révèlent pas aux enfants que les dragons existent, les enfants le savent déjà ; ils révèlent qu'on peut tuer ces dragons. »", auteur: "G. K. Chesterton" },
    { texte: "tu es une des femmes les plus forte que je connaisse mais forte ne veut pas dire que tu n'as pas le droit d'être sensible", auteur: "Le meilleur des frères :)" },
    { texte: "tout le monde a le droit de se tromper le tout ces de savoir quand pour ne pas refaire l'erreur", auteur: "Le meilleur des frères :)" },
    { texte: "je serai toujours sur ta froite pour t'épauler si je n'y suis pas crie fort j'étais occuper a draguer", auteur: "Le meilleur des frères :)" },
    { texte: "la communication c'est la clé a tous les probléme bon une bonne claque aussi mais bon on commence par discuter (cordialement vtf)", auteur: "Le meilleur des frères :)" },
    { texte: "« Il ne faut jamais prendre les gens pour des cons, mais il ne faut pas oublier qu’ils le sont. »", auteur: "les Iconnus(papa ours/juju)" },
    { texte: "prouttttttttttttttt", auteur: "Le meilleur des frères :)" },
    { texte: "« S’il n’y a pas de solution, c’est qu’il n’y a pas de problème »", auteur: "Jacques Rouxel(juju)" },
    { texte: "concentre-toi sur ce que tu peux contrôler et le reste suivra", auteur: "Le meilleur des frères :)" },
    { texte: "« Écoute Bernard, j'crois que toi et moi, on a un peu le même problème. C'est-à-dire qu'on peut pas vraiment tout miser sur notre physique, surtout toi. Alors si je peux me permettre de te donner un conseil, c'est : oublie que t'as aucune chance, vas-y fonce ! On sait jamais, sur un malentendu ça peut marcher ! »", auteur: "Les Bronzés font du ski(juju)" },
    { texte: "ohhhhhh fille bien aimé mon copain nous être amis tous ensemble ;)", auteur: "Nino Arial(juju)" },
    { texte: "ohhhhhhhh jolie photo couleurs pouffff liker", auteur: "Nino Arial(juju)" },
    { texte: "je ne jugerai jamais ta partie obscure car la mienne a failli m'emporter moi aussi", auteur: "Le meilleur des frères :)" },
    { texte: "pour qu'on soit clair... quand je demande comment ça va? c'est que je veux entendre la version longue", auteur: "Le meilleur des frères :)" },
    { texte: "", auteur: "" },
    { texte: "", auteur: "" },
    { texte: "", auteur: "" },
    { texte: "", auteur: "" },
    { texte: "", auteur: "" }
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