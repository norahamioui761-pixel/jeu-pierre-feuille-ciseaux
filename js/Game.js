// js/Game.js
import { Player } from "./Player.js";
import Computer from "./Computer.js";

export class Game {
  constructor(playerName) {
    this.player = new Player(playerName);   // composition
    this.computer = new Computer();         // composition
    this.rounds = 0;                        // nombre de parties jouées
  }

  // retourne "player", "computer" ou "draw"
  determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      return "draw";
    }

    if (
      (playerChoice === "pierre" && computerChoice === "ciseaux") ||
      (playerChoice === "ciseaux" && computerChoice === "feuille") ||
      (playerChoice === "feuille" && computerChoice === "pierre")
    ) {
      return "player";
    }

    return "computer";
  }

  // met à jour le score du gagnant
  updateScore(winner) {
    if (winner === "player") {
      this.player.incrementScore();
    } else if (winner === "computer") {
      this.computer.incrementScore();
    }
  }

  // lance une partie
  playRound(playerChoice) {
    this.player.play(playerChoice);
    this.computer.play();

    const winner = this.determineWinner(this.player.choice, this.computer.choice);
    this.updateScore(winner);
    this.rounds++;

    return winner;
  }

  // remet tout à zéro
  resetGame() {
    this.player.score = 0;
    this.player.choice = "";
    this.computer.score = 0;
    this.computer.choice = "";
    this.rounds = 0;
  }
}