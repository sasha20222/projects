let resultEl = document.querySelector("#result");
let scoreEl = document.querySelector("#score");
let questions = [
  {
    text: "Скільки вцілілих у команді першої Left 4 Dead?",
    a: "2",
    b: "3",
    c: "4",
    right: 3,
  },
  {
    text: "Як звати дівчину серед чотирьох вцілілих у першій грі?",
    a: "Рошель",
    b: "Зої",
    c: "Елліс",
    right: 2,
  },
  {
    text: "Який заражений хапає вцілілих довгим язиком?",
    a: "Курильник (Smoker)",
    b: "Мисливець (Hunter)",
    c: "Бумер (Boomer)",
    right: 1,
  },
  {
    text: "Який заражений вибухає та обливає вцілілих жовчю?",
    a: "Відьма (Witch)",
    b: "Бумер (Boomer)",
    c: "Танк (Tank)",
    right: 2,
  },
  {
    text: "Який заражений стрибає на вцілілого та притискає його до землі?",
    a: "Мисливець (Hunter)",
    b: "Бумер (Boomer)",
    c: "Курильник (Smoker)",
    right: 1,
  },
  {
    text: "Який заражений дуже великий і кидає вцілілих ударом?",
    a: "Відьма (Witch)",
    b: "Жокей (Jockey)",
    c: "Танк (Tank)",
    right: 3,
  },
  {
    text: "Як звати одного з чотирьох нових вцілілих у Left 4 Dead 2?",
    a: "Білл",
    b: "Френсіс",
    c: "Коуч",
    right: 3,
  },
  {
    text: "Який заражений стрибає вцілілим на спину та керує їхніми рухами?",
    a: "Жокей (Jockey)",
    b: "Танк (Tank)",
    c: "Бумер (Boomer)",
    right: 1,
  },
  {
    text: "Який заражений розганяється та пробивається крізь команду?",
    a: "Заряджальник (Charger)",
    b: "Мисливець (Hunter)",
    c: "Відьма (Witch)",
    right: 1,
  },
  {
    text: "Яка компанія розробила Left 4 Dead?",
    a: "Valve",
    b: "Nintendo",
    c: "Mojang",
    right: 1,
  },
];
let currentQuestion = 0;
let score = 0;
let questionEl = document.querySelector("#question");

function checkAnswer(selectedOption) {
  if (selectedOption === questions[currentQuestion].right) {
    score += 1;
    resultEl.textContent = "Правильно!";
  } else {
    resultEl.textContent = "Неправильно!";
  }

  scoreEl.textContent = "Рахунок: " + score;

  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.querySelector("#answers").classList.add("hidden");
    questionEl.textContent = "Кінець! " + score + " з " + questions.length;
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
  checkAnswer(1);
}

function pickB() {
  checkAnswer(2);
}

function pickC() {
  checkAnswer(3);
}

document.querySelector("#option1").addEventListener("click", pickA);
document.querySelector("#option2").addEventListener("click", pickB);
document.querySelector("#option3").addEventListener("click", pickC);

showQuestion();
