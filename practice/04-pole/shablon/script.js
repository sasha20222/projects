let button = document.querySelector("#submit");
let result = document.querySelector("#result");
let answer = document.querySelector("#answer");
function checkAnswer() {
  let answerValue = answer.value;
  result.textContent = `you entered: ${answerValue}`;
  if (answerValue === "Київ") {
    result.textContent += " - Correct!";
  } else {
    result.textContent += " - Incorrect.";
  }
}
button.addEventListener("click", checkAnswer);
