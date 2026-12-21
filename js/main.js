// js/main.js
import { Game } from "./Game.js";
import {
  displayScore,
  displayChoices,
  displayResult,
  displayRounds,
  resetDisplay
} from "./interface.js";

const game = new Game("Karim");

const messages = {
  player: "Vous avez gagné !",
  computer: "L'ordinateur a gagné !",
  draw: "Égalité !"
};

// Boutons de choix
const buttons = document.querySelectorAll(".choice");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;   // "pierre", "feuille" ou "ciseaux"

    const winner = game.playRound(choice);

    displayChoices(game.player.choice, game.computer.choice);
    displayResult(messages[winner], winner);
    displayScore(game.player, game.computer);
    displayRounds(game.rounds);
  });
});

// Bouton Réinitialiser
document.querySelector("#resetBtn").addEventListener("click", () => {
  game.resetGame();
  resetDisplay();
  displayScore(game.player, game.computer);
  displayRounds(game.rounds);
});