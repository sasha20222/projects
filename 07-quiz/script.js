let resultEl = document.querySelector("#result");
let scoreEl = document.querySelector("#score");
let questions = [
  {
    text: "Як звали першу династію Китаю?",
    a: "Чингісхан",
    b: "Цінь",
    c: "Шін",
    right: 2,
  },
  {
    text: "Яка столиця Франції?",
    a: "Берлін",
    b: "Париж",
    c: "Мадрид",
    right: 2,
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
    right: 1,
  },
];
let currentQuestion = 0;
let score = 0;
let questionEl = document.querySelector("#question");
function checkAnswer(selectedOption) {
  if (selectedOption === questions[currentQuestion].right) {
    score += 1;
    scoreEl.textContent = `Рахунок: ${score}`;
    resultEl.textContent = "Правильно!";
  } else {
    resultEl.textContent = "Неправильно!";
  }
}
function pickA(answer) {
  currentQuestion += 1;
  checkAnswer(answer);
  showQuestion();
}
function pickB(answer) {
  currentQuestion += 1;
  checkAnswer(answer);
  showQuestion();
}
function pickC(answer) {
  currentQuestion += 1;
  checkAnswer(answer);
  showQuestion();
}

function showQuestion() {
  questionEl.textContent = questions[currentQuestion].text;
  document.querySelector("#option1").textContent = questions[currentQuestion].a;
  document.querySelector("#option2").textContent = questions[currentQuestion].b;
  document.querySelector("#option3").textContent = questions[currentQuestion].c;
}

showQuestion();
