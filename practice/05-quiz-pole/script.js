let question = document.querySelector("#question");
let answer = document.querySelector("#answer");
let submitButton = document.querySelector("#submit");
let nextButton = document.querySelector("#next");
let scoreDisplay = document.querySelector("#score");
let resultDisplay = document.querySelector("#result");
let curent = 0;
let score = 0;
let questions = [
  { question: "Який рік зараз?", answer: "2026" },
  { question: "Який місяць зараз?", answer: "грудень" },
  { question: "Який день тижня зараз?", answer: "неділя" },
];
function show() {
  question.textContent = questions[curent].question;
  answer.value = "";
  resultDisplay.textContent = "";
}
show();
