import './style.css'


const app= document.querySelector("#app");

app.innerHTML=` 
 <main>
        <h1>cedrick Tic-Tac-Toe</h1>

      <p>  vous pouvez commencer à jouer </p>


        <section id="jeu">
            <button class="case"></button>
            <button class="case"></button>
            <button class="case"></button>

            <button class="case"></button>
            <button class="case"></button>
            <button class="case"></button>

            <button class="case"></button>
            <button class="case"></button>
            <button class="case"></button>
        </section>


        <p id="message"> Au joueur X de jouer </p>
<button id="recommencer"> Recommencer </button>

       </main>
    
  `;



const cases = document.querySelectorAll(".case");
const message = document.querySelector("#message");
const recommencer = document.querySelector("#recommencer");

let joueurActuel = "X";
let jeuTermine = false;

const combinaisonsGagnantes = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

cases.forEach(function(uneCase) {
    uneCase.addEventListener("click", function() {

        if (uneCase.textContent !== "" || jeuTermine === true) {
            return;
        }

        uneCase.textContent = joueurActuel;

        if (verifierGagnant() === true) {
            message.textContent = "Le joueur " + joueurActuel + " a gagné";
            jeuTermine = true;
            return;
        }

        if (verifierMatchNul() === true) {
            message.textContent = "Match nul";
            jeuTermine = true;
            return;
        }

        if (joueurActuel === "X") {
            joueurActuel = "O";
        } else {
            joueurActuel = "X";
        }

        message.textContent = "Au joueur " + joueurActuel + " de jouer";
    });
});

function verifierGagnant() {
    for (let combinaison of combinaisonsGagnantes) {
        const a = combinaison[0];
        const b = combinaison[1];
        const c = combinaison[2];

        if (
            cases[a].textContent !== "" &&
            cases[a].textContent === cases[b].textContent &&
            cases[a].textContent === cases[c].textContent
        ) {
            return true;
        }
    }

    return false;
}

function verifierMatchNul() {
    for (let uneCase of cases) {
        if (uneCase.textContent === "") {
            return false;
        }
    }

    return true;
}

recommencer.addEventListener("click", function() {
    cases.forEach(function(uneCase) {
        uneCase.textContent = "";
    });

    joueurActuel = "X";
    jeuTermine = false;
    message.textContent = "Au joueur X de jouer";
});