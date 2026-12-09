let coinss = querySelector("#coins");
let items = querySelector("#items");
let status = querySelector("#status");
let buyButton = querySelector("#buy");
let nextButton = querySelector("#next");
let coins = 100;
let current = 0;
let itemsList = [
  { name: "Меч", price: 50 },
  { name: "Щит", price: 30 },
];
function showItem() {
  let item = itemsList[current];
  items.textContent = `Предмет: ${item.name}`;
  coinss.textContent = `Монети: ${coins}`;
  status.textContent = `Статус: Готовий`;
}
showItem();
