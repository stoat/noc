"use client";

import { useEffect, useState } from "react";

export function AppShell({
  title = "Norton",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("noc_token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUsername(payload.sub);
      } catch {}
    }
  }, []);

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          background: "var(--red)",
          padding: "14px 16px",
          position: "sticky",
          top: 0,
          zIndex: 10,
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 900,
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        <div style={{ flex: 1 }} />
        <div style={{ textAlign: "center" }}>{title}</div>
        <div style={{ flex: 1, textAlign: "right", fontSize: 12, fontWeight: 600, textTransform: "none" }}>
          {username || ""}
        </div>
      </header>

      <main style={{ width: "min(980px, 100%)", margin: "0 auto", padding: "18px 14px 88px" }}>
        {children}
      </main>
    </div>
  );
}
