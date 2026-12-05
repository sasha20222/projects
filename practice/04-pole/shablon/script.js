let button = document.querySelector("#submit");
let result = document.querySelector("#result");
let answer = document.querySelector("#answer");
function checkAnswer() {
  let answerValue = answer.value;
  result.textContent = `Ти ввів: ${answerValue}`;
}
button.addEventListener("click", checkAnswer);
