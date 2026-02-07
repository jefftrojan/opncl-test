export function createMessageId() {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Normalize message content (gateway may send {type, text} or array of blocks) */
export function normalizeContent(content) {
  if (content == null) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map((c) => (c?.text ?? c?.content ?? String(c))).join("");
  }
  return content.text ?? content.content ?? JSON.stringify(content);
}
