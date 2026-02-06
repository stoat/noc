import { AppShell } from "@/components/AppShell";
import { TileGrid, TileItem } from "@/components/TileGrid";

const tiles: TileItem[] = [
  { key: "ask", title: "Ask the NOC", href: "/ask", subtitle: "Knowledgebase / AI", iconText: "📣" },
  { key: "support", title: "Workshop Support", href: "/support", subtitle: "Manuals / Assist", iconText: "🛠️" },
  { key: "bike", title: "Bike Info", href: "/bike", subtitle: "My Norton", iconText: "🏍️" },
  { key: "maps", title: "Routes & Maps", href: "/maps", subtitle: "NOC Maps", iconText: "🗺️" },
  { key: "chat", title: "Chat", href: "/chat", subtitle: "Forum / Social", iconText: "💬" },
  { key: "web", title: "NOC Web", href: "/web", subtitle: "Site Links", iconText: "🌐" }
];

export default function Home() {
  return (
    <AppShell title="Norton">
      <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 10 }}>Main Menu</div>
      <TileGrid items={tiles} />
    </AppShell>
  );
}
