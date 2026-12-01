const pile = document.querySelector("#pile");
const boutons = document.querySelectorAll(".ingredient");
const boutonRetirer = document.querySelector("#retirer");
const boutonVider = document.querySelector("#vider");

function ajouterIngredient(bouton) {
    const image = bouton.querySelector("img");
    const nom = bouton.querySelector("span").textContent;

    const couche = document.createElement("li");
    const nouvelleImage = document.createElement("img");

    nouvelleImage.src = image.getAttribute("src");
    nouvelleImage.alt = nom;

    couche.appendChild(nouvelleImage);
    pile.appendChild(couche);
}

boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        ajouterIngredient(bouton);
    });
});

boutonRetirer.addEventListener("click", function () {
    if (pile.lastElementChild) {
        pile.lastElementChild.remove();
    }
});

boutonVider.addEventListener("click", function () {
    pile.innerHTML = "";
});