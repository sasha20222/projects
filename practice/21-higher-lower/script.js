let leftName = document.getElementById('leftName');
let leftValue = document.getElementById('leftValue');
let rightName = document.getElementById('rightName');
let rightValue = document.getElementById('rightValue');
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
  rightValue.textContent = '?';
  statusDisplay.textContent = '';
  higherBtn.disabled = false;
  lowerBtn.disabled = false;
}

function checkGuess(guessHigher) {
  if (higherBtn.disabled) {
    return;
  }

  let isHigher = cards[nextIndex].value > cards[currentIndex].value;
  let isCorrect = guessHigher === isHigher;
  rightValue.textContent = cards[nextIndex].value;

  if (isCorrect) {
    score += 1;
    scoreDisplay.textContent = `Рахунок: ${score}`;
    statusDisplay.textContent = 'Правильно! Наступний раунд…';
  } else {
    score = 0;
    scoreDisplay.textContent = `Рахунок: ${score}`;
    statusDisplay.textContent = 'Не зовсім. Рахунок скинуто — наступний раунд…';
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