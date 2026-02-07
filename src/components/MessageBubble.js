import { CHANNELS, LOBSTER_EMOJI, theme } from "@/lib/constants";
import { normalizeContent } from "@/lib/utils";
import { ChannelPill } from "./ChannelPill";

export function MessageBubble({ message, isLast }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";
  const isTask = message.role === "task";
  const content = normalizeContent(message.content);

  if (isSystem) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "8px 16px",
          fontSize: 12,
          color: theme.textMuted,
          fontFamily: theme.codeFont,
          letterSpacing: "0.5px",
          opacity: 0.7,
        }}
      >
        <span style={{ color: theme.textDim }}>──</span> {content}{" "}
        <span style={{ color: theme.textDim }}>──</span>
      </div>
    );
  }

  if (isTask) {
    const ch = CHANNELS[message.channel];
    return (
      <div
        style={{
          margin: "8px 24px",
          padding: "12px 16px",
          background: ch ? ch.colorSoft : `linear-gradient(135deg, ${theme.accentSoft}, rgba(139, 92, 246, 0.08))`,
          border: `1px solid ${theme.border}`,
          borderLeft: `3px solid ${ch ? ch.color : theme.accent}`,
          borderRadius: 8,
          fontSize: 13,
          color: theme.textMuted,
          fontFamily: theme.codeFont,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: ch ? ch.color : theme.accent }}>▶ TASK</span>
          {message.channel && <ChannelPill channel={message.channel} small />}
        </div>
        <div style={{ marginTop: 6, color: theme.text, fontSize: 13 }}>{content}</div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        padding: "4px 24px",
        animation: isLast ? "slideIn 0.3s ease-out" : "none",
      }}
    >
      {!isUser && (
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: `linear-gradient(135deg, ${theme.accent}, #ff6b4a)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            marginRight: 10,
            flexShrink: 0,
            marginTop: 4,
            boxShadow: `0 2px 12px ${theme.accentGlow}`,
          }}
        >
          {LOBSTER_EMOJI}
        </div>
      )}
      <div
        style={{
          maxWidth: "72%",
          padding: "12px 16px",
          borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
          background: isUser ? `linear-gradient(135deg, ${theme.accent}, #d63920)` : theme.surface,
          border: isUser ? "none" : `1px solid ${theme.border}`,
          color: isUser ? "#fff" : theme.text,
          fontSize: 14,
          lineHeight: 1.6,
          fontFamily: theme.bodyFont,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          boxShadow: isUser ? `0 4px 20px ${theme.accentGlow}` : "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        {content}
        {(message.channel || message.timestamp) && (
          <div
            style={{
              marginTop: 8,
              paddingTop: 6,
              borderTop: `1px solid ${isUser ? "rgba(255,255,255,0.15)" : theme.border}`,
              fontSize: 11,
              color: isUser ? "rgba(255,255,255,0.6)" : theme.textMuted,
              fontFamily: theme.codeFont,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {message.channel && (
              <>
                <span style={{ color: CHANNELS[message.channel]?.color || theme.textMuted }}>
                  {CHANNELS[message.channel]?.icon || "✦"}
                </span>
                via {CHANNELS[message.channel]?.name || message.channel}
              </>
            )}
            {message.timestamp && <span style={{ marginLeft: "auto" }}>{message.timestamp}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
