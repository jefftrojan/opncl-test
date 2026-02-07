import { theme } from "@/lib/constants";

export function ChatInput({
  input,
  setInput,
  onSend,
  onTemplatesToggle,
  showTemplates,
  activeChannel,
  inputRef,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend(input);
    }
  };

  return (
    <div
      style={{
        padding: "12px 24px 18px",
        borderTop: `1px solid ${theme.border}`,
        background: `${theme.surface}dd`,
        backdropFilter: "blur(16px)",
        zIndex: 10,
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 10,
          background: theme.bg,
          borderRadius: 14,
          border: `1px solid ${theme.border}`,
          padding: "4px 4px 4px 12px",
          transition: "border-color 0.2s",
        }}
      >
        <button
          onClick={onTemplatesToggle}
          title="Task templates"
          style={{
            background: "none",
            border: "none",
            color: showTemplates ? activeChannel.color : theme.textMuted,
            cursor: "pointer",
            fontSize: 20,
            padding: "8px 4px",
            transition: "color 0.2s",
            flexShrink: 0,
          }}
        >
          ⚡
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 0",
            fontSize: 16,
            flexShrink: 0,
            opacity: 0.6,
          }}
          title={`Sending via ${activeChannel.name}`}
        >
          {activeChannel.icon}
        </div>

        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onKeyDown={handleKeyDown}
          placeholder={`Tell OpenClaw what to do on ${activeChannel.name}...`}
          rows={1}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            color: theme.text,
            fontFamily: theme.bodyFont,
            fontSize: 14,
            lineHeight: 1.5,
            resize: "none",
            outline: "none",
            padding: "10px 0",
            maxHeight: 120,
          }}
        />
        <button
          onClick={() => onSend(input)}
          disabled={!input.trim()}
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            border: "none",
            background: input.trim()
              ? `linear-gradient(135deg, ${activeChannel.color}, ${activeChannel.color}cc)`
              : theme.surfaceHover,
            color: input.trim() ? "#fff" : theme.textDim,
            cursor: input.trim() ? "pointer" : "default",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            flexShrink: 0,
            transition: "all 0.2s",
            boxShadow: input.trim() ? `0 2px 12px ${activeChannel.color}44` : "none",
          }}
        >
          ↑
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
        
      </div>
    </div>
  );
}
