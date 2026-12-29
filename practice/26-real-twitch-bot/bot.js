let token = process.env.TWITCH_TOKEN;

if (!token) {
  throw new Error("Set TWITCH_TOKEN in .env.");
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
  socket.send("PASS " + token);
  socket.send("NICK oleksandr986");
  socket.send("JOIN " + channel);
}

function handleMessage(event) {
  messageBuffer += event.data;
  let lines = messageBuffer.split("\r\n");
  messageBuffer = lines.pop();

  for (let line of lines) {
    console.log(line);
    if (line.startsWith("PING ")) {
      socket.send("PONG " + line.slice(5));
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
        let command = text.trim().split(" ")[0].toLowerCase();
        let response;
        if (command === "!блін") {
          let input = text.trim().slice(command.length).trim();
          if (input) {
            response = translateKeyboardLayout(input);
          }
        } else {
          response = commands[command];
        }
        if (command === "!кубик") {
          response = "Випало: " + (Math.floor(Math.random() * 6) + 1);
        }
        if (response) {
          console.log(
            username +
              " використав команду " +
              command +
              "; відповідь: " +
              response,
          );
          socket.send("PRIVMSG #oleksandr986 :" + response);
        }
      }
    }
  }
}

socket.addEventListener("open", connect);
socket.addEventListener("message", handleMessage);
