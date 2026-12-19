let resultEl = document.querySelector("#result");
let spinBtn = document.querySelector("#spinBtn");
let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let countEl = document.querySelector("#count");

let tasks = [
  "Гра без HUD",
  "Тільки пістолет",
  "5 хвилин без бігу",
  "Наступний раунд — без стрибків",
  "Коментуй кожну свою дію",
];

let saved = localStorage.getItem("streamTasks");
if (saved !== null) {
  tasks = JSON.parse(saved);
}

function spin() {
  let index = Math.floor(Math.random() * tasks.length);
  resultEl.textContent = tasks[index];
}

function updateCount() {
  countEl.textContent = "Усього челенджів: " + tasks.length;
}

function addTask() {
  let text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  tasks.push(text);
  localStorage.setItem("streamTasks", JSON.stringify(tasks));
  taskInput.value = "";
  updateCount();
}

spinBtn.addEventListener("click", spin);
addBtn.addEventListener("click", addTask);
updateCount();