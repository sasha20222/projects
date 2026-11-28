let resultEl = document.querySelector("#result");
let scoreEl = document.querySelector("#score");
let questions = [
  {
    text: "Як звали першу династію Китаю?",
    a: "Чингісхан",
    b: "Цінь",
    c: "Шін",
    right: 1,
  },
  {
    text: "Яка столиця Франції?",
    a: "Берлін",
    b: "Париж",
    c: "Мадрид",
    right: 1,
  },
  {
    text: "Яка планета найбільша в Сонячній системі?",
    a: "Земля",
    b: "Юпітер",
    c: "Сатурн",
    right: 1,
  },
  {
    text: "Скільки уроків у 7б класі? (побег не рахуємо)",
    a: "5",
    b: "6",
    c: "7",
    right: 2,
  },
  {
    text: "Яка столиця України?",
    a: "Київ",
    b: "Львів",
    c: "Одеса",
    right: 0,
  },
];
let currentQuestion = 0;
let score = 0;
let questionEl = document.querySelector("#question");

function checkAnswer(selectedOption) {
  if (selectedOption === questions[currentQuestion].right) {
    score++;
    resultEl.textContent = "Правильно!";
  } else {
    resultEl.textContent = "Неправильно!";
  }

  scoreEl.textContent = `Рахунок: ${score}`;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "Вікторину завершено!";
    document.querySelector("#option1").disabled = true;
    document.querySelector("#option2").disabled = true;
    document.querySelector("#option3").disabled = true;
  }
}

function showQuestion() {
  let question = questions[currentQuestion];

  questionEl.textContent = question.text;
  document.querySelector("#option1").textContent = question.a;
  document.querySelector("#option2").textContent = question.b;
  document.querySelector("#option3").textContent = question.c;
}

function pickA() {
  checkAnswer(0);
}

function pickB() {
  checkAnswer(1);
}

function pickC() {
  checkAnswer(2);
}

document.querySelector("#option1").addEventListener("click", pickA);
document.querySelector("#option2").addEventListener("click", pickB);
document.querySelector("#option3").addEventListener("click", pickC);

showQuestion();
