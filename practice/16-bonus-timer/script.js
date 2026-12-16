let timeElement = document.querySelector('#time');
let statusElement = document.querySelector('#status');
let startButton = document.querySelector('#start');
let stopButton = document.querySelector('#stop');
let timeLeft = 10;
let timerId = null;

function tick() {
  timeLeft -= 1;
  timeElement.textContent = `Час: ${timeLeft}`;

  if (timeLeft <= 0) {
    clearInterval(timerId);
    timerId = null;
    statusElement.textContent = 'Час вийшов!';
  }
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = 10;
  timeElement.textContent = `Час: ${timeLeft}`;
  statusElement.textContent = 'Статус: запущено';
  timerId = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  statusElement.textContent = 'Статус: зупинено';
}

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);