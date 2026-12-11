let xpEl = document.querySelector("#xp");
let rankEl = document.querySelector("#rank");
let fightBtn = document.querySelector("#fight");

let xp = 0;
let rank = "Новачок";

function fight() {
  xp += 30;
  xpEl.textContent = "XP: " + xp;
  console.log("Бій! XP:", xp);
}
fightBtn.addEventListener("click", fight);
0;
