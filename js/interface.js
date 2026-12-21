// js/interface.js
// Ce fichier s'occupe UNIQUEMENT de l'affichage (DOM)

const emojis = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️"
};

export function displayScore(player, computer) {
  document.querySelector("#playerScore").textContent = player.score;
  document.querySelector("#computerScore").textContent = computer.score;
}

export function displayChoices(playerChoice, computerChoice) {
  document.querySelector("#playerChoice").textContent =
    `${emojis[playerChoice]} ${playerChoice}`;
  document.querySelector("#computerChoice").textContent =
    `${emojis[computerChoice]} ${computerChoice}`;
}

export function displayResult(message, winner) {
  const result = document.querySelector("#result");
  result.textContent = message;

  result.classList.remove("win", "lose", "draw");

  if (winner === "player") {
    result.classList.add("win");
  } else if (winner === "computer") {
    result.classList.add("lose");
  } else if (winner === "draw") {
    result.classList.add("draw");
  }
}

export function displayRounds(rounds) {
  document.querySelector("#rounds").textContent = rounds;
}

export function resetDisplay() {
  document.querySelector("#playerChoice").textContent = "-";
  document.querySelector("#computerChoice").textContent = "-";
  displayResult("En attente de votre choix...", null);
}