let hp = 100;
let hitButton = document.querySelector("#hit");
let hpDisplay = document.querySelector("#hp");
function hit() {
  hp -= 10;
  hpDisplay.textContent = "HP: " + hp;
  if (hp <= 30) {
    hpDisplay.classList.add("low");
  }
}
hitButton.addEventListener("click", hit);
