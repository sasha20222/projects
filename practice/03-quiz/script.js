let questionElement = document.querySelector("#question");
let scoreElement = document.querySelector("#score");
let buttonA = document.querySelector("#answer-a");
let buttonB = document.querySelector("#answer-b");
let buttonC = document.querySelector("#answer-c");
let nextButton = document.querySelector("#next");

let questions = [
  {
    text: "Скільки буде 7 × 8?",
    a: "54",
    b: "56",
    c: "64",
    right: 2,
  },
  {
    text: "Яка планета найближча до Сонця?",
    a: "Венера",
    b: "Земля",
    c: "Меркурій",
    right: 3,
  },
  {
    text: "Яке слово є іменником?",
    a: "Швидко",
    b: "Веселий",
    c: "Мандрівка",
    right: 3,
  },
  {
    text: "Скільки сторін має трикутник?",
    a: "Три",
    b: "Чотири",
    c: "П'ять",
    right: 1,
  },
  {
    text: "Який газ потрібен людині для дихання?",
    a: "Кисень",
    b: "Водень",
    c: "Гелій",
    right: 1,
  },
  {
    text: "Яка столиця України?",
    a: "Львів",
    b: "Київ",
    c: "Одеса",
    right: 2,
  },
  {
    text: "Скільки сантиметрів в одному метрі?",
    a: "10",
    b: "100",
    c: "1000",
    right: 2,
  },
  {
    text: "Хто написав казку «Фарбований Лис»?",
    a: "Леся Українка",
    b: "Іван Франко",
    c: "Тарас Шевченко",
    right: 2,
  },
  {
    text: "Який океан є найбільшим?",
    a: "Тихий",
    b: "Атлантичний",
    c: "Індійський",
    right: 1,
  },
  {
    text: "Який знак ставлять у кінці питального речення?",
    a: "Крапку",
    b: "Знак оклику",
    c: "Знак питання",
    right: 3,
  },
  {
    text: "Скільки буде 144 ÷ 12?",
    a: "11",
    b: "12",
    c: "14",
    right: 2,
  },
  {
    text: "Яка частина рослини поглинає воду з ґрунту?",
    a: "Квітка",
    b: "Листок",
    c: "Корінь",
    right: 3,
  },
  {
    text: "На якому материку розташована Україна?",
    a: "Євразія",
    b: "Африка",
    c: "Австралія",
    right: 1,
  },
  {
    text: "Яка з цих тварин є ссавцем?",
    a: "Жаба",
    b: "Дельфін",
    c: "Черепаха",
    right: 2,
  },
  {
    text: "Скільки хвилин у двох годинах?",
    a: "60",
    b: "100",
    c: "120",
    right: 3,
  },
  {
    text: "Якою мовою написано «Кобзар» Тараса Шевченка?",
    a: "Польською",
    b: "Українською",
    c: "Французькою",
    right: 2,
  },
  {
    text: "Який орган перекачує кров в організмі людини?",
    a: "Легені",
    b: "Шлунок",
    c: "Серце",
    right: 3,
  },
  {
    text: "Яке число є парним?",
    a: "37",
    b: "42",
    c: "55",
    right: 2,
  },
  {
    text: "Як називається перехід води з рідкого стану в газоподібний?",
    a: "Замерзання",
    b: "Танення",
    c: "Випаровування",
    right: 3,
  },
  {
    text: "Яка гора є найвищою в Україні?",
    a: "Говерла",
    b: "Петрос",
    c: "Роман-Кош",
    right: 1,
  },
];

let current = 0;
let score = 0;

function show() {
  if (current >= questions.length) {
    questionElement.textContent = "Квіз завершено! Твій результат: " + score + " з " + questions.length + ".";
    return;
  }

  let question = questions[current];
  questionElement.textContent = question.text;
  buttonA.textContent = question.a;
  buttonB.textContent = question.b;
  buttonC.textContent = question.c;
}

function checkAnswer(answer) {
  if (current >= questions.length) {
    return;
  }

  if (answer === questions[current].right) {
    score += 1;
    scoreElement.textContent = "Рахунок: " + score;
  }
}

function nextQuestion() {
  if (current >= questions.length) {
    return;
  }

  current += 1;
  show();
}

function answerA() {
  checkAnswer(1);
}

function answerB() {
  checkAnswer(2);
}

function answerC() {
  checkAnswer(3);
}

buttonA.addEventListener("click", answerA);
buttonB.addEventListener("click", answerB);
buttonC.addEventListener("click", answerC);
nextButton.addEventListener("click", nextQuestion);

show();