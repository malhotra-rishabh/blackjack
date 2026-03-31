import chalk from "chalk";
import boxen from "boxen";

export function renderBox(title, content, color = "cyan") {
  const colorFn = chalk[color] || chalk.cyan;

  return boxen(colorFn(`${title}\n\n${content}`), {
    padding: 1,
    borderStyle: "round",
  });
}

export function displayHand(hand) {
  return hand.map(c => `${c.name}${c.suit}`).join(" ");
}