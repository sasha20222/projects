let leftName = document.getElementById("leftName");
let leftValue = document.getElementById("leftValue");
let rightName = document.getElementById("rightName");
let rightValueEl = document.getElementById("rightValue");
let scoreDisplay = document.getElementById("score");
let bestScoreEl = document.getElementById("bestScore");
let statusEl = document.getElementById("status");
let higherBtn = document.getElementById("higherBtn");
let lowerBtn = document.getElementById("lowerBtn");
let nextBtn = document.getElementById("nextBtn");
let rightCard = document.getElementById("rightCard");
let rightSound = new Audio("sounds/right.wav");
let wrongSound = new Audio("sounds/wrong.wav");
let cards = [];
let currentIndex = 0;
let nextIndex = 1;
let score = 0;
let bestScore = 0;
let nextTimer = null;
let restartBtn = document.getElementById("restartBtn");

let gameOver = false;

async function loadCards() {
  let response = await fetch("data.json");
  if (!response.ok) {
    statusEl.textContent = "Не вдалося завантажити картки.";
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
  rightCard.classList.remove("correct", "wrong");
  leftName.textContent = cards[currentIndex].name;
  leftValue.textContent = cards[currentIndex].value;
  rightName.textContent = cards[nextIndex].name;
  rightValueEl.textContent = "?";
  statusEl.textContent = "";
  higherBtn.disabled = false;
  lowerBtn.disabled = false;
  nextBtn.disabled = true;
}

function checkGuess(guessHigher) {
  if (gameOver || higherBtn.disabled) {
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
    rightSound.currentTime = 0;
    rightSound.play();
    rightCard.classList.add("correct");
    score += 1;
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem("higherLowerBest", bestScore);
      bestScoreEl.textContent = `Рекорд: ${bestScore}`;
    }
    scoreDisplay.textContent = `Рахунок: ${score}`;
    statusEl.textContent = "Правильно!";
    higherBtn.disabled = true;
    lowerBtn.disabled = true;
    nextBtn.disabled = false;
    nextTimer = setTimeout(nextRound, 1200);
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play();
    rightCard.classList.add("wrong");
    gameOver = true;
    higherBtn.disabled = true;
    lowerBtn.disabled = true;
    nextBtn.disabled = true;
    statusEl.textContent = "Гра закінчена! Твоя серія: " + score;
    restartBtn.classList.remove("hidden");
  }
}

function nextRound() {
  clearTimeout(nextTimer);
  currentIndex = nextIndex;
  nextIndex = Math.floor(Math.random() * cards.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * cards.length);
  }
  statusEl.textContent = "";
  showRound();
}

function restartGame() {
  clearTimeout(nextTimer);
  score = 0;
  gameOver = false;
  scoreDisplay.textContent = "Рахунок: 0";
  restartBtn.classList.add("hidden");

  currentIndex = Math.floor(Math.random() * cards.length);
  nextIndex = Math.floor(Math.random() * cards.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * cards.length);
  }
  showRound();
}

function guessHigher() {
  checkGuess(true);
}

function guessLower() {
  checkGuess(false);
}

higherBtn.addEventListener("click", guessHigher);
lowerBtn.addEventListener("click", guessLower);
nextBtn.addEventListener("click", nextRound);
restartBtn.addEventListener("click", restartGame);

let savedBestScore = localStorage.getItem("higherLowerBest");
if (savedBestScore !== null) {
  bestScore = Number(savedBestScore);
  bestScoreEl.textContent = `Рекорд: ${bestScore}`;
}

loadCards();
