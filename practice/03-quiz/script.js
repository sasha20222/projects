let answersA = document.querySelector("#answer-a");
let answersB = document.querySelector("#answer-b");
let answersC = document.querySelector("#answer-c");
let questionss = document.querySelector("#question");
let nextButton = document.querySelector("#next");
let againButton = document.querySelector("#again");
let current = 0;
let scoreEl = document.querySelector("#score");
let score = 0;
let newaudio = new Audio("sounds/right.wav");
let newaudio2 = new Audio("sounds/wrong.wav");
let newaudio3 = new Audio("sounds/win.wav");
let resultEl = document.querySelector("#result");
let answers = document.querySelector(".answers");
let questions = [
  {
    text: "What is the capital of France?",
    a: "Paris",
    b: "Madrid",
    c: "Rome",
    right: 1,
  },
  {
    text: "What is the capital of Spain?",
    a: "Berlin",
    b: "Madrid",
    c: "Rome",
    right: 2,
  },
  {
    text: "What is the capital of Italy?",
    a: "Berlin",
    b: "Madrid",
    c: "Rome",
    right: 3,
  },
  {
    text: "What is the capital of Germany?",
    a: "Berlin",
    b: "Madrid",
    c: "Rome",
    right: 1,
  },
];
function show() {
  let question = questions[current];

  questionss.textContent = question.text;
  answersA.textContent = question.a;
  answersB.textContent = question.b;
  answersC.textContent = question.c;
  resultEl.textContent = "";
  answers.classList.remove("hidden");
}
show();
function next() {
  current += 1;
  if (current >= questions.length) {
    questionss.textContent =
      "Ви пройшли тест!" + " Ваш рахунок: " + score + " з " + questions.length;
    answers.classList.add("hidden");
    nextButton.classList.add("hidden");
    againButton.classList.remove("hidden");
    newaudio3.play();
  } else {
    show();
  }
}
nextButton.addEventListener("click", next);
function checkAnswer(choice) {
  if (choice === questions[current].right) {
    score += 1;
    resultEl.textContent = "Правильно!";
    scoreEl.textContent = "Рахунок: " + score;
    newaudio.play();
  } else {
    resultEl.textContent = "Неправильно!";
    newaudio2.play();
  }
  answers.classList.add("hidden");
}
function pickA() {
  checkAnswer(1);
}
answersA.addEventListener("click", pickA);
function pickB() {
  checkAnswer(2);
}
answersB.addEventListener("click", pickB);
function pickC() {
  checkAnswer(3);
}
answersC.addEventListener("click", pickC);
function restart() {
  current = 0;
  score = 0;
  scoreEl.textContent = "Рахунок: " + score;
  nextButton.classList.remove("hidden");
  againButton.classList.add("hidden");
  show();
}
againButton.addEventListener("click", restart);
