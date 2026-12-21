// js/Computer.js
export default class Computer {
  constructor() {
    this.score = 0;
    this.choice = "";
  }

  // choix aléatoire de l'ordinateur
  play() {
    const choices = ["pierre", "feuille", "ciseaux"];
    const index = Math.floor(Math.random() * choices.length);
    this.choice = choices[index];
  }

  incrementScore() {
    this.score++;
  }
}