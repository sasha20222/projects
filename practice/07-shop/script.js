let coinss = document.querySelector("#coins");
let items = document.querySelector("#item");
let status = document.querySelector("#status");
let buyButton = document.querySelector("#buy");
let nextButton = document.querySelector("#next");
let coins = 100;
let current = 0;
let itemsList = [
  { name: "Меч", price: 50 },
  { name: "Щит", price: 30 },
  { name: "Зілля", price: 20 },
  { name: "Броня", price: 80 },
  { name: "Книга заклять", price: 100 },
];
function showItem() {
  let item = itemsList[current];
  items.textContent = `Предмет: ${item.name}` + " - " + item.price + " монет";
  coinss.textContent = `Монети: ${coins}`;
  status.textContent = `Статус: Готовий`;
}
showItem();
function buy() {
  let item = itemsList[current];
  if (coins >= item.price) {
    coins -= item.price;
    coinss.textContent = `Монети: ${coins}`;
    status.textContent = `Статус: Куплено ${item.name}`;
  } else {
    status.textContent = `Статус: Недостатньо монет`;
  }
}
function nextItem() {
  current += 1;
  if (current >= itemsList.length) {
    current = 0;
  }
  statusEl.textContent = "";
  showItem();
}
buyButton.addEventListener("click", buy);
nextButton.addEventListener("click", nextItem);
