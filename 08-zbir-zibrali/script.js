let questions = [
      {
        label: "1 клас",
        text: "Скільки буде 7 + 5?",
        answers: ["11", "12", "13"],
        right: 2,
      },
      {
        label: "2 клас · Українська мова",
        text: "Скільки голосних букв у слові «малина»?",
        answers: ["2", "3", "4"],
        right: 2,
      },
      {
        label: "3 клас · Природознавство",
        text: "За якої температури вода замерзає за нормального атмосферного тиску?",
        answers: ["0 °C", "10 °C", "50 °C"],
        right: 1,
      },
      {
        label: "4 клас · Історія",
        text: "Яке місто було столицею Київської Русі?",
        answers: ["Чернігів", "Київ", "Львів"],
        right: 2,
      },
      {
        label: "5 клас · Географія",
        text: "Який океан є найбільшим на Землі?",
        answers: ["Атлантичний", "Індійський", "Тихий"],
        right: 3,
      },
      {
        label: "6 клас · Англійська мова",
        text: "Яка правильна множина іменника «child»?",
        answers: ["childs", "childes", "children"],
        right: 3,
      },
      {
        label: "7 клас · Біологія",
        text: "Який орган перекачує кров в організмі людини?",
        answers: ["Легені", "Печінка", "Серце"],
        right: 3,
      },
      {
        label: "8 клас · Фізика",
        text: "У яких одиницях вимірюють силу?",
        answers: ["У джоулях", "У ньютонах", "У ватах"],
        right: 2,
      },
      {
        label: "9 клас · Хімія",
        text: "Який хімічний символ має Оксиген?",
        answers: ["Ox", "O", "Og"],
        right: 2,
      },
      {
        label: "10 клас · Українська література",
        text: "Хто є автором збірки «Кобзар»?",
        answers: ["Іван Франко", "Леся Українка", "Тарас Шевченко"],
        right: 3,
      },
];

let left4DeadQuestions = [
      {
        text: "Скільки вцілілих у команді першої Left 4 Dead?",
        answers: ["2", "3", "4"],
        right: 3,
      },
      {
        text: "Як звати дівчину серед чотирьох вцілілих у першій грі?",
        answers: ["Рошель", "Зої", "Елліс"],
        right: 2,
      },
      {
        text: "Який заражений хапає вцілілих довгим язиком?",
        answers: ["Курильник (Smoker)", "Мисливець (Hunter)", "Бумер (Boomer)"],
        right: 1,
      },
      {
        text: "Який заражений вибухає та обливає вцілілих жовчю?",
        answers: ["Відьма (Witch)", "Бумер (Boomer)", "Танк (Tank)"],
        right: 2,
      },
      {
        text: "Який заражений стрибає на вцілілого та притискає його до землі?",
        answers: ["Мисливець (Hunter)", "Бумер (Boomer)", "Курильник (Smoker)"],
        right: 1,
      },
      {
        text: "Який заражений дуже великий і кидає вцілілих ударом?",
        answers: ["Відьма (Witch)", "Жокей (Jockey)", "Танк (Tank)"],
        right: 3,
      },
      {
        text: "Як звати одного з чотирьох нових вцілілих у Left 4 Dead 2?",
        answers: ["Білл", "Френсіс", "Коуч"],
        right: 3,
      },
      {
        text: "Який заражений стрибає вцілілим на спину та керує їхніми рухами?",
        answers: ["Жокей (Jockey)", "Танк (Tank)", "Бумер (Boomer)"],
        right: 1,
      },
      {
        text: "Як називається заражений у Left 4 Dead 2, який розганяється та пробивається крізь команду?",
        answers: ["Заряджальник (Charger)", "Мисливець (Hunter)", "Відьма (Witch)"],
        right: 1,
      },
      {
        text: "Яка компанія розробила Left 4 Dead?",
        answers: ["Valve", "Nintendo", "Mojang"],
        right: 1,
      },
];

let schoolQuestions = questions;

let categoryScreen = document.querySelector("#category-screen");
let questionScreen = document.querySelector("#question-screen");
let endScreen = document.querySelector("#end-screen");
let progressEl = document.querySelector("#progress");
let questionEl = document.querySelector("#question");
let answersEl = document.querySelector("#answers");
let answer1 = document.querySelector("#answers button:nth-child(1)");
let answer2 = document.querySelector("#answers button:nth-child(2)");
let answer3 = document.querySelector("#answers button:nth-child(3)");
let schoolButton = document.querySelector('[data-category="school"]');
let left4DeadButton = document.querySelector('[data-category="left4dead"]');
let resultEl = document.querySelector("#result");
let scoreEl = document.querySelector("#score");
let nextButton = document.querySelector("#next-button");
let finalResultEl = document.querySelector("#final-result");
let restartButton = document.querySelector("#restart-button");

let currentTitle;
let currentQuestion = 0;
let score = 0;

function startQuiz(category) {
  if (category === "school") {
    questions = schoolQuestions;
    currentTitle = "Питання за 1–10 класи";
  } else {
    questions = left4DeadQuestions;
    currentTitle = "Left 4 Dead";
  }

  currentQuestion = 0;
  score = 0;
  scoreEl.textContent = "Рахунок: " + score;

  categoryScreen.hidden = true;
  endScreen.hidden = true;
  questionScreen.hidden = false;
  showQuestion();
}

function showQuestion() {
  let question = questions[currentQuestion];
  progressEl.textContent =
    currentTitle +
    " — " +
    (currentQuestion + 1) +
    " з " +
    questions.length;
  questionEl.textContent = question.label
    ? question.label + ": " + question.text
    : question.text;
  resultEl.textContent = "";
  nextButton.hidden = true;
  answersEl.classList.remove("hidden");

  answer1.textContent = question.answers[0];
  answer2.textContent = question.answers[1];
  answer3.textContent = question.answers[2];
  answer1.classList.remove("correct", "incorrect");
  answer2.classList.remove("correct", "incorrect");
  answer3.classList.remove("correct", "incorrect");
}

function selectAnswer(selectedNumber) {
  let question = questions[currentQuestion];
  let isCorrect = selectedNumber === question.right;

  if (question.right === 1) {
    answer1.classList.add("correct");
  } else if (question.right === 2) {
    answer2.classList.add("correct");
  } else {
    answer3.classList.add("correct");
  }

  if (!isCorrect) {
    if (selectedNumber === 1) {
      answer1.classList.add("incorrect");
    } else if (selectedNumber === 2) {
      answer2.classList.add("incorrect");
    } else {
      answer3.classList.add("incorrect");
    }
  }
  answersEl.classList.add("hidden");

  if (isCorrect) {
    score += 1;
    scoreEl.textContent = "Рахунок: " + score;
    resultEl.textContent = "Правильно!";
  } else {
    resultEl.textContent =
      "Неправильно. Правильна відповідь: " +
      question.answers[question.right - 1];
  }

  nextButton.textContent =
    currentQuestion + 1 === questions.length
      ? "Показати результат"
      : "Наступне питання";
  nextButton.hidden = false;
}

function showNextQuestion() {
  currentQuestion += 1;

  if (currentQuestion === questions.length) {
    questionScreen.hidden = true;
    endScreen.hidden = false;
    finalResultEl.textContent = "Кінець! " + score + " з " + questions.length;
    return;
  }

  showQuestion();
}

function returnToCategories() {
  endScreen.hidden = true;
  categoryScreen.hidden = false;
}

function startSchoolQuiz() {
  startQuiz("school");
}

function startLeft4DeadQuiz() {
  startQuiz("left4dead");
}

function selectAnswer1() {
  selectAnswer(1);
}

function selectAnswer2() {
  selectAnswer(2);
}

function selectAnswer3() {
  selectAnswer(3);
}

schoolButton.addEventListener("click", startSchoolQuiz);
left4DeadButton.addEventListener("click", startLeft4DeadQuiz);
answer1.addEventListener("click", selectAnswer1);
answer2.addEventListener("click", selectAnswer2);
answer3.addEventListener("click", selectAnswer3);
nextButton.addEventListener("click", showNextQuestion);
restartButton.addEventListener("click", returnToCategories);

startQuiz("school");