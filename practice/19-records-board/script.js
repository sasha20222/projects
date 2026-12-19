let nameInput = document.getElementById("playerName");
let scoreInput = document.getElementById("playerScore");
let addBtn = document.getElementById("addBtn");
let statusEl = document.getElementById("status");
let listEl = document.getElementById("list");

let records = [];

function renderList() {
  listEl.innerHTML = "";

  for (let item of records) {
    let li = document.createElement("li");
    li.textContent = `${item.name} — ${item.score}`;
    listEl.append(li);
  }
}

function addRecord() {
  let name = nameInput.value.trim();
  let score = Number(scoreInput.value);

  if (name === "" || score <= 0 || Number.isNaN(score)) {
    statusEl.textContent = "Введіть імʼя гравця та додатну кількість очок.";
    return;
  }

  records.push({ name: name, score: score });
  nameInput.value = "";
  scoreInput.value = "";
  statusEl.textContent = "Рекорд додано!";
  renderList();
}

addBtn.addEventListener("click", addRecord);