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
