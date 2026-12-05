let button = document.querySelector("#submit");
let result = document.querySelector("#result");
let answer = document.querySelector("#answer");
function checkAnswer() {
  let answerValue = answer.value;
  result.textContent = `you entered: ${answerValue}`;
  if (answerValue === "Київ") {
    result.textContent = `you entered: ${answerValue} - Correct!`;
  } else {
    result.textContent = `you entered: ${answerValue} - Incorrect.`;
  }
}
button.addEventListener("click", checkAnswer);
