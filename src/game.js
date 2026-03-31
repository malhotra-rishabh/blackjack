import { Player, botDecision } from "./player.js";

export class BlackjackGame {
  constructor() {
    this.suits = ["♠", "♥", "♦", "♣"];
    this.values = [
      { name: "A", value: 11 },
      { name: "2", value: 2 },
      { name: "3", value: 3 },
      { name: "4", value: 4 },
      { name: "5", value: 5 },
      { name: "6", value: 6 },
      { name: "7", value: 7 },
      { name: "8", value: 8 },
      { name: "9", value: 9 },
      { name: "10", value: 10 },
      { name: "J", value: 10 },
      { name: "Q", value: 10 },
      { name: "K", value: 10 },
    ];

    this.players = [
      new Player("You"),
      new Player("Bot 1 🤖", { isBot: true }),
      new Player("Bot 2 🤖", { isBot: true }),
    ];

    this.dealer = new Player("Dealer", { isBot: true });
    this.deck = [];
  }

  init() {
    this.deck = this.createDeck();
    [...this.players, this.dealer].forEach(p => p.reset());

    this.players.forEach(p => {
      p.receive(this.draw());
      p.receive(this.draw());
    });

    this.dealer.receive(this.draw());
    this.dealer.receive(this.draw());
  }

  createDeck() {
    const deck = [];
    for (let suit of this.suits) {
      for (let val of this.values) {
        deck.push({ suit, ...val });
      }
    }
    return deck.sort(() => Math.random() - 0.5);
  }

  draw() {
    return this.deck.pop();
  }

  getScore(hand) {
    let score = 0, aces = 0;

    hand.forEach(card => {
      score += card.value;
      if (card.name === "A") aces++;
    });

    while (score > 21 && aces--) score -= 10;

    return score;
  }

  getBotAction(player) {
    return botDecision(player.hand, this.dealer.hand[0], this.getScore.bind(this));
  }

  playBotTurn(player) {
    while (this.getBotAction(player) === "hit") {
      player.receive(this.draw());
      if (this.getScore(player.hand) > 21) break;
    }
  }

  playDealerTurn() {
    while (this.getScore(this.dealer.hand) < 17) {
      this.dealer.receive(this.draw());
    }
  }

  getResults() {
    const dealerScore = this.getScore(this.dealer.hand);

    return this.players.map(player => {
      const score = this.getScore(player.hand);

      if (score > 21) return { player, result: "BUST" };
      if (dealerScore > 21 || score > dealerScore) return { player, result: "WIN" };
      if (score < dealerScore) return { player, result: "LOSE" };
      return { player, result: "TIE" };
    });
  }
}
