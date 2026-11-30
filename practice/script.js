document.querySelector("#plus");
document.querySelector("#clicks");
let clicks = 0;
function click() {
  clicks++;
  clicks.textContent = `Кліків: ${clicks}`;
  if (clicks >= 10) {
    plus.classList.add("gold");
  }
}
plus.addEventListener("click", click);
