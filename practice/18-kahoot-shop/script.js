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
  try {
    let response = await fetch("questions.json");

    if (!response.ok) {
      throw new Error(`Не вдалося завантажити питання: ${response.status}`);
    }

    questions = await response.json();
    showQuestion();
  } catch (error) {
    questionDisplay.textContent = "Не вдалося завантажити питання.";
    statusDisplay.textContent = error.message;
    console.error(error);
  }
}

function showQuestion() {
  if (current >= questions.length) {
    questionDisplay.textContent = "Вікторину завершено!";
    optA.disabled = true;
    optB.disabled = true;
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