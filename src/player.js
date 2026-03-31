export class Player {
  constructor(name, { isBot = false } = {}) {
    this.name = name;
    this.isBot = isBot;
    this.hand = [];
  }

  receive(card) {
    this.hand.push(card);
  }

  reset() {
    this.hand = [];
  }
}

// -------- BOT AI --------
function isSoft(hand, getScore) {
  return hand.some(c => c.name === "A") && getScore(hand) <= 21;
}

export function botDecision(hand, dealerCard, getScore) {
  const score = getScore(hand);
  const dealerValue = dealerCard.value;

  if (isSoft(hand, getScore)) {
    if (score <= 17) return "hit";
    if (score === 18 && dealerValue >= 9) return "hit";
    return "stand";
  }

  if (score <= 11) return "hit";
  if (score >= 17) return "stand";

  if (score >= 12 && score <= 16) {
    return dealerValue >= 7 ? "hit" : "stand";
  }

  return "stand";
}