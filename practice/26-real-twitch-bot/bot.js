let token = process.env.TWITCH_TOKEN;

if (!token) {
  throw new Error("Set TWITCH_TOKEN in .env.");
}

let socket = new WebSocket("wss://irc-ws.chat.twitch.tv:443");

function connect() {
  socket.send("PASS " + token);
  socket.send("NICK oleksandr986");
  socket.send("JOIN #oleksandr986");
}

function respondToPing(event) {
  let message = String(event.data);
  if (message.startsWith("PING ")) {
    socket.send("PONG " + message.slice(5));
  }
}

socket.addEventListener("open", connect);
socket.addEventListener("message", respondToPing);
