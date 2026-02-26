//Fonction appelée quand on clique sur le bouton
function palindrome() {
    const mot = document.getElementById("mot-saisi").value.toLowerCase();
    
    const inverse = mot.split("").reverse().join("");

    const zone = document.getElementById("resultat");

    if (mot === "") {
        zone.innerText = "Erreur : le champ est vide.";
    } else if (mot === inverse) {
        zone.innerText = mot + " est bien un palindrome !";
    } else {
        zone.innerText = mot + " n'est pas un palindrome.";
    }
}