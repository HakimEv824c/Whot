const shapes = ["circle", "triangle", "cross", "square", "star"];
const deck = [];

for (const shape of shapes) {
  for (let number = 1; number <= 14; number++) {
    deck.push({ shape: shape, number: number });
  }
}

console.log(deck.length);
