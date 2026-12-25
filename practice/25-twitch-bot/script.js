let chat = document.querySelector("#chat");
let nickInput = document.querySelector("#nickInput");
let msgInput = document.querySelector("#msgInput");
let sendBtn = document.querySelector("#sendBtn");

function sendMessage() {
  let nick = nickInput.value.trim();
  let message = msgInput.value.trim();

  if (!nick || !message) {
    return;
  }

  let emptyState = chat.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }

  let messageElement = document.createElement("p");
  messageElement.className = "chat-message";

  let nickElement = document.createElement("span");
  nickElement.className = "message-nick";
  nickElement.textContent = nick;

  let textElement = document.createElement("span");
  textElement.textContent = message;

  messageElement.appendChild(nickElement);
  messageElement.appendChild(textElement);
  chat.append(messageElement);
  chat.scrollTop = chat.scrollHeight;
  msgInput.value = "";
  msgInput.focus();
}

sendBtn.onclick = sendMessage;
msgInput.onkeydown = (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
};