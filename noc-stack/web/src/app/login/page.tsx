"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { BackButton } from "@/components/BackButton";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function submit(kind: "login" | "register") {
    setMsg(null);
    const res = await fetch(`/api/auth/${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      setMsg(data?.detail ?? "Request failed");
      return;
    }
    localStorage.setItem("noc_token", data.access_token);
    window.location.href = "/";
  }

  return (
    <AppShell title="Norton">
      <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 10 }}>Login</div>

      <div
        style={{
          background: "var(--panel)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          boxShadow: "var(--shadow)",
          padding: 14,
          display: "grid",
          gap: 12,
          maxWidth: 520,
        }}
      >
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ color: "var(--muted)", fontSize: 12 }}>Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: 12, borderRadius: 10, border: "1px solid rgba(0,0,0,0.2)" }}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ color: "var(--muted)", fontSize: 12 }}>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: 12, borderRadius: 10, border: "1px solid rgba(0,0,0,0.2)" }}
          />
        </label>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button onClick={() => submit("login")} style={{ padding: "12px 14px", borderRadius: 10, fontWeight: 800 }}>
            Login
          </button>
          <button onClick={() => submit("register")} style={{ padding: "12px 14px", borderRadius: 10, fontWeight: 800 }}>
            Register
          </button>
        </div>

        {msg ? <div style={{ color: "var(--muted)" }}>{msg}</div> : null}
      </div>

      <BackButton href="/" />
    </AppShell>
  );
}
