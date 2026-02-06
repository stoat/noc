export type TileItem = {
  key: string;
  title: string;
  href: string;
  subtitle?: string;
  iconText?: string; // placeholder until you add icons/images
};

export function TileGrid({ items }: { items: TileItem[] }) {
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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 14,
          padding: 14,
        }}
      >
        {items.map((it) => (
          <a
            key={it.key}
            href={it.href}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: 12,
              display: "grid",
              gap: 10,
              textDecoration: "none",
              transition: "transform 120ms ease, background 120ms ease",
            }}
          >
            <div
              style={{
                height: 92,
                borderRadius: 10,
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "grid",
                placeItems: "center",
                fontSize: 48,
                lineHeight: 1,
                transition: "transform 120ms ease",
              }}
            >
              {it.iconText ?? "📱"}
            </div>
            <div style={{ fontWeight: 800, textAlign: "center", fontSize: 14 }}>{it.title}</div>
            {it.subtitle ? (
              <div style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: -6 }}>
                {it.subtitle}
              </div>
            ) : null}
          </a>
        ))}
      </div>
    </section>
  );
}
