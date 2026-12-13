let msgInput = document.querySelector("#msg");
let parseBtn = document.querySelector("#parse");
let nickEl = document.querySelector("#nick");
let textEl = document.querySelector("#text");

function parseMessage() {
  let raw = msgInput.value;
  let parts = raw.split(":");

  nickEl.textContent = "Нік: " + parts[0];
  textEl.textContent = "Текст: " + parts[1];
  console.log(parts[0], parts[1]);
}

parseBtn.addEventListener("click", parseMessage);
let lootInput = document.querySelector("#lootInput");
let lootBtn = document.querySelector("#showLoot");
let lootEl = document.querySelector("#loot");

function showLoot() {
  let rawLoot = lootInput.value.trim();
  if (rawLoot === "") {
    return;
  }
  let items = rawLoot.split(",");
  let out = "Лут: ";

  for (let i = 0; i < items.length; i += 1) {
    out += items[i] + " ";
    console.log(items[i]);
  }

  lootEl.textContent = out;
}

lootBtn.addEventListener("click", showLoot);
