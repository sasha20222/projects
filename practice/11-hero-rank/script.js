let xpEl = document.querySelector("#xp");
let rankEl = document.querySelector("#rank");
let fightBtn = document.querySelector("#fight");

let xp = 0;
let rank = "Новачок";

function fight() {
  xp += 30;
  xpEl.textContent = "XP: " + xp;
  console.log("Бій! XP:", xp);
  updateRank();
}
fightBtn.addEventListener("click", fight);
function updateRank() {
  if (xp >= 100) {
    rank = "Герой";
  } else if (xp >= 50) {
    rank = "Досвідчений";
  } else {
    rank = "Новачок";
  }
  rankEl.textContent = "Ранг: " + rank;
  console.log("Ранг:", rank);
}
