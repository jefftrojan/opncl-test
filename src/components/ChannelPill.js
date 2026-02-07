import { CHANNELS, theme } from "@/lib/constants";

export function ChannelPill({ channel, small }) {
  const ch = CHANNELS[channel];
  if (!ch) return null;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: small ? "2px 7px" : "3px 10px",
        borderRadius: 20,
        background: ch.colorSoft,
        color: ch.color,
        fontSize: small ? 10 : 11,
        fontFamily: theme.codeFont,
        fontWeight: 500,
        letterSpacing: "0.3px",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: small ? 10 : 12 }}>{ch.icon}</span>
      {ch.name}
    </span>
  );
}
