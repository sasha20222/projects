let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let earnBtn = document.querySelector("#earn");
let buyShieldBtn = document.querySelector("#buyShield");
let resetBtn = document.querySelector('#reset');

let coins = 100;
let saved = localStorage.getItem("shopCoins");
if (saved !== null) {
  coins = Number(saved);
}
coinsEl.textContent = "Монети: " + coins;

function earnCoins() {
  coins += 50;
  coinsEl.textContent = "Монети: " + coins;
  statusEl.textContent = "Статус: зароблено 50 монет";
  localStorage.setItem("shopCoins", coins);
}

function buyShield() {
  if (coins >= 50) {
    coins -= 50;
    coinsEl.textContent = "Монети: " + coins;
    statusEl.textContent = "Статус: щит куплено";
    localStorage.setItem("shopCoins", coins);
  } else {
    statusEl.textContent = "Не вистачає монет!";
  }
}

function resetCoins() {
  localStorage.removeItem('shopCoins');
  coins = 100;
  coinsEl.textContent = "Монети: 100";
  statusEl.textContent = "Прогрес скинуто";
}

earnBtn.addEventListener("click", earnCoins);
buyShieldBtn.addEventListener("click", buyShield);
resetBtn.addEventListener('click', resetCoins);
