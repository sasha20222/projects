let question = document.querySelector("#question");
let answer = document.querySelector("#answer");
let submitButton = document.querySelector("#submit");
let nextButton = document.querySelector("#next");
let scoreDisplay = document.querySelector("#score");
let resultDisplay = document.querySelector("#result");
let current = 0;
let score = 0;
let questions = [
  { text: "Який рік зараз?", answer: "2026" },
  { text: "Який місяць зараз?", answer: "грудень" },
  { text: "Який день тижня зараз?", answer: "неділя" },
];
function show() {
  question.textContent = questions[current].text;
  answer.value = "";
  resultDisplay.textContent = "";
}
show();
function checkAnswer() {
  let answerValue = answer.value.trim().toLowerCase();
  let correctAnswer = questions[current].answer.toLowerCase();
  if (answerValue === "") {
    resultDisplay.textContent = "Please enter an answer.";
    return;
  }
  if (answerValue === correctAnswer) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    resultDisplay.textContent = `Correct answer is: ${questions[current].answer}`;
  } else {
    resultDisplay.textContent = `Incorrect answer. Correct answer is: ${questions[current].answer}`;
  }
}
submitButton.addEventListener("click", checkAnswer);
function next() {
  current++;
  if (current >= questions.length) {
    scoreDisplay.textContent = `Score: ${score} out of ${questions.length}`;
  } else {
    show();
  }
}
nextButton.addEventListener("click", next);
