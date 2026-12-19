let coinsDisplay = document.getElementById("coins");
let timerDisplay = document.getElementById("timer");
let questionDisplay = document.getElementById("question");
let optA = document.getElementById("optA");
let optB = document.getElementById("optB");
let statusDisplay = document.getElementById("status");
let startButton = document.getElementById("start");
let buyTimeButton = document.getElementById("buyTime");
let shopStatusDisplay = document.getElementById("shopStatus");

let questions = [];
let current = 0;
let coins = 0;
let saved = localStorage.getItem('kahootCoins');

if (saved !== null) {
  coins = Number(saved);
  coinsDisplay.textContent = `Монети: ${coins}`;
}

let timeLeft = 10;
let timerId = null;

async function loadQuestions() {
  let response = await fetch("questions.json");

  if (!response.ok) {
    questionDisplay.textContent = "Не вдалося завантажити питання.";
    statusDisplay.textContent = `Помилка завантаження: ${response.status}`;
    return;
  }

  questions = await response.json();
  showQuestion();
}

function showQuestion() {
  if (current >= questions.length) {
    questionDisplay.textContent = "Вікторину завершено!";
    return;
  }

  questionDisplay.textContent = questions[current].text;
  optA.textContent = `A: ${questions[current].a}`;
  optB.textContent = `B: ${questions[current].b}`;
}

function answer(choice) {
  if (current >= questions.length) {
    return;
  }

  if (choice === questions[current].right) {
    coins += 10;
    coinsDisplay.textContent = `Монети: ${coins}`;
    statusDisplay.textContent = "Правильно! +10 монет";
    localStorage.setItem("kahootCoins", coins);
  } else {
    statusDisplay.textContent = "Неправильно";
  }

  current += 1;
  showQuestion();
}

function pickA() {
  answer(1);
}

function pickB() {
  answer(2);
}

function startGame() {
  clearInterval(timerId);
  current = 0;
  timeLeft = 10;
  timerDisplay.textContent = `Час: ${timeLeft}`;
  showQuestion();
  timerId = setInterval(tick, 1000);
}

function tick() {
  timeLeft -= 1;
  timerDisplay.textContent = `Час: ${timeLeft}`;

  if (timeLeft <= 0) {
    clearInterval(timerId);
  }
}

function buyTime() {
  if (coins < 20) {
    shopStatusDisplay.textContent = "Недостатньо монет.";
    return;
  }

  coins -= 20;
  timeLeft += 5;
  coinsDisplay.textContent = `Монети: ${coins}`;
  timerDisplay.textContent = `Час: ${timeLeft}`;
  shopStatusDisplay.textContent = "Додано 5 секунд!";
  localStorage.setItem("kahootCoins", coins);
}

optA.addEventListener("click", pickA);
optB.addEventListener("click", pickB);
startButton.addEventListener("click", startGame);
buyTimeButton.addEventListener("click", buyTime);

loadQuestions();
