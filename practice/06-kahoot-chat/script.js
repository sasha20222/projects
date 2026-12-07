let timers = document.querySelector("#timer");
let startButton = document.querySelector("#start");
let resultDisplay = document.querySelector("#result");
let time = 10;
let timerId;
function tick() {
  time -= 1;
  timers.textContent = `Час: ${time}`;
  if (time <= 0) {
    clearInterval(timerId);
    resultDisplay.textContent = "Час вийшов!";
  }
}
function startGame() {
  time = 10;
  timers.textContent = `Час: ${time}`;
  resultDisplay.textContent = "";
  timerId = setInterval(tick, 1000);
}
startButton.addEventListener("click", startGame);
