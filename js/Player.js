// js/Player.js
export class Player {
  constructor(name) {
    this.name = name;     // nom du joueur
    this.score = 0;       // score initial
    this.choice = "";     // choix du joueur
  }

  // enregistrer le choix du joueur
  play(choice) {
    this.choice = choice;
  }

  // augmenter le score de 1
  incrementScore() {
    this.score++;
  }

  // afficher les informations
  displayInfo() {
    console.log(`Joueur : ${this.name}`);
    console.log(`Score : ${this.score}`);
    console.log(`Choix : ${this.choice}`);
  }
}