let hpEl = document.querySelector("#hp");
let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let trainBtn = document.querySelector("#train");
let resetBtn = document.querySelector("#reset");
let healBtn = document.querySelector("#heal");

let hp = 50;
let coins = 0;

function train() {
  coins += 20;
  coinsEl.textContent = "Монети: " + coins;
  statusEl.textContent = "Потренувався!";
  console.log("Потренувався! Монети: " + coins);
}

function heal() {
  hp += 30;
  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Вилікувався!";
  console.log("Вилікувався! HP: " + hp);
}
function resetGame() {
  hp = 50;
  coins = 0;
  hpEl.textContent = "HP: " + hp;
  coinsEl.textContent = "Монети: " + coins;
  statusEl.textContent = "Готовий до бою";
  console.log("Гра скинута! HP: " + hp + ", Монети: " + coins);
}
resetBtn.addEventListener("click", resetGame);
trainBtn.addEventListener("click", train);
healBtn.addEventListener("click", heal);
