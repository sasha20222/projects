let button = document.querySelector("#submit");
let result = document.querySelector("#result");
let answer = document.querySelector("#answer");
function checkAnswer() {
  let answerValue = answer.value;
  result.textContent = `you entered: ${answerValue}`;
}
button.addEventListener("click", checkAnswer);
