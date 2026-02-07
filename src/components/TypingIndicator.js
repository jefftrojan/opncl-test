import { LOBSTER_EMOJI, theme } from "@/lib/constants";

export function TypingIndicator() {
  return (
    <div style={{ display: "flex", padding: "4px 24px", alignItems: "center" }}>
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
          boxShadow: `0 2px 12px ${theme.accentGlow}`,
        }}
      >
        {LOBSTER_EMOJI}
      </div>
      <div
        style={{
          padding: "12px 20px",
          borderRadius: "16px 16px 16px 4px",
          background: theme.surface,
          border: `1px solid ${theme.border}`,
          display: "flex",
          gap: 5,
          alignItems: "center",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: theme.textMuted,
              animation: `typingDot 1.4s ${i * 0.2}s infinite ease-in-out`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
