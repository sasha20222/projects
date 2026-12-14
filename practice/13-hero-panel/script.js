let heroEl = document.querySelector("#hero");
let hpEl = document.querySelector("#hp");
let statusEl = document.querySelector("#status");
let hitBtn = document.querySelector("#hit");
let healBtn = document.querySelector("#heal");
let shieldBtn = document.querySelector("#shieldBtn");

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
  let shieldEnabled = heroEl.classList.toggle("shield");
  statusEl.textContent = shieldEnabled;
  if (shieldEnabled) {
    statusEl.textContent = "Статус: щит увімкнено";
  } else {
    statusEl.textContent = "Статус: щит вимкнено";
  }
}

hitBtn.addEventListener("click", hit);
healBtn.addEventListener("click", heal);
shieldBtn.addEventListener("click", toggleShield);
