let fs = require("fs");
let path = require("path");
let spawn = require("child_process").spawn;
let token = process.env.TWITCH_TOKEN;

if (!token) {
  throw new Error("Set TWITCH_TOKEN in .env.");
}

let cards = JSON.parse(fs.readFileSync("data.json", "utf8"));
let scoresPath = "scores.json";
let scores = [];
if (fs.existsSync(scoresPath)) {
  scores = JSON.parse(fs.readFileSync(scoresPath, "utf8"));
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
let speechEnabled = true;
let botsPath = path.join(__dirname, "bots.json");
let botsNotToSpeak = [
  "nightbot",
  "streamelements",
  "moobot",
  "botolich",
  "oleksandr986",
];
if (fs.existsSync(botsPath)) {
  let savedBots = JSON.parse(fs.readFileSync(botsPath, "utf8"));
  if (!Array.isArray(savedBots)) {
    throw new Error("bots.json must contain an array of bot names.");
  }
  for (let index = 0; index < savedBots.length; index++) {
    if (
      typeof savedBots[index] !== "string" ||
      savedBots[index].trim() === ""
    ) {
      throw new Error("bots.json must contain only non-empty bot names.");
    }
    let savedBot = savedBots[index].trim().toLowerCase();
    if (!botsNotToSpeak.includes(savedBot)) {
      botsNotToSpeak.push(savedBot);
    }
  }
}
let spamPhrases = [
  "buy followers",
  "buy viewers",
  "cheap followers",
  "cheap viewers",
];
let commands = {
  "!привіт": "Привіт, чат! 👋",
  "!ігри": "Граємо в різне! Напиши, у що хочеш зіграти.",
  "!тг": "Телеграм: https://t.me/c/3751509264/1",
  "!кубик": "Кидаю кубик...",
};
let game = null;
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

function addIgnoredBot(username) {
  let normalizedUsername = username.trim().replace(/^@/, "").toLowerCase();
  if (
    normalizedUsername === "" ||
    botsNotToSpeak.includes(normalizedUsername)
  ) {
    return false;
  }
  botsNotToSpeak.push(normalizedUsername);
  fs.writeFileSync(botsPath, JSON.stringify(botsNotToSpeak, null, 2));
  return true;
}

function speakMessage(text) {
  if (!speechEnabled) {
    return;
  }

  let speechProcess = spawn(
    "powershell.exe",
    [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "$ErrorActionPreference = 'Stop'; Add-Type -AssemblyName System.Speech; $synthesizer = New-Object System.Speech.Synthesis.SpeechSynthesizer; $voice = $synthesizer.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Culture.Name -like 'uk*' } | Select-Object -First 1; if ($null -eq $voice) { throw 'No Ukrainian speech voice is installed.' }; $synthesizer.SelectVoice($voice.VoiceInfo.Name); $synthesizer.Rate = -1; $escapedText = [System.Security.SecurityElement]::Escape($env:CHAT_MESSAGE); $ssml = '<speak version=\"1.0\" xmlns=\"http://www.w3.org/2001/10/synthesis\" xml:lang=\"uk-UA\"><lang xml:lang=\"uk-UA\">' + $escapedText + '</lang></speak>'; $synthesizer.SpeakSsml($ssml); $synthesizer.Dispose()",
    ],
    {
      env: Object.assign({}, process.env, { CHAT_MESSAGE: text }),
      windowsHide: true,
    },
  );
  speechProcess.stderr.on("data", function (error) {
    console.error("Помилка озвучення:", error.toString().trim());
  });
  speechProcess.on("error", function (error) {
    console.error("Не вдалося запустити озвучення:", error);
  });
  speechProcess.on("close", function (code) {
    if (code !== 0 && code !== null) {
      console.error("PowerShell озвучення завершилося з кодом " + code);
    }
  });
}

function showGameRound() {
  let currentCard = cards[game.currentIndex];
  let nextCard = cards[game.nextIndex];
  return (
    currentCard.name +
    " (" +
    currentCard.value +
    ") → " +
    nextCard.name +
    " (?). Більше чи менше? Напиши !більше або !менше."
  );
}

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
        let normalizedText = text.toLowerCase();
        let matchedSpamPhrase = "";
        for (let index = 0; index < spamPhrases.length; index++) {
          if (normalizedText.indexOf(spamPhrases[index]) !== -1) {
            matchedSpamPhrase = spamPhrases[index];
            break;
          }
        }
        if (matchedSpamPhrase !== "") {
          addIgnoredBot(viewer);
          let blockNotice =
            "Повідомлення від @" + username + " заблоковано як спам.";
          console.log(blockNotice + " Фраза: " + matchedSpamPhrase);
          socket.send("PRIVMSG #oleksandr986 :" + blockNotice + "\r\n");
          continue;
        }
        let command = text.trim().split(" ")[0].toLowerCase();
        if (command === "!озвучка") {
          speechEnabled = !speechEnabled;
          let response = "";
          if (speechEnabled) {
            response = "Озвучення увімкнено.";
          } else {
            response = "Озвучення вимкнено.";
          }
          console.log(
            username + " перемкнув озвучення: " + response,
          );
          socket.send("PRIVMSG #oleksandr986 :" + response + "\r\n");
          continue;
        }
        let viewerIndex = lastMessageUsers.indexOf(viewer);
        let messageToSpeak = text.trim();
        let isChatMessage =
          messageToSpeak !== "" && messageToSpeak[0] !== "!";
        if (isChatMessage) {
          if (speechEnabled && !botsNotToSpeak.includes(viewer)) {
            speakMessage(messageToSpeak);
          }
          if (viewerIndex === -1) {
            lastMessageUsers.push(viewer);
            lastMessages.push(text);
            viewerIndex = lastMessageUsers.length - 1;
          } else {
            lastMessages[viewerIndex] = text;
          }
        }
        let input = text.trim().slice(command.length).trim();
        if (command === "!блін" && input === "" && viewerIndex >= 0) {
          input = lastMessages[viewerIndex];
        }
        let isKnownCommand =
          commands[command] !== undefined ||
          (command === "!блін" && input !== "") ||
          command === "!смерті" ||
          command === "!старт" ||
          command === "!гра" ||
          command === "!більше" ||
          command === "!менше" ||
          command === "!топ" ||
          command === "!банбот" ||
          command === "!ігнор";
        let shouldRunCommand = true;
        if (
          isKnownCommand &&
          command !== "!більше" &&
          command !== "!менше" &&
          command !== "!банбот" &&
          command !== "!ігнор"
        ) {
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
          if (command === "!банбот" || command === "!ігнор") {
            let targetBot = input.trim().split(/\s+/)[0].replace(/^@/, "");
            targetBot = targetBot.toLowerCase();
            if (targetBot === "") {
              response = "Вкажи нік: !" + command.slice(1) + " нік.";
            } else if (addIgnoredBot(targetBot)) {
              response = "@" + targetBot + " додано до списку ігнорованих.";
            } else {
              response = "@" + targetBot + " уже є у списку ігнорованих.";
            }
          } else if (command === "!блін") {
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
          } else if (command === "!старт" || command === "!гра") {
            let currentIndex = Math.floor(Math.random() * cards.length);
            let nextIndex = Math.floor(Math.random() * cards.length);
            while (nextIndex === currentIndex) {
              nextIndex = Math.floor(Math.random() * cards.length);
            }
            game = {
              currentIndex: currentIndex,
              nextIndex: nextIndex,
              score: 0,
              player: viewer,
            };
            response = "Нова гра! " + showGameRound();
          } else if (command === "!більше" || command === "!менше") {
            if (game === null) {
              response = "Спочатку почни гру командою !старт.";
            } else {
              let currentCard = cards[game.currentIndex];
              let nextCard = cards[game.nextIndex];
              let guessedHigher = command === "!більше";
              let isCorrect = false;
              if (
                (guessedHigher && nextCard.value >= currentCard.value) ||
                (!guessedHigher && nextCard.value <= currentCard.value)
              ) {
                isCorrect = true;
              }
              if (isCorrect) {
                game.score++;
                let playerIndex = -1;
                for (let index = 0; index < scores.length; index++) {
                  if (scores[index][0] === game.player) {
                    playerIndex = index;
                    break;
                  }
                }
                if (
                  playerIndex === -1 ||
                  game.score > scores[playerIndex][1]
                ) {
                  if (playerIndex === -1) {
                    scores.push([game.player, game.score]);
                  } else {
                    scores[playerIndex][1] = game.score;
                  }
                  fs.writeFileSync(
                    scoresPath,
                    JSON.stringify(scores, null, 2),
                  );
                }
                game.currentIndex = game.nextIndex;
                game.nextIndex = Math.floor(Math.random() * cards.length);
                while (game.nextIndex === game.currentIndex) {
                  game.nextIndex = Math.floor(Math.random() * cards.length);
                }
                response =
                  "Правильно! " +
                  nextCard.name +
                  " — " +
                  nextCard.value +
                  ". Серія: " +
                  game.score +
                  ". " +
                  showGameRound();
              } else {
                response =
                  "Неправильно! " +
                  nextCard.name +
                  " — " +
                  nextCard.value +
                  ". Гру завершено, твоя серія: " +
                  game.score +
                  ". Напиши !старт, щоб зіграти знову.";
                game = null;
              }
            }
          } else if (command === "!топ") {
            let topPlayers = scores.slice();
            if (topPlayers.length === 0) {
              response = "Поки що рекордів немає.";
            } else {
              response = "Топ: ";
              for (
                let rank = 0;
                rank < 5 && topPlayers.length > 0;
                rank++
              ) {
                let bestIndex = 0;
                for (let index = 1; index < topPlayers.length; index++) {
                  if (topPlayers[index][1] > topPlayers[bestIndex][1]) {
                    bestIndex = index;
                  }
                }
                if (rank > 0) {
                  response += ", ";
                }
                let bestPlayer = topPlayers.splice(bestIndex, 1)[0];
                response +=
                  (rank + 1) +
                  ". " +
                  bestPlayer[0] +
                  " — " +
                  bestPlayer[1];
              }
            }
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
