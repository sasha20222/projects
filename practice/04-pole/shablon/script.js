let button = document.querySelector("#submit");
let result = document.querySelector("#result");
let answer = document.querySelector("#answer");
let right = new Audio("sounds/right.wav");
let wrong = new Audio("sounds/wrong.wav");
function checkAnswer() {
  let answerValue = answer.value;
  result.textContent = `you entered: ${answerValue}`;
  if (answerValue.trim() === "") {
    result.textContent = "Please enter an answer.";
    return;
  }
  if (answerValue.trim().toLowerCase() === "київ") {
    result.textContent = `you entered: ${answerValue} - Correct!`;
    right.play();
  } else {
    result.textContent = `you entered: ${answerValue} - Incorrect.`;
    wrong.play();
  }
}
button.addEventListener("click", checkAnswer);
