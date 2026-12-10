let hpEl = document.querySelector("#hp");
let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let hitBtn = document.querySelector("#hit");
let shieldBtn = document.querySelector("#shield");
let bonusBtn = document.querySelector("#bonus");

let hp = 100;
let coins = 50;

function hit() {
  hp -= 20;
  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Отримав удар!";
  console.log("Удар! HP:", hp);
}

function shield() {
  hp += 10;
  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Поставив щит!";
  console.log("Щит! HP:", hp);
}
function bonus() {
  coins += 25;
  coinsEl.textContent = "Монети: " + coins;
  statusEl.textContent = "Отримав бонус!";
  console.log("Бонус! Монети:", coins);
}
hitBtn.addEventListener("click", hit);
shieldBtn.addEventListener("click", shield);
bonusBtn.addEventListener("click", bonus);
