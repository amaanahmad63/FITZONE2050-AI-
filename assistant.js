document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("chat-form");
  if (!form) return;

  var input = document.getElementById("chat-input");
  var sendButton = document.getElementById("chat-send");
  var messages = document.getElementById("chat-messages");
  var errorNotice = document.getElementById("chat-error");
  var sendLabel = sendButton.querySelector("span");
  var pending = false;
  var endpoint = "/api/chat";

  function scrollToLatest() {
    messages.scrollTop = messages.scrollHeight;
  }

  function addMessage(role, text) {
    var article = document.createElement("article");
    var avatar = document.createElement("span");
    var bubble = document.createElement("div");
    var speaker = document.createElement("span");
    var paragraph = document.createElement("p");
    var isUser = role === "user";

    article.className = "chat-message " + (isUser ? "chat-message-user" : "chat-message-assistant");
    avatar.className = "chat-bubble-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = isUser ? "YOU" : "F";
    bubble.className = "chat-bubble";
    speaker.className = "chat-speaker";
    speaker.textContent = isUser ? "YOU" : "FITZONE AI";
    paragraph.textContent = text;
    bubble.append(speaker, paragraph);
    article.append(avatar, bubble);
    messages.appendChild(article);
    scrollToLatest();
    return article;
  }

  function addLoadingMessage() {
    var article = document.createElement("article");
    var avatar = document.createElement("span");
    var bubble = document.createElement("div");
    var label = document.createElement("span");
    var dots = document.createElement("span");

    article.className = "chat-message chat-message-assistant chat-loading";
    article.setAttribute("role", "status");
    article.setAttribute("aria-label", "FITZONE AI is responding");
    avatar.className = "chat-bubble-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "F";
    bubble.className = "chat-bubble";
    label.className = "chat-speaker";
    label.textContent = "FITZONE AI is responding";
    dots.className = "typing-dots";
    dots.setAttribute("aria-hidden", "true");
    for (var index = 0; index < 3; index += 1) {
      dots.appendChild(document.createElement("span"));
    }
    bubble.append(label, dots);
    article.append(avatar, bubble);
    messages.appendChild(article);
    messages.setAttribute("aria-busy", "true");
    scrollToLatest();
    return article;
  }

  function responseText(payload) {
    if (typeof payload === "string") return payload.trim();
    if (!payload || typeof payload !== "object") return "";
    var candidates = [
      payload.reply,
      payload.response,
      payload.answer,
      payload.data && payload.data.reply,
      payload.data && payload.data.response,
      payload.data && payload.data.answer
    ];
    for (var index = 0; index < candidates.length; index += 1) {
      if (typeof candidates[index] === "string" && candidates[index].trim()) {
        return candidates[index].trim();
      }
    }
    return "";
  }

  async function askChatService(message) {
    var response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json, text/plain"
        },
        body: JSON.stringify({ message: message })
      });
    } catch (error) {
      var detail = error instanceof Error ? error.message : "Network request failed.";
      throw new Error("Could not reach POST " + endpoint + ". Check that the chat backend is running. " + detail);
    }

    var contentType = response.headers.get("content-type") || "";
    var payload;
    if (contentType.toLowerCase().includes("application/json")) {
      try {
        payload = await response.json();
      } catch (error) {
        throw new Error("The chat service returned invalid JSON.");
      }
    } else {
      payload = await response.text();
    }

    if (!response.ok) {
      var serverMessage = payload && typeof payload === "object"
        ? (typeof payload.error === "string" ? payload.error : "")
        : "";
      throw new Error("The chat service returned HTTP " + response.status + (serverMessage ? ": " + serverMessage : "."));
    }

    var reply = responseText(payload);
    if (!reply) {
      throw new Error("The chat service returned no reply text. Expected a reply, response or answer field.");
    }
    return reply;
  }

  function setPending(value) {
    pending = value;
    sendButton.disabled = value;
    form.setAttribute("aria-busy", String(value));
    sendLabel.textContent = value ? "Sending…" : "Send";
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (pending) return;

    var message = input.value.trim();
    if (!message) {
      input.focus();
      return;
    }

    errorNotice.hidden = true;
    errorNotice.textContent = "";
    addMessage("user", message);
    input.value = "";
    input.style.height = "";
    setPending(true);
    var loadingMessage = addLoadingMessage();

    try {
      var reply = await askChatService(message);
      loadingMessage.remove();
      addMessage("assistant", reply);
    } catch (error) {
      loadingMessage.remove();
      errorNotice.textContent = error instanceof Error
        ? error.message
        : "The chat service could not return a response. Please try again.";
      errorNotice.hidden = false;
    } finally {
      messages.setAttribute("aria-busy", "false");
      setPending(false);
    }
  });

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  input.addEventListener("input", function () {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 220) + "px";
  });
});
