import { createInterface } from "readline";
import { BlackjackGame } from "./game.js";
import { renderBox, displayHand } from "./ui.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const game = new BlackjackGame();
game.init();

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function stepPrompt(msg = "Press Enter to continue... ") {
  await ask(`${msg}`);
}

async function playerTurn(index = 0) {
  if (index >= game.players.length) return dealerTurn();

  const player = game.players[index];

  while (true) {
    const score = game.getScore(player.hand);

    console.log(
      renderBox(
        `🎯 ${player.name}`,
        `Hand: ${displayHand(player.hand)} (${score})\nDealer: ${game.dealer.hand[0].name}${game.dealer.hand[0].suit}`
      )
    );

    if (score > 21) {
      console.log(renderBox(`${player.name} BUST`, `${displayHand(player.hand)} (${score})`, "red"));
      break;
    }

    let action;

    if (player.isBot) {
      action = game.getBotAction(player);
      console.log(`🤖 ${player.name} chooses ${action.toUpperCase()}`);
      await stepPrompt();
    } else {
      const ans = await ask("Hit or Stand? (h/s): ");
      action = ans.toLowerCase() === "h" ? "hit" : "stand";
    }

    if (action === "stand") {
      console.log(`${player.name} stands at ${score}`);
      await stepPrompt();
      break;
    }

    const card = game.draw();
    player.receive(card);
    const newScore = game.getScore(player.hand);

    console.log(
      renderBox(
        `🃏 ${player.name} hits`,
        `${card.name}${card.suit} → Hand: ${displayHand(player.hand)} (${newScore})`,
        "yellow"
      )
    );

    if (newScore > 21) {
      console.log(renderBox(`${player.name} BUST`, `${displayHand(player.hand)} (${newScore})`, "red"));
      await stepPrompt();
      break;
    }

    await stepPrompt();
  }

  return playerTurn(index + 1);
}

async function dealerTurn() {
  while (game.getScore(game.dealer.hand) < 17) {
    const card = game.draw();
    game.dealer.receive(card);
    const score = game.getScore(game.dealer.hand);

    console.log(
      renderBox(
        "🧾 Dealer draws",
        `${card.name}${card.suit} → Dealer: ${displayHand(game.dealer.hand)} (${score})`,
        "magenta"
      )
    );

    await stepPrompt();
  }

  const results = game.getResults();
  let output = `Dealer: ${displayHand(game.dealer.hand)} (${game.getScore(game.dealer.hand)})\n\n`;

  results.forEach(({ player, result }) => {
    output += `${player.name}: ${displayHand(player.hand)} → ${result}\n`;
  });

  console.log(renderBox("🏁 Results", output, "green"));
  await ask("Game over. Press Enter to play again, or Ctrl+C to exit: ");
}

(async function runGame() {
  while (true) {
    game.init();
    console.log(renderBox("🃏 Blackjack Pro", "You vs Smart Bots"));
    await playerTurn();
  }
})();