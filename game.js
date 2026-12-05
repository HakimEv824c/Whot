const shapes = ["circle", "triangle", "cross", "square", "star"];
const deck = [];

for (const shape of shapes) {
  for (let number = 1; number <= 14; number++) {
    deck.push({ shape: shape, number: number });
  }
}

console.log(deck.length);
function shuffle(cards) {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
}

shuffle(deck);

const playerHand = deck.splice(0, 5);
const computerHand = deck.splice(0, 5);

console.log(playerHand, computerHand);
