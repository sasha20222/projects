let leftName = document.getElementById('leftName');
let leftValue = document.getElementById('leftValue');
let rightName = document.getElementById('rightName');
let rightValueEl = document.getElementById('rightValue');
let scoreDisplay = document.getElementById('score');
let statusDisplay = document.getElementById('status');
let higherBtn = document.getElementById('higherBtn');
let lowerBtn = document.getElementById('lowerBtn');

let cards = [];
let currentIndex = 0;
let nextIndex = 1;
let score = 0;

async function loadCards() {
  let response = await fetch('data.json');
  if (!response.ok) {
    statusDisplay.textContent = 'Не вдалося завантажити картки.';
    return;
  }

  cards = await response.json();
  currentIndex = Math.floor(Math.random() * cards.length);
  nextIndex = Math.floor(Math.random() * cards.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * cards.length);
  }
  showRound();
}

function showRound() {
  leftName.textContent = cards[currentIndex].name;
  leftValue.textContent = cards[currentIndex].value;
  rightName.textContent = cards[nextIndex].name;
  rightValueEl.textContent = '?';
  statusDisplay.textContent = '';
  higherBtn.disabled = false;
  lowerBtn.disabled = false;
}

function checkGuess(guessHigher) {
  if (higherBtn.disabled) {
    return;
  }

  let current = cards[currentIndex];
  let next = cards[nextIndex];
  rightValueEl.textContent = next.value;

  let isCorrect = false;
  if (guessHigher && next.value >= current.value) {
    isCorrect = true;
  } else if (!guessHigher && next.value <= current.value) {
    isCorrect = true;
  }

  if (isCorrect) {
    score += 1;
    scoreDisplay.textContent = `Рахунок: ${score}`;
    statusDisplay.textContent = 'Правильно!';
  } else {
    statusDisplay.textContent = 'Неправильно!';
  }

  higherBtn.disabled = true;
  lowerBtn.disabled = true;
  currentIndex = nextIndex;
  nextIndex = Math.floor(Math.random() * cards.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * cards.length);
  }
  setTimeout(showRound, 1200);
}

function guessHigher() {
  checkGuess(true);
}

function guessLower() {
  checkGuess(false);
}

higherBtn.addEventListener('click', guessHigher);
lowerBtn.addEventListener('click', guessLower);

loadCards();