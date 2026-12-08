const RECOUVREMENT = 0.25;
const pile = document.querySelector("#pile");
const cartes = document.querySelectorAll(".ingredient");
const boutonVider = document.querySelector("#vider");

let compteurCouches = 0;

function couchesDe(id) {
    return pile.querySelectorAll('li[data-id="' + id + '"]');
}

function mettreAJourCompteur(carte) {
    const total = couchesDe(carte.dataset.id).length;
    carte.querySelector(".compteur").textContent = total;
    carte.querySelector(".moins").disabled = total === 0;
}

function ajouterIngredient(carte) {
    const image = carte.querySelector("img");
    const nom = carte.querySelector(".nom").textContent;
    const largeur = Number(carte.dataset.largeur);

    const couche = document.createElement("li");
    couche.dataset.id = carte.dataset.id;
    couche.style.width = largeur + "px";

    const nouvelleImage = document.createElement("img");
    nouvelleImage.src = image.getAttribute("src");
    nouvelleImage.alt = nom;
    
    const epaisseur = largeur * image.naturalHeight / image.naturalWidth;
    couche.style.setProperty("--recouvrement", epaisseur * RECOUVREMENT + "px");

    compteurCouches++;
    couche.style.zIndex = compteurCouches;

    couche.appendChild(nouvelleImage);
    pile.appendChild(couche);
}

function retirerIngredient(carte) {
    const couches = couchesDe(carte.dataset.id);
    if (couches.length > 0) {
        couches[couches.length - 1].remove();
    }
}

cartes.forEach(function (carte) {
    carte.querySelector(".plus").addEventListener("click", function () {
        ajouterIngredient(carte);
        mettreAJourCompteur(carte);
    });

    carte.querySelector(".moins").addEventListener("click", function () {
        retirerIngredient(carte);
        mettreAJourCompteur(carte);
    });

    mettreAJourCompteur(carte);
});

boutonVider.addEventListener("click", function () {
    pile.innerHTML = "";
    cartes.forEach(mettreAJourCompteur);
});
