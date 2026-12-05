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
const pile = [deck.shift()];

function topCard() {
  return pile[pile.length - 1];
}

function canPlay(card) {
  const top = topCard();
  return card.shape === top.shape || card.number === top.number;
}

console.log("Top card:", topCard());
console.log("Playable:", playerHand.filter(canPlay));
function playCard(hand, index) {
  const card = hand[index];
  if (!canPlay(card)) {
    console.log("You can't play that card.");
    return false;
  }
  hand.splice(index, 1);
  pile.push(card);
  return true;
}

function drawCard(hand) {
  if (deck.length === 0) {
    const top = pile.pop();
    deck.push(...pile);
    pile.length = 0;
    pile.push(top);
    shuffle(deck);
  }
  hand.push(deck.shift());
}
function computerTurn() {
  const index = computerHand.findIndex(canPlay);
  if (index !== -1) {
    playCard(computerHand, index);
    console.log("Computer played:", topCard());
  } else {
    drawCard(computerHand);
    console.log("Computer drew a card.");
  }
}

function checkWinner() {
  if (playerHand.length === 0) return "You win!";
  if (computerHand.length === 0) return "Computer wins!";
  return null;
}
function showGame() {
  const handDiv = document.getElementById("hand");
  const pileDiv = document.getElementById("pile");
  const message = document.getElementById("message");

  pileDiv.textContent = "Top card: " + topCard().shape + " " + topCard().number;
  handDiv.innerHTML = "";

  playerHand.forEach((card, index) => {
    const button = document.createElement("button");
    button.textContent = card.shape + " " + card.number;
    button.onclick = () => {
      if (playCard(playerHand, index)) {
        if (!checkWinner()) computerTurn();
        showGame();
      }
    };
    handDiv.appendChild(button);
  });

  message.textContent = checkWinner() || "Your turn";
}

showGame();
