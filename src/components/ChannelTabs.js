import { CHANNELS, theme } from "@/lib/constants";

export function ChannelTabs({ active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, padding: "0 4px" }}>
      {Object.values(CHANNELS).map((ch) => {
        const isActive = active === ch.id;
        return (
          <button
            key={ch.id}
            onClick={() => onChange(ch.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 8,
              border: `1.5px solid ${isActive ? ch.color : theme.border}`,
              background: isActive ? ch.colorSoft : "transparent",
              color: isActive ? ch.color : theme.textMuted,
              fontSize: 12,
              fontFamily: theme.codeFont,
              fontWeight: isActive ? 600 : 400,
              cursor: "pointer",
              transition: "all 0.2s",
              letterSpacing: "0.2px",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = `${ch.color}66`;
                e.currentTarget.style.color = ch.color;
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.color = theme.textMuted;
              }
            }}
          >
            <span style={{ fontSize: 14 }}>{ch.icon}</span>
            {ch.name}
          </button>
        );
      })}
    </div>
  );
}
