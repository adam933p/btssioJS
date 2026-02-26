// On récupère la phrase
let citation = document.getElementById("citation").textContent;

// On enlève la ponctuation
let phrase = citation.replace(/[.,’']/g, "");

// On sépare les mots
let mots = phrase.split(" ");

// Variable pour stocker le mot le plus long
let plusLong = "";

// On compare chaque mot
for (let i = 0; i < mots.length; i++) {
    if (mots[i].length > plusLong.length) {
        plusLong = mots[i];
    }
}

// On affiche le résultat
document.getElementById("motPlusLong").textContent =
    "Le mot le plus long est : " + plusLong;