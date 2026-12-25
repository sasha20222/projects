let chat = document.querySelector("#chat");
let nickInput = document.querySelector("#nickInput");
let msgInput = document.querySelector("#msgInput");
let sendBtn = document.querySelector("#sendBtn");
let botCount = document.querySelector("#botCount");
let commands = {};

commands["!ігри"] = "Сьогодні обираємо гру разом із чатом!";
commands["!діскорд"] = "Приєднуйся до Discord: https://discord.gg/A473frZXc";
commands["!телеграм"] = "Наш Telegram: https://t.me/+w_O3CibbOh5mYjU0";
commands["!розклад"] = "Стріми бувають регулярно. Стеж за анонсами в ТГ!";
commands["!привіт"] = "Привіт! Радий бачити тебе на каналі!";
commands["!кубик"] = "Кидаю кубик!";

function addChatMessage(text) {
  let emptyState = chat.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }

  let messageElement = document.createElement("p");
  messageElement.className = "chat-message";
  messageElement.textContent = text;
  chat.appendChild(messageElement);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  let nick = nickInput.value.trim();
  let message = msgInput.value.trim();

  if (message === "") {
    return;
  }

  if (nick === "") {
    nick = "Глядач";
  }

  addChatMessage(nick + ": " + message);

  let command = message.toLowerCase().split(" ")[0];
  let reply = commands[command];
  if (command === "!кубик") {
    reply = "На кубику випало " + (Math.floor(Math.random() * 6) + 1) + "!";
  }

  if (
    command === "!ігри" ||
    command === "!діскорд" ||
    command === "!телеграм" ||
    command === "!розклад" ||
    command === "!привіт" ||
    command === "!кубик"
  ) {
    addChatMessage("Бот: " + reply);
    botCount.textContent = Number(botCount.textContent) + 1;
  }

  msgInput.value = "";
  msgInput.focus();
}

sendBtn.onclick = sendMessage;
