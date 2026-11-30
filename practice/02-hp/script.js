let hp = 100;
let hitButton = document.querySelector("#hit");
let hpDisplay = document.querySelector("#hp");
let healButton = document.querySelector("#heal");

function hit() {
  hp -= 10;
  hpDisplay.textContent = "HP: " + hp;
  if (hp <= 30) {
    hpDisplay.classList.add("low");
  }
}
hitButton.addEventListener("click", hit);
function heal() {
  hp += 20;
  hpDisplay.textContent = "HP: " + hp;
  if (hp > 30) {
    hpDisplay.classList.remove("low");
  }
}
healButton.addEventListener("click", heal);
