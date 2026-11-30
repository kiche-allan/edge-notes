import Link from "next/link";
import { LIFESTYLE } from "@/lib/site";

export function PhotoGrid() {
  const [big, ...rest] = LIFESTYLE.essays;
  return (
    <div className="row" style={{ gap: 16 }}>
      <Link href={big.href || "/lifestyle"} className="photo" style={{ flex: "2 1 420px", minHeight: 380, background: big.tone, padding: 26 }}>
        <span className="kicker sm" style={{ color: "#1F1A14" }}>{big.kind}</span>
        <span className="serif" style={{ fontSize: 34, lineHeight: 1.12 }}>{big.title}</span>
        {big.dek && <span style={{ fontSize: 15 }}>{big.dek}</span>}
      </Link>
      <div className="stack" style={{ flex: "1 1 280px", minWidth: 0, gap: 16 }}>
        {rest.map((e) => (
          <Link key={e.title} href={e.href || "/lifestyle"} className="photo" style={{ flex: 1, minHeight: 150, background: e.tone }}>
            <span className="kicker sm" style={{ color: "#1F1A14", fontSize: 11 }}>{e.kind}</span>
            <span className="serif" style={{ fontSize: 22, lineHeight: 1.2 }}>{e.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function LifestyleModule() {
  return (
    <section className="wrap stack" style={{ padding: "56px 32px 0", gap: 24 }}>
      <PhotoGrid />
      <div className="row" style={{ gap: 24 }}>
        <div className="card stack" style={{ flex: "1 1 420px", minWidth: 0, borderRadius: 14, padding: 28, gap: 12 }}>
          <h2 className="h3" style={{ fontSize: 30 }}>My Nairobi</h2>
          <span className="dim" style={{ fontSize: 14 }}>Places I keep going back to, and why.</span>
          {LIFESTYLE.places.map((p) => (
            <div key={p.name} style={{ borderTop: "1px solid var(--rule)", paddingTop: 10, display: "flex", gap: 14, alignItems: "baseline" }}>
              <span className="kicker sm" style={{ flex: "none", width: 72, color: "var(--ochre)", fontSize: 11 }}>{p.kind}</span>
              <span><strong>{p.name}</strong><span className="muted" style={{ display: "block", fontSize: 14 }}>{p.why}</span></span>
            </div>
          ))}
        </div>
        <div className="stack" style={{ flex: "1 1 340px", minWidth: 0, background: "var(--ochre)", color: "#F6F0E4", borderRadius: 14, padding: 28, gap: 12 }}>
          <h2 className="h3" style={{ fontSize: 30 }}>A normal day</h2>
          <span style={{ fontSize: 14, opacity: 0.85 }}>How the research, the gym and the guitar fit together.</span>
          {LIFESTYLE.day.map((d) => (
            <div key={d.t + d.what} style={{ borderTop: "1px solid rgba(246,240,228,0.3)", paddingTop: 10, display: "flex", gap: 16 }}>
              <span style={{ flex: "none", width: 60, fontWeight: 600 }}>{d.t}</span><span>{d.what}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
