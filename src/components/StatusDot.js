import { theme } from "@/lib/constants";

const STATUS_COLORS = {
  connected: theme.success,
  connecting: theme.warning,
  disconnected: theme.accent,
  error: theme.accent,
};

export function StatusDot({ status }) {
  const color = STATUS_COLORS[status] || theme.textDim;
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: color,
        boxShadow: `0 0 8px ${color}`,
        animation: status === "connecting" ? "pulse 1.5s infinite" : "none",
      }}
    />
  );
}
