let heroEl = document.querySelector("#hero");
let hpEl = document.querySelector("#hp");
let statusEl = document.querySelector("#status");
let hitBtn = document.querySelector("#hit");
let healBtn = document.querySelector("#heal");

let hp = 100;

function hit() {
  hp -= 20;
  if (hp < 0) {
    hp = 0;
  }

  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Статус: удар";
}

function heal() {
  hp += 20;

  hpEl.textContent = "HP: " + hp;
  statusEl.textContent = "Статус: хілка";
}

hitBtn.addEventListener("click", hit);
healBtn.addEventListener("click", heal);
