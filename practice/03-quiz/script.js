let questionElement = document.querySelector("#question");
let scoreElement = document.querySelector("#score");
let buttons = document.querySelectorAll(".answers button");

let questions = [
  {
    text: "Скільки буде 7 × 8?",
    a: "54",
    b: "56",
    c: "64",
    right: "b",
  },
  {
    text: "Яка планета найближча до Сонця?",
    a: "Венера",
    b: "Земля",
    c: "Меркурій",
    right: "c",
  },
  {
    text: "Яке слово є іменником?",
    a: "Швидко",
    b: "Веселий",
    c: "Мандрівка",
    right: "c",
  },
  {
    text: "Скільки сторін має трикутник?",
    a: "Три",
    b: "Чотири",
    c: "П'ять",
    right: "a",
  },
  {
    text: "Який газ потрібен людині для дихання?",
    a: "Кисень",
    b: "Водень",
    c: "Гелій",
    right: "a",
  },
  {
    text: "Яка столиця України?",
    a: "Львів",
    b: "Київ",
    c: "Одеса",
    right: "b",
  },
  {
    text: "Скільки сантиметрів в одному метрі?",
    a: "10",
    b: "100",
    c: "1000",
    right: "b",
  },
  {
    text: "Хто написав казку «Фарбований Лис»?",
    a: "Леся Українка",
    b: "Іван Франко",
    c: "Тарас Шевченко",
    right: "b",
  },
  {
    text: "Який океан є найбільшим?",
    a: "Тихий",
    b: "Атлантичний",
    c: "Індійський",
    right: "a",
  },
  {
    text: "Який знак ставлять у кінці питального речення?",
    a: "Крапку",
    b: "Знак оклику",
    c: "Знак питання",
    right: "c",
  },
  {
    text: "Скільки буде 144 ÷ 12?",
    a: "11",
    b: "12",
    c: "14",
    right: "b",
  },
  {
    text: "Яка частина рослини поглинає воду з ґрунту?",
    a: "Квітка",
    b: "Листок",
    c: "Корінь",
    right: "c",
  },
  {
    text: "На якому материку розташована Україна?",
    a: "Євразія",
    b: "Африка",
    c: "Австралія",
    right: "a",
  },
  {
    text: "Яка з цих тварин є ссавцем?",
    a: "Жаба",
    b: "Дельфін",
    c: "Черепаха",
    right: "b",
  },
  {
    text: "Скільки хвилин у двох годинах?",
    a: "60",
    b: "100",
    c: "120",
    right: "c",
  },
  {
    text: "Якою мовою написано «Кобзар» Тараса Шевченка?",
    a: "Польською",
    b: "Українською",
    c: "Французькою",
    right: "b",
  },
  {
    text: "Який орган перекачує кров в організмі людини?",
    a: "Легені",
    b: "Шлунок",
    c: "Серце",
    right: "c",
  },
  {
    text: "Яке число є парним?",
    a: "37",
    b: "42",
    c: "55",
    right: "b",
  },
  {
    text: "Як називається перехід води з рідкого стану в газоподібний?",
    a: "Замерзання",
    b: "Танення",
    c: "Випаровування",
    right: "c",
  },
  {
    text: "Яка гора є найвищою в Україні?",
    a: "Говерла",
    b: "Петрос",
    c: "Роман-Кош",
    right: "a",
  },
];

let current = 0;
let score = 0;

function show() {
  if (current >= questions.length) {
    questionElement.textContent = `Квіз завершено! Твій результат: ${score} з ${questions.length}.`;
    return;
  }

  let question = questions[current];
  questionElement.textContent = question.text;
  buttons[0].textContent = question.a;
  buttons[1].textContent = question.b;
  buttons[2].textContent = question.c;
}

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (current >= questions.length) {
      return;
    }

    let answer = ["a", "b", "c"][index];
    if (answer === questions[current].right) {
      score += 1;
      scoreElement.textContent = `Рахунок: ${score}`;
    }

    current += 1;
    show();
  });
});

show();