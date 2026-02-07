import { LOBSTER_EMOJI, theme } from "@/lib/constants";
import { StatusDot } from "./StatusDot";
import { ChannelPill } from "./ChannelPill";
import { ChannelTabs } from "./ChannelTabs";

export function ChatHeader({ status, activeChannel, onSwitchChannel, onDisconnect }) {
  return (
    <header
      style={{
        padding: "12px 24px",
        borderBottom: `1px solid ${theme.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: `${theme.surface}dd`,
        backdropFilter: "blur(16px)",
        zIndex: 10,
        position: "relative",
        flexWrap: "wrap",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 24 }}>{LOBSTER_EMOJI}</span>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <h1 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: theme.text, letterSpacing: "-0.3px" }}>
              SteezBots
            </h1>
            <span style={{ color: theme.gemini, fontWeight: 400, fontSize: 11, fontFamily: theme.codeFont }}>
              gemini-3
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
            <StatusDot status={status} />
            <span style={{ fontSize: 11, color: theme.textMuted, fontFamily: theme.codeFont }}>{status}</span>
            {status === "connected" && <ChannelPill channel={activeChannel} small />}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {status === "connected" && <ChannelTabs active={activeChannel} onChange={onSwitchChannel} />}
        {status === "connected" && (
          <button
            onClick={onDisconnect}
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              border: `1px solid ${theme.border}`,
              background: "transparent",
              color: theme.textMuted,
              fontSize: 12,
              fontFamily: theme.codeFont,
              cursor: "pointer",
              transition: "all 0.2s",
              marginLeft: 4,
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = theme.accent;
              e.target.style.color = theme.accent;
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = theme.border;
              e.target.style.color = theme.textMuted;
            }}
          >
            ✕
          </button>
        )}
      </div>
    </header>
  );
}
