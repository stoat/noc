export function BackButton({ href = "/", label = "BACK" }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      style={{
        position: "fixed",
        left: 14,
        bottom: 14,
        background: "rgba(255,255,255,0.20)",
        border: "1px solid var(--border)",
        borderRadius: 999,
        padding: "12px 14px",
        display: "inline-flex",
        gap: 10,
        alignItems: "center",
        textDecoration: "none",
        boxShadow: "var(--shadow)",
        fontWeight: 900,
      }}
    >
      <strong>←</strong> <span>{label}</span>
    </a>
  );
}
