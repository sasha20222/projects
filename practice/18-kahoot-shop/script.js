let coinsDisplay = document.getElementById("coins");
let timerDisplay = document.getElementById("timer");
let questionDisplay = document.getElementById("question");
let optA = document.getElementById("optA");
let optB = document.getElementById("optB");
let statusDisplay = document.getElementById("status");

let questions = [];
let current = 0;
let coins = 0;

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

optA.addEventListener("click", pickA);
optB.addEventListener("click", pickB);

loadQuestions();