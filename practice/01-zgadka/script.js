let plus = document.querySelector("#plus");
let clicksDisplay = document.querySelector("#clicks");
let clicks = 0;
function click() {
  clicks += 1;
  clicksDisplay.textContent = "Кліків: " + clicks;
  if (clicks >= 10) {
    clicksDisplay.classList.add("gold");
  }
}
plus.addEventListener("click", click);
