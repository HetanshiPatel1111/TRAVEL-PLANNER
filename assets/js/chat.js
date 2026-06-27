// VoyageAI - AI Chat Assistant Module

function sendUserChatMessage(event) {
  event.preventDefault();
  const input = document.getElementById('chat-user-input');
  const msg = input ? input.value.trim() : '';
  if (!msg) return;

  appendChatBubble(msg, 'user');
  input.value = '';

  // Show typing indicator
  const typingId = appendTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator(typingId);
    const response = getAIChatResponse(msg);
    appendChatBubble(response, 'ai', true);
  }, 1000 + Math.random() * 800);
}

function sendQuickChat(msg) {
  const input = document.getElementById('chat-user-input');
  if (input) input.value = msg;
  sendUserChatMessage({ preventDefault: () => {} });
}

function appendChatBubble(text, role, isMarkdown = false) {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;

  if (isMarkdown) {
    // Simple markdown rendering
    bubble.innerHTML = parseSimpleMarkdown(text);
  } else {
    bubble.textContent = text;
  }

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return null;

  const id = 'typing-' + Date.now();
  const indicator = document.createElement('div');
  indicator.id = id;
  indicator.className = 'chat-bubble ai';
  indicator.innerHTML = `
    <span style="display:inline-flex; gap:4px; align-items:center;">
      <span style="animation: pulse-dot 1s infinite; width:6px; height:6px; background: var(--text-muted); border-radius:50%; display:inline-block;"></span>
      <span style="animation: pulse-dot 1s 0.2s infinite; width:6px; height:6px; background: var(--text-muted); border-radius:50%; display:inline-block;"></span>
      <span style="animation: pulse-dot 1s 0.4s infinite; width:6px; height:6px; background: var(--text-muted); border-radius:50%; display:inline-block;"></span>
    </span>
  `;
  container.appendChild(indicator);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeTypingIndicator(id) {
  if (!id) return;
  const el = document.getElementById(id);
  if (el) el.remove();
}

function parseSimpleMarkdown(text) {
  return text
    // Bold **text**
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic *text*
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Line breaks
    .replace(/\n/g, '<br>')
    // Bullet list items "- item"
    .replace(/^- (.+)/gm, '<li style="margin-left:14px; margin-bottom:4px">$1</li>')
    // Numbered items "1. item"
    .replace(/^\d+\. (.+)/gm, '<li style="margin-left:14px; margin-bottom:4px">$1</li>');
}

window.sendUserChatMessage = sendUserChatMessage;
window.sendQuickChat = sendQuickChat;
