let hpEl = document.querySelector("#hp");
let coinsEl = document.querySelector("#coins");
let statusEl = document.querySelector("#status");
let hitBtn = document.querySelector("#hit");
let shieldBtn = document.querySelector("#shield");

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

hitBtn.addEventListener("click", hit);
shieldBtn.addEventListener("click", shield);
