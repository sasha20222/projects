let hpEl = document.querySelector("#hp");
let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let trainBtn = document.querySelector("#train");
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
  hp = 50;
  hp += 30;
  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Вилікувався!";
  console.log("Вилікувався! HP: " + hp);
}

trainBtn.addEventListener("click", train);
healBtn.addEventListener("click", heal);
