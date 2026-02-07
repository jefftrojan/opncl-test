import { CHANNELS, LOBSTER_EMOJI, theme } from "@/lib/constants";
import { ChannelCard } from "./ChannelCard";

const inputStyle = {
  padding: "12px 16px",
  borderRadius: 10,
  border: `1px solid ${theme.border}`,
  background: theme.surface,
  color: theme.text,
  fontFamily: theme.codeFont,
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle = {
  fontSize: 11,
  fontFamily: theme.codeFont,
  color: theme.textMuted,
  textTransform: "uppercase",
  letterSpacing: "1px",
};

export function ConnectionPanel({ config, setConfig, onConnect, status }) {
  const activeChannel = CHANNELS[config.activeChannel];

  return (
    <div
      style={{
        padding: 32,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100%",
        gap: 20,
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <div style={{ fontSize: 56, marginBottom: 12, filter: "drop-shadow(0 0 30px rgba(244, 68, 46, 0.4))" }}>
          {LOBSTER_EMOJI}
        </div>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: theme.text,
            fontFamily: theme.bodyFont,
            margin: 0,
            letterSpacing: "-0.5px",
          }}
        >
          OpenClaw
          <span style={{ color: theme.accent }}> × </span>
          <span style={{ color: theme.gemini }}>Gemini 3</span>
        </h1>
        <p style={{ color: theme.textMuted, fontSize: 13, fontFamily: theme.bodyFont, marginTop: 6 }}>
          Connect to your gateway and pick a messaging channel
        </p>
      </div>

      <div style={{ width: "100%", maxWidth: 460, display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <span style={{ ...labelStyle, display: "block", marginBottom: 10 }}>Choose Channel</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.keys(CHANNELS).map((key) => (
              <ChannelCard
                key={key}
                channel={key}
                isSelected={config.activeChannel === key}
                onClick={() => setConfig({ ...config, activeChannel: key })}
              />
            ))}
          </div>
        </div>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Gateway URL</span>
          <input
            type="text"
            value={config.url}
            onChange={(e) => setConfig({ ...config, url: e.target.value })}
            placeholder="ws://127.0.0.1:18789"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = theme.borderActive)}
            onBlur={(e) => (e.target.style.borderColor = theme.border)}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Auth Token</span>
          <input
            type="password"
            value={config.token}
            onChange={(e) => setConfig({ ...config, token: e.target.value })}
            placeholder="Your gateway token"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = theme.borderActive)}
            onBlur={(e) => (e.target.style.borderColor = theme.border)}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: activeChannel.color }}>{activeChannel.icon}</span>
            {activeChannel.name} Channel ID
            <span style={{ opacity: 0.5 }}>(optional)</span>
          </span>
          <input
            type="text"
            value={config.channelId}
            onChange={(e) => setConfig({ ...config, channelId: e.target.value })}
            placeholder={activeChannel.placeholder}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = activeChannel.color)}
            onBlur={(e) => (e.target.style.borderColor = theme.border)}
          />
        </label>

        <button
          onClick={onConnect}
          disabled={status === "connecting"}
          style={{
            marginTop: 4,
            padding: "14px 24px",
            borderRadius: 10,
            border: "none",
            background:
              status === "connecting"
                ? theme.surfaceHover
                : `linear-gradient(135deg, ${activeChannel.color}, ${activeChannel.color}cc)`,
            color: "#fff",
            fontSize: 15,
            fontWeight: 700,
            fontFamily: theme.bodyFont,
            cursor: status === "connecting" ? "wait" : "pointer",
            transition: "all 0.2s",
            boxShadow: status === "connecting" ? "none" : `0 4px 20px ${activeChannel.color}44`,
            letterSpacing: "0.3px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 18 }}>{activeChannel.icon}</span>
          {status === "connecting" ? "Connecting..." : `Connect via ${activeChannel.name}`}
        </button>

        {status === "error" && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              background: theme.accentSoft,
              border: "1px solid rgba(244, 68, 46, 0.3)",
              color: theme.accent,
              fontSize: 12,
              fontFamily: theme.codeFont,
              textAlign: "center",
            }}
          >
            Connection failed. Check your gateway URL and token.
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 16,
          padding: "14px 18px",
          borderRadius: 10,
          border: `1px dashed ${theme.border}`,
          maxWidth: 460,
          width: "100%",
        }}
      >
        <p style={{ fontSize: 12, color: theme.textDim, fontFamily: theme.codeFont, margin: 0, lineHeight: 1.8 }}>
          <span style={{ color: theme.textMuted }}>{"// Quick setup"}</span>
          <br />
          <span style={{ color: theme.accent }}>$</span> npm i -g openclaw
          <br />
          <span style={{ color: theme.accent }}>$</span> openclaw onboard{" "}
          <span style={{ color: theme.textDim }}>{"// select Google → Gemini 3"}</span>
          <br />
          <span style={{ color: theme.accent }}>$</span> openclaw doctor --generate-gateway-token
        </p>
      </div>
    </div>
  );
}
