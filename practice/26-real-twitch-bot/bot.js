let fs = require("fs");
let path = require("path");
let token = process.env.TWITCH_TOKEN;

if (!token) {
  throw new Error("Set TWITCH_TOKEN in .env.");
}

let statsPath = path.join(__dirname, "stats.json");
let deaths = 0;
if (fs.existsSync(statsPath)) {
  let savedStats = JSON.parse(fs.readFileSync(statsPath, "utf8"));
  if (
    savedStats === null ||
    !Number.isInteger(savedStats.deaths) ||
    savedStats.deaths < 0
  ) {
    throw new Error("stats.json must contain a non-negative integer deaths value.");
  }
  deaths = savedStats.deaths;
}

let channel = "#oleksandr986";
let commands = {
  "!привіт": "Привіт, чат! 👋",
  "!ігри": "Граємо в різне! Напиши, у що хочеш зіграти.",
  "!тг": "Телеграм: https://t.me/c/3751509264/1",
  "!кубик": "Кидаю кубик...",
};
let englishLetters = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM";
let ukrainianLetters =
  "йцукенгшщзфівапролдячсмитьЙЦУКЕНГШЩЗФІВАПРОЛДЯЧСМИТЬ";
let cooldownCommands = [];
let cooldownTimes = [];
let cooldownDuration = 4000;
let lastMessageUsers = [];
let lastMessages = [];

let socket = new WebSocket("wss://irc-ws.chat.twitch.tv:443");
let messageBuffer = "";

function translateKeyboardLayout(text) {
  let translated = "";
  for (let index = 0; index < text.length; index++) {
    let character = text[index];
    let letterIndex = englishLetters.indexOf(character);
    if (letterIndex >= 0) {
      translated += ukrainianLetters[letterIndex];
    } else {
      translated += character;
    }
  }

  let result = "";
  for (let index = 0; index < translated.length; ) {
    let greeting = "";
    for (
      let offset = 0;
      offset < 6 && index + offset < translated.length;
      offset++
    ) {
      greeting += translated[index + offset];
    }
    if (greeting.toLowerCase() === "привет") {
      if (greeting === greeting.toUpperCase()) {
        result += "ПРИВІТ";
      } else if (greeting[0] === greeting[0].toUpperCase()) {
        result += "Привіт";
      } else {
        result += "привіт";
      }
      index += 6;
    } else {
      result += translated[index];
      index++;
    }
  }
  return result;
}

function connect() {
  socket.send("PASS " + token + "\r\n");
  socket.send("NICK oleksandr986\r\n");
  socket.send("JOIN " + channel + "\r\n");
}

function handleMessage(event) {
  messageBuffer += event.data;
  let lines = messageBuffer.split("\r\n");
  messageBuffer = lines.pop();

  for (let line of lines) {
    console.log(line);
    if (line.startsWith("PING ")) {
      socket.send("PONG " + line.slice(5) + "\r\n");
    } else {
      let parts = line.split(" ");
      if (parts[0].startsWith("@")) {
        parts.shift();
      }

      if (
        parts.length > 3 &&
        parts[1] === "PRIVMSG" &&
        parts[2].toLowerCase() === channel
      ) {
        let username = parts[0].slice(1).split("!")[0];
        let text = "";
        for (let index = 3; index < parts.length; index++) {
          if (index > 3) {
            text += " ";
          }
          text += parts[index];
        }
        text = text.slice(1);
        let viewer = username.toLowerCase();
        let viewerIndex = lastMessageUsers.indexOf(viewer);
        if (text !== "" && text[0] !== "!") {
          if (viewerIndex === -1) {
            lastMessageUsers.push(viewer);
            lastMessages.push(text);
            viewerIndex = lastMessageUsers.length - 1;
          } else {
            lastMessages[viewerIndex] = text;
          }
        }
        let command = text.trim().split(" ")[0].toLowerCase();
        let input = text.trim().slice(command.length).trim();
        if (command === "!блін" && input === "" && viewerIndex >= 0) {
          input = lastMessages[viewerIndex];
        }
        let isKnownCommand =
          commands[command] !== undefined ||
          (command === "!блін" && input !== "") ||
          command === "!смерті";
        let shouldRunCommand = true;
        if (isKnownCommand) {
          let currentTime = Date.now();
          let commandIndex = cooldownCommands.indexOf(command);
          if (
            commandIndex >= 0 &&
            currentTime - cooldownTimes[commandIndex] < cooldownDuration
          ) {
            shouldRunCommand = false;
          } else if (commandIndex >= 0) {
            cooldownTimes[commandIndex] = currentTime;
          } else {
            cooldownCommands.push(command);
            cooldownTimes.push(currentTime);
          }
        }
        if (shouldRunCommand && isKnownCommand) {
          let response;
          if (command === "!блін") {
            response = translateKeyboardLayout(input);
          } else if (command === "!смерті") {
            deaths++;
            fs.writeFileSync(
              statsPath,
              JSON.stringify({ deaths: deaths }, null, 2),
            );
            response = "Смертей за стрім: " + deaths;
          } else if (command === "!кубик") {
            response = "Випало: " + (Math.floor(Math.random() * 6) + 1);
          } else {
            response = commands[command];
          }
          if (response) {
            console.log(
              username +
                " використав команду " +
                command +
                "; відповідь: " +
                response,
            );
            socket.send("PRIVMSG #oleksandr986 :" + response + "\r\n");
          }
        }
      }
    }
  }
}

socket.addEventListener("open", connect);
socket.addEventListener("message", handleMessage);
