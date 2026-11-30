let plus = document.querySelector("#plus");
let clicksDisplay = document.querySelector("#clicks");
let clicks = 0;
function click() {
  clicks++;
  clicksDisplay.textContent = `Кліків: ${clicks}`;
  if (clicks >= 10) {
    plus.classList.add("gold");
  }
}
plus.addEventListener("click", click);
