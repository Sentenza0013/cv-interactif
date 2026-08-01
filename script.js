// ==============================
// Flèche retour en haut
// ==============================

const fleche = document.querySelector(".retour-haut");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        fleche.style.opacity = "1";
        fleche.style.visibility = "visible";
    } else {
        fleche.style.opacity = "0";
        fleche.style.visibility = "hidden";
    }

});

// ==============================
// Mode sombre
// ==============================

const boutonMode = document.querySelector("#mode-sombre");

boutonMode.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

});
// ==============================
// Menu hamburger
// ==============================

const boutonMenu = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu");

boutonMenu.addEventListener("click", function () {

    menu.classList.toggle("actif");

});