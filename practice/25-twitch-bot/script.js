let chat = document.querySelector("#chat");
let nickInput = document.querySelector("#nickInput");
let msgInput = document.querySelector("#msgInput");
let sendBtn = document.querySelector("#sendBtn");

function sendMessage() {
  let nick = nickInput.value.trim();
  let message = msgInput.value.trim();

  if (message === "") {
    return;
  }

  if (nick === "") {
    nick = "Глядач";
  }

  let emptyState = chat.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }

  let messageElement = document.createElement("p");
  messageElement.className = "chat-message";
  messageElement.textContent = nick + ": " + message;
  chat.appendChild(messageElement);
  chat.scrollTop = chat.scrollHeight;
  msgInput.value = "";
  msgInput.focus();
}

sendBtn.onclick = sendMessage;