let chat = document.querySelector("#chat");
let nickInput = document.querySelector("#nickInput");
let msgInput = document.querySelector("#msgInput");
let sendBtn = document.querySelector("#sendBtn");
let botCount = document.querySelector("#botCount");
let channelInput = document.querySelector("#channelInput");
let connectBtn = document.querySelector("#connectBtn");
let cmdNameInput = document.querySelector("#cmdNameInput");
let cmdReplyInput = document.querySelector("#cmdReplyInput");
let addCmdBtn = document.querySelector("#addCmdBtn");
let commands = {};
let twitchSocket = null;
let commandCooldown = 4000;
let lastCommandTime = {};

commands["!ігри"] = "Сьогодні обираємо гру разом із чатом!";
commands["!діскорд"] = "Приєднуйся до Discord: https://discord.gg/A473frZXc";
commands["!телеграм"] = "Наш Telegram: https://t.me/+w_O3CibbOh5mYjU0";
commands["!розклад"] = "Стріми бувають регулярно. Стеж за анонсами в ТГ!";
commands["!привіт"] = "Привіт! Радий бачити тебе на каналі!";
commands["!кубик"] = "Кидаю кубик!";

let savedCommands = localStorage.getItem("twitchBotCommands");
if (savedCommands) {
  let parsedCommands = JSON.parse(savedCommands);
  let savedNames = Object.keys(parsedCommands);
  let savedIndex = 0;

  while (savedIndex < savedNames.length) {
    let name = savedNames[savedIndex];
    commands[name] = parsedCommands[name];
    savedIndex = savedIndex + 1;
  }
}

addCmdBtn.onclick = function () {
  let name = cmdNameInput.value.trim().toLowerCase();
  let reply = cmdReplyInput.value.trim();

  if (name === "" || reply === "") {
    return;
  }

  if (name.charAt(0) !== "!") {
    name = "!" + name;
  }

  commands[name] = reply;

  let savedCommands = {};
  let commandNames = Object.keys(commands);
  let index = 0;

  while (index < commandNames.length) {
    let commandName = commandNames[index];
    savedCommands[commandName] = commands[commandName];
    index = index + 1;
  }

  localStorage.setItem("twitchBotCommands", JSON.stringify(savedCommands));
  cmdNameInput.value = "";
  cmdReplyInput.value = "";
};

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
  processBotCommand(message);
  msgInput.value = "";
  msgInput.focus();
}

function processBotCommand(message) {
  let cleanedMessage = message.trim().toLowerCase();
  let command = "";
  let charIndex = 0;

  while (charIndex < cleanedMessage.length && cleanedMessage[charIndex] !== " ") {
    command = command + cleanedMessage[charIndex];
    charIndex = charIndex + 1;
  }

  let reply = commands[command];

  if (reply === undefined) {
    return;
  }

  let now = Date.now();
  let lastTime = lastCommandTime[command];

  if (lastTime && now - lastTime < commandCooldown) {
    return;
  }

  lastCommandTime[command] = now;

  if (command === "!кубик") {
    reply = "На кубику випало " + (Math.floor(Math.random() * 6) + 1) + "!";
  }

  addChatMessage("Бот: " + reply);
  botCount.textContent = Number(botCount.textContent) + 1;
}

sendBtn.onclick = sendMessage;

connectBtn.onclick = function () {
  let channel = channelInput.value.trim().toLowerCase();
  channel = channel.replace("#", "");

  if (channel === "") {
    return;
  }

  if (twitchSocket) {
    twitchSocket.close();
  }

  twitchSocket = new WebSocket("wss://irc-ws.chat.twitch.tv:443");

  twitchSocket.onopen = function () {
    let userNumber = Math.floor(Math.random() * 1000000);
    twitchSocket.send("NICK justinfan" + userNumber);
    twitchSocket.send("JOIN #" + channel);
  };

  twitchSocket.onmessage = function (event) {
    let lines = event.data.split("\n");
    let index = 0;

    while (index < lines.length) {
      let line = lines[index].replace("\r", "").trim();

      if (line.indexOf("PING") === 0) {
        twitchSocket.send("PONG " + line.substring(5));
      }

      if (line.indexOf("PRIVMSG") !== -1) {
        let prefixEnd = line.indexOf(" PRIVMSG ");
        let privmsgStart = line.indexOf(" :", prefixEnd);
        let nickStart = line.lastIndexOf(":", prefixEnd) + 1;

        if (prefixEnd !== -1 && privmsgStart !== -1) {
          let nickAndHost = line.substring(nickStart, prefixEnd);
          let nick = nickAndHost.split("!")[0];
          let message = line.substring(privmsgStart + 2);

          if (nick !== "" && message !== "") {
            addChatMessage(nick + ": " + message);
            processBotCommand(message);
          }
        }
      }

      index = index + 1;
    }
  };
};
