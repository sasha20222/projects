let timers = document.querySelector("#timer");
let startButton = document.querySelector("#start");
let resultDisplay = document.querySelector("#result");
let time = 10;
let timerId;
let questionDisplay = document.querySelector("#question");
let chatDisplay = document.querySelector("#chat");
let testChatButton = document.querySelector("#test-chat");
let channelInput = document.querySelector("#channel");
let connectButton = document.querySelector("#connect");
let socket;
let channel = "";
let currentchannel = "";
let votesDisplay = document.querySelector("#votes");

let answerAButton = document.querySelector("#a");
let answerBButton = document.querySelector("#b");
let answerCButton = document.querySelector("#c");
let scoreDisplay = document.querySelector("#score");
let playerScore = 0;
let chatScore = 0;

let questions = [
  {
    question: "Чого я хочу?",
    keyA: "a",
    keyB: "b",
    keyC: "c",
    optA: "Модерку",
    optB: "Мута",
    optC: "Кодити",
    right: 1,
  },
  {
    question: "Що я люблю?",
    keyA: "1",
    keyB: "2",
    keyC: "3",
    optA: "Кодити",
    optB: "Спати",
    optC: "Їсти",
    right: 1,
  },
  {
    question: "Яка моя улюблена гра?",
    keyA: "a",
    keyB: "b",
    keyC: "c",
    optA: "7б",
    optB: "бімба",
    optC: "інскриптшн",
    right: 1,
  },
];
let current = 0;
let votesA = 0;
let votesB = 0;
let votesC = 0;
function showQuestion() {
  let q = questions[current];
  questionDisplay.textContent = q.question;
  answerAButton.textContent = q.optA;
  answerBButton.textContent = q.optB;
  answerCButton.textContent = q.optC;
  votesA = 0;
  votesB = 0;
  votesC = 0;
  votesDisplay.textContent = "Чат: 0 — 0";
}
function onopen() {
  socket.send("NICK justinfan12345");
  socket.send("JOIN #" + currentchannel);
  addmessage(`Підключено до каналу: ${currentchannel}`);
}
function onmessage(event) {
  let raw = event.data;
  if (raw.startsWith("PING")) {
    socket.send("PONG :tmi.twitch.tv");
    return;
  }
  if (raw.includes("PRIVMSG")) {
    let parts = raw.split("PRIVMSG #" + currentchannel + " :");
    let text = parts[1].trim();
    let vote = text.toLowerCase();
    let name = parts[0].split("!")[0].slice(1);
    addmessage(`${name}: ${text}`);
    if (vote === questions[current].keyA) {
      votesA++;
    } else if (vote === questions[current].keyB) {
      votesB++;
    } else if (vote === questions[current].keyC) {
      votesC++;
    }
    votesDisplay.textContent = `Чат: ${votesA} — ${votesB}`;
  }
}
function tickA() {
  clearInterval(timerId);
  resultDisplay.textContent = "Правильна відповідь!";
  addmessage("Гравець відповів правильно.");
}
function tickB() {
  clearInterval(timerId);
  resultDisplay.textContent = "Неправильна відповідь!";
  addmessage("Гравець відповів неправильно.");
}
function tickC() {
  clearInterval(timerId);
  resultDisplay.textContent = "Неправильна відповідь!";
  addmessage("Гравець відповів неправильно.");
}

function tick() {
  time -= 1;
  timers.textContent = `Час: ${time}`;
  if (time <= 0) {
    clearInterval(timerId);
    resultDisplay.textContent = "Час вийшов!";
    finishRound();
  }
}
function startGame() {
  playerScore = 0;
  chatScore = 0;
  scoreDisplay.textContent = `Ти: ${playerScore} · Чат: ${chatScore}`;
  current = 0;
  showQuestion();
  time = 10;
  chatDisplay.textContent = "";
  addmessage("Гра почалася! Відповідайте на запитання.");
  clearInterval(timerId);
  timers.textContent = `Час: ${time}`;
  resultDisplay.textContent = "";
  timerId = setInterval(tick, 1000);
}
startButton.addEventListener("click", startGame);
answerAButton.addEventListener("click", rightAnswer);
answerBButton.addEventListener("click", wrongAnswer);
answerCButton.addEventListener("click", wrongAnswer);
function addmessage(text) {
  let msg = document.createElement("p");
  msg.textContent = text;
  chatDisplay.append(msg);
}
function testChat() {
  addmessage("Привіт! Це тестове повідомлення.");
  addmessage("Як справи?");
  addmessage("Це ще одне повідомлення для перевірки чату.");
}
testChatButton.addEventListener("click", testChat);
function connectToTwitch() {
  channel = channelInput.value.trim().toLowerCase();
  if (channel === "") {
    addmessage("Будь ласка, введіть назву каналу.");
    return;
  }
  if (socket) {
    socket.close();
  }
  currentchannel = channel;
  socket = new WebSocket("wss://irc-ws.chat.twitch.tv:443");
  socket.addEventListener("open", onopen);
  socket.addEventListener("message", onmessage);
  if (channel === "") {
    addmessage("Будь ласка, введіть назву каналу.");
    return;
  }
  addmessage(`Підключення до каналу: ${channel}`);
}
connectButton.addEventListener("click", connectToTwitch);
function finishRound(choice) {
  clearInterval(timerId);
  if (choice === questions[current].right) {
    playerScore += 1;

    resultDisplay.textContent = "Правильна відповідь!";
  } else if (voteA > votesB && votesA > votesC) {
    chatScore += 1;
    scoreDisplay.textContent = `Ти: ${playerScore} · Чат: ${chatScore}`;
    addmessage("Чат відповів правильно!");
  } else {
    current += 1;
  }
  scoreDisplay.textContent = `Ти: ${playerScore} · Чат: ${chatScore}`;
  if (current >= questions.length) {
    questionDisplay.textContent += " Гра завершена!";
    addmessage("Гра завершена!");
    return;
  } else {
    showQuestion();
    time = 10;
    timers.textContent = `Час: ${time}`;
    resultDisplay.textContent = "";
    timerId = setInterval(tick, 1000);
  }
}
function tickA() {
  finishRound(1);
}
function tickB() {
  finishRound(2);
}
function tickC() {
  finishRound(3);
}
answerAButton.addEventListener("click", rightAnswer);
answerBButton.addEventListener("click", wrongAnswer);
answerCButton.addEventListener("click", wrongAnswer);
