let xpEl = document.querySelector("#xp");
let rankEl = document.querySelector("#rank");
let fightBtn = document.querySelector("#fight");
let awardsEl = document.querySelector("#awards");
let xp = 0;
let rank = "Новачок";

function fight() {
  xp += 30;
  xpEl.textContent = "XP: " + xp;
  console.log("Бій! XP:", xp);
  updateRank();
  updateAwards();
}
fightBtn.addEventListener("click", fight);
function updateRank() {
  if (xp >= 100) {
    rank = "Легенда";
  } else if (xp >= 50) {
    rank = "Боєць";
  } else {
    rank = "Новачок";
  }
  rankEl.textContent = "Ранг: " + rank;
  console.log("Ранг:", rank);
}
function updateAwards() {
  let text = "Нагороди: ";
  if (xp >= 50) {
    text += "Щит ";
  }
  if (xp >= 100) {
    text += "Меч";
  }
  awardsEl.textContent = text;
}
