let answersA = document.querySelector("#answer-a");
let answersB = document.querySelector("#answer-b");
let answersC = document.querySelector("#answer-c");
let questionss = document.querySelector("#question");
let current = 0;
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
  document.querySelector("#answer-a").textContent = question.a;
  document.querySelector("#answer-b").textContent = question.b;
  document.querySelector("#answer-c").textContent = question.c;
}
show();
