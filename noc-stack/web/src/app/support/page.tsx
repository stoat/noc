import { AppShell } from "@/components/AppShell";
import { ActionList } from "@/components/ActionList";
import { BackButton } from "@/components/BackButton";

export default function Support() {
  return (
    <AppShell title="Norton">
      <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 10 }}>Support</div>
      <ActionList
        items={[
          { key: "ask", title: "Ask the NOC", href: "/ask", hint: "AI based link to accumulated knowledge" },
          { key: "ma", title: "Member Assist", href: "/member-assist", hint: "Nearest subscribers to your location" },
          { key: "ins", title: "Insurance & Breakdown", href: "/insurance", hint: "Links to cover providers" },
          { key: "man", title: "Technical Manuals", href: "/manuals", hint: "PDF library" }
        ]}
      />
      <BackButton href="/" />
    </AppShell>
  );
}
