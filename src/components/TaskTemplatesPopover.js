import { theme } from "@/lib/constants";

export function TaskTemplatesPopover({ templates, activeChannel, onSelect, onClose, inputRef }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 24,
        right: 24,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
        padding: 8,
        zIndex: 20,
        boxShadow: "0 -8px 40px rgba(0,0,0,0.5)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 4,
        maxHeight: 320,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          gridColumn: "1 / -1",
          padding: "8px 12px 6px",
          fontSize: 11,
          fontFamily: theme.codeFont,
          color: theme.textDim,
          textTransform: "uppercase",
          letterSpacing: "1px",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ color: activeChannel.color }}>{activeChannel.icon}</span>
        {activeChannel.name} Task Templates
      </div>
      {templates.map((t, i) => (
        <button
          key={i}
          onClick={() => {
            onSelect(t.prompt);
            onClose();
            inputRef.current?.focus();
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: "transparent",
            color: theme.text,
            fontSize: 13,
            fontFamily: theme.bodyFont,
            cursor: "pointer",
            textAlign: "left",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = theme.surfaceHover)}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span style={{ fontSize: 18, flexShrink: 0 }}>{t.icon}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
