let resultEl = document.querySelector("#result");
let spinBtn = document.querySelector("#spinBtn");

let tasks = [
  "Гра без HUD",
  "Тільки пістолет",
  "5 хвилин без бігу",
  "Наступний раунд — без стрибків",
  "Коментуй кожну свою дію",
];

function spin() {
  let index = Math.floor(Math.random() * tasks.length);
  resultEl.textContent = tasks[index];
}

spinBtn.addEventListener("click", spin);