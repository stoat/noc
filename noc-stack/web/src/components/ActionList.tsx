export type ActionItem = {
  key: string;
  title: string;
  href: string;
  hint?: string;
};

export function ActionList({ items }: { items: ActionItem[] }) {
  return (
    <section
      style={{
        background: "var(--panel)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "grid", gap: 12, padding: 14 }}>
        {items.map((it) => (
          <a
            key={it.key}
            href={it.href}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              padding: "14px 14px",
              background: "rgba(255,255,255,0.18)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              textDecoration: "none",
            }}
          >
            <div style={{ display: "grid", gap: 2 }}>
              <div style={{ fontWeight: 900 }}>{it.title}</div>
              {it.hint ? <div style={{ fontSize: 12, color: "var(--muted)" }}>{it.hint}</div> : null}
            </div>
            <div style={{ fontWeight: 900, opacity: 0.9 }}>›</div>
          </a>
        ))}
      </div>
    </section>
  );
}
