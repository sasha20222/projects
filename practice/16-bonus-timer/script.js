let timeElement = document.querySelector('#time');
let statusElement = document.querySelector('#status');
let startButton = document.querySelector('#start');
let stopButton = document.querySelector('#stop');
let scoreElement = document.querySelector('#score');
let bestEl = document.querySelector('#best');
let hitButton = document.querySelector('#hit');
let boostButton = document.querySelector('#boost');
let timeLeft = 10;
let timerId = null;
let score = 0;
let best = 0;
let boostOn = false;
let saved = localStorage.getItem('timerBest');

if (saved !== null) {
  best = Number(saved);
  bestEl.textContent = `Рекорд: ${best}`;
}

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

function hit() {
  if (boostOn) {
    score += 20;
  } else {
    score += 10;
  }
  scoreElement.textContent = `Бали: ${score}`;

  if (score > best) {
    best = score;
    bestEl.textContent = `Рекорд: ${best}`;
    localStorage.setItem('timerBest', best);
  }
}

function endBonus() {
  boostOn = false;
  statusElement.classList.remove('active');
  statusElement.textContent = 'Бонус закінчився';
}

function startBonus() {
  boostOn = true;
  statusElement.classList.add('active');
  statusElement.textContent = 'Бонус ×2 активний!';
  setTimeout(endBonus, 3000);
}

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
hitButton.addEventListener('click', hit);
boostButton.addEventListener('click', startBonus);