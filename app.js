const chatBox = document.getElementById("chat-box");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  if (sender === "bot") {
  msg.innerHTML = marked.parse(text);
} else {
  msg.textContent = text;
}

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const inputField = document.getElementById("user-input");
  const text = inputField.value.trim();

  if (!text) return;

  addMessage(text, "user");
  inputField.value = "";

  try {
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text }),
    });

    const data = await response.json();
    addMessage(data.reply, "bot");
  } catch (error) {
    addMessage("⚠️ Unable to reach AI server.", "bot");
    console.error(error);
  }
}
