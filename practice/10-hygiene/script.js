let hpEl = document.querySelector("#hp");
let manaEl = document.querySelector("#mana");
let statusEl = document.querySelector("#status");
let attackBtn = document.querySelector("#attack");
let magicBtn = document.querySelector("#magic");

let hp = 100;
let mana = 60;

function attack() {
  hp -= 20;
  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Атака!";
  console.log("Атака! HP:", hp);
}

function magic() {
  mana -= 15;
  manaEl.textContent = "Мана: " + mana;
  statusEl.textContent = "Магія!";
  console.log("Мана:", mana);
}

attackBtn.addEventListener("click", attack);
magicBtn.addEventListener("click", magic);
