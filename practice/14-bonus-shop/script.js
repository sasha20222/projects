let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let shieldCard = document.querySelector("#shieldCard");
let buyShieldBtn = document.querySelector("#buyShield");

let coins = 100;

function buyShield() {
  if (coins >= 50) {
    coins -= 50;
    coinsEl.textContent = "Монети: " + coins;
    statusEl.textContent = "Куплено: Щит!";
    shieldCard.classList.add("bought");
  } else {
    statusEl.textContent = "Не вистачає монет!";
  }
}

buyShieldBtn.addEventListener("click", buyShield);
