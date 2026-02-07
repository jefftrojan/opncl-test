import { CHANNELS, theme } from "@/lib/constants";

export function ChannelCard({ channel, isSelected, onClick }) {
  const ch = CHANNELS[channel];
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 18px",
        borderRadius: 12,
        border: `1.5px solid ${isSelected ? ch.color : theme.border}`,
        background: isSelected ? ch.colorSoft : theme.surface,
        cursor: "pointer",
        transition: "all 0.2s",
        textAlign: "left",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.borderColor = `${ch.color}55`;
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.borderColor = theme.border;
      }}
    >
      {isSelected && (
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 10,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: ch.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            color: "#fff",
            fontWeight: 700,
          }}
        >
          ✓
        </div>
      )}
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          background: isSelected ? `${ch.color}22` : theme.surfaceHover,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          flexShrink: 0,
          transition: "all 0.2s",
          boxShadow: isSelected ? `0 0 16px ${ch.color}33` : "none",
        }}
      >
        {ch.icon}
      </div>
      <div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: isSelected ? ch.color : theme.text,
            fontFamily: theme.bodyFont,
          }}
        >
          {ch.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: theme.textMuted,
            fontFamily: theme.codeFont,
            marginTop: 2,
          }}
        >
          {ch.description}
        </div>
      </div>
    </button>
  );
}
