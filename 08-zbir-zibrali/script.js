let questionSets = {
  school: {
    title: "Питання за 1–10 класи",
    questions: [
      {
        label: "1 клас",
        text: "Скільки буде 7 + 5?",
        answers: ["11", "12", "13", "14"],
        right: 1,
      },
      {
        label: "2 клас · Українська мова",
        text: "Скільки голосних букв у слові «малина»?",
        answers: ["2", "3", "4", "5"],
        right: 1,
      },
      {
        label: "3 клас · Природознавство",
        text: "За якої температури вода замерзає за нормального атмосферного тиску?",
        answers: ["0 °C", "10 °C", "50 °C", "100 °C"],
        right: 0,
      },
      {
        label: "4 клас · Історія",
        text: "Яке місто було столицею Київської Русі?",
        answers: ["Чернігів", "Київ", "Львів", "Харків"],
        right: 1,
      },
      {
        label: "5 клас · Географія",
        text: "Який океан є найбільшим на Землі?",
        answers: ["Атлантичний", "Індійський", "Тихий", "Північний Льодовитий"],
        right: 2,
      },
      {
        label: "6 клас · Англійська мова",
        text: "Яка правильна множина іменника «child»?",
        answers: ["childs", "childes", "children", "childrens"],
        right: 2,
      },
      {
        label: "7 клас · Біологія",
        text: "Який орган перекачує кров в організмі людини?",
        answers: ["Легені", "Печінка", "Серце", "Шлунок"],
        right: 2,
      },
      {
        label: "8 клас · Фізика",
        text: "У яких одиницях вимірюють силу?",
        answers: ["У джоулях", "У ньютонах", "У ватах", "У паскалях"],
        right: 1,
      },
      {
        label: "9 клас · Хімія",
        text: "Який хімічний символ має Оксиген?",
        answers: ["Ox", "O", "Og", "C"],
        right: 1,
      },
      {
        label: "10 клас · Українська література",
        text: "Хто є автором збірки «Кобзар»?",
        answers: ["Іван Франко", "Леся Українка", "Тарас Шевченко", "Панас Мирний"],
        right: 2,
      },
    ],
  },
  left4dead: {
    title: "Left 4 Dead",
    questions: [
      {
        text: "Скільки вцілілих у команді першої Left 4 Dead?",
        answers: ["2", "3", "4", "5"],
        right: 2,
      },
      {
        text: "Як звати дівчину серед чотирьох вцілілих у першій грі?",
        answers: ["Рошель", "Зої", "Елліс", "Кейт"],
        right: 1,
      },
      {
        text: "Який заражений хапає вцілілих довгим язиком?",
        answers: ["Курильник (Smoker)", "Мисливець (Hunter)", "Бумер (Boomer)", "Танк (Tank)"],
        right: 0,
      },
      {
        text: "Який заражений вибухає та обливає вцілілих жовчю?",
        answers: ["Відьма (Witch)", "Бумер (Boomer)", "Танк (Tank)", "Курильник (Smoker)"],
        right: 1,
      },
      {
        text: "Який заражений стрибає на вцілілого та притискає його до землі?",
        answers: ["Мисливець (Hunter)", "Бумер (Boomer)", "Курильник (Smoker)", "Заряджальник (Charger)"],
        right: 0,
      },
      {
        text: "Який заражений дуже великий і кидає вцілілих ударом?",
        answers: ["Відьма (Witch)", "Жокей (Jockey)", "Танк (Tank)", "Мисливець (Hunter)"],
        right: 2,
      },
      {
        text: "Як звати одного з чотирьох нових вцілілих у Left 4 Dead 2?",
        answers: ["Білл", "Френсіс", "Коуч", "Луїс"],
        right: 2,
      },
      {
        text: "Який заражений стрибає вцілілим на спину та керує їхніми рухами?",
        answers: ["Жокей (Jockey)", "Танк (Tank)", "Бумер (Boomer)", "Курильник (Smoker)"],
        right: 0,
      },
      {
        text: "Як називається заражений у Left 4 Dead 2, який розганяється та пробивається крізь команду?",
        answers: ["Заряджальник (Charger)", "Мисливець (Hunter)", "Відьма (Witch)", "Жокей (Jockey)"],
        right: 0,
      },
      {
        text: "Яка компанія розробила Left 4 Dead?",
        answers: ["Valve", "Nintendo", "Mojang", "Ubisoft"],
        right: 0,
      },
    ],
  },
};

let categoryScreen = document.querySelector("#category-screen");
let questionScreen = document.querySelector("#question-screen");
let endScreen = document.querySelector("#end-screen");
let progressEl = document.querySelector("#progress");
let questionEl = document.querySelector("#question");
let answersEl = document.querySelector("#answers");
let resultEl = document.querySelector("#result");
let nextButton = document.querySelector("#next-button");
let finalResultEl = document.querySelector("#final-result");
let restartButton = document.querySelector("#restart-button");

let currentSet;
let currentQuestion = 0;
let score = 0;

function startQuiz(category) {
  currentSet = questionSets[category];
  currentQuestion = 0;
  score = 0;

  categoryScreen.hidden = true;
  endScreen.hidden = true;
  questionScreen.hidden = false;
  showQuestion();
}

function showQuestion() {
  let question = currentSet.questions[currentQuestion];
  progressEl.textContent =
    currentSet.title +
    " — " +
    (currentQuestion + 1) +
    " з " +
    currentSet.questions.length;
  questionEl.textContent = question.label
    ? question.label + ": " + question.text
    : question.text;
  resultEl.textContent = "";
  nextButton.hidden = true;
  answersEl.replaceChildren();

  question.answers.forEach(function (answer, index) {
    let answerButton = document.createElement("button");
    answerButton.className = "answer-button";
    answerButton.textContent = answer;
    answerButton.addEventListener("click", function () {
      selectAnswer(index);
    });
    answersEl.append(answerButton);
  });
}

function selectAnswer(selectedIndex) {
  let question = currentSet.questions[currentQuestion];
  let answerButtons = answersEl.querySelectorAll("button");
  let isCorrect = selectedIndex === question.right;

  answerButtons.forEach(function (button) {
    button.disabled = true;
  });
  answerButtons[question.right].classList.add("correct");

  if (isCorrect) {
    score += 1;
    resultEl.textContent = "Правильно!";
  } else {
    answerButtons[selectedIndex].classList.add("incorrect");
    resultEl.textContent = "Неправильно. Правильна відповідь: " + question.answers[question.right];
  }

  nextButton.textContent =
    currentQuestion + 1 === currentSet.questions.length
      ? "Показати результат"
      : "Наступне питання";
  nextButton.hidden = false;
}

function showNextQuestion() {
  currentQuestion += 1;

  if (currentQuestion < currentSet.questions.length) {
    showQuestion();
    return;
  }

  questionScreen.hidden = true;
  endScreen.hidden = false;
  finalResultEl.textContent =
    "Кінець! " + score + " з " + currentSet.questions.length;
}

function returnToCategories() {
  endScreen.hidden = true;
  categoryScreen.hidden = false;
}

document.querySelectorAll(".category-button").forEach(function (button) {
  button.addEventListener("click", function () {
    startQuiz(button.dataset.category);
  });
});

nextButton.addEventListener("click", showNextQuestion);
restartButton.addEventListener("click", returnToCategories);