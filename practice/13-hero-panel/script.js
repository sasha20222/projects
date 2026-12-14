let heroEl = document.querySelector("#hero");
let hpEl = document.querySelector("#hp");
let statusEl = document.querySelector("#status");
let hitBtn = document.querySelector("#hit");
let healBtn = document.querySelector("#heal");
let shieldBtn = document.querySelector("#shieldBtn");
let logEl = document.querySelector("#log");
let resetBtn = document.querySelector("#reset");

let hp = 100;

function hit() {
  hp -= 20;
  if (hp < 0) {
    hp = 0;
  }

  if (hp <= 40) {
    heroEl.classList.add("danger");
  } else {
    heroEl.classList.remove("danger");
  }

  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Статус: удар";
  logEl.textContent += "Удар! ";
}

function heal() {
  hp += 20;

  if (hp <= 40) {
    heroEl.classList.add("danger");
  } else {
    heroEl.classList.remove("danger");
  }

  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Статус: хілка";
}

function toggleShield() {
  heroEl.classList.toggle("shield");
  statusEl.textContent = "Статус: щит перемкнено";
}

function resetHero() {
  hp = 100;
  hpEl.textContent = "HP: 100";
  statusEl.textContent = "Статус: готовий";
  logEl.textContent = "Лог: ";
  heroEl.classList.remove("danger");
  heroEl.classList.remove("shield");
}

hitBtn.addEventListener("click", hit);
healBtn.addEventListener("click", heal);
shieldBtn.addEventListener("click", toggleShield);
resetBtn.addEventListener("click", resetHero);
