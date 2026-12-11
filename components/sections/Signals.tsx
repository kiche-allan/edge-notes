import Link from "next/link";
import { SIGNALS } from "@/lib/site";

export function SignalRows({ limit }: { limit?: number }) {
  return (
    <div className="stack" style={{ gap: 0 }}>
      {SIGNALS.slice(0, limit).map((g, i) => (
        <Link key={i} href={g.slug ? `/signals/${g.slug}` : "/signals"} style={{ borderTop: "1px solid var(--rule)", padding: "18px 0", display: "flex", flexWrap: "wrap", gap: "8px 20px", alignItems: "baseline" }}>
          <span className="dim" style={{ flex: "0 0 90px", fontSize: 13 }}>{g.date}</span>
          <span style={{ flex: "1 1 300px", minWidth: 0 }}>
            <span className="serif" style={{ fontSize: 22, lineHeight: 1.25, display: "block" }}>{g.title}</span>
            <span className="muted" style={{ fontSize: 15 }}>{g.take}</span>
          </span>
          <span className={`stance ${g.stance}`}>{g.stance}</span>
        </Link>
      ))}
    </div>
  );
}

export default function SignalsModule() {
  const called = SIGNALS.filter((s) => s.verdict !== "open");
  return (
    <section className="wrap stack" style={{ padding: "56px 32px 0", gap: 24 }}>
      <div className="row" style={{ gap: 24 }}>
        <div className="card stack grow" style={{ gap: 10 }}>
          <div className="kicker sm" style={{ color: "var(--teal)" }}>How a signal works</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            <li><strong>The signal:</strong> what&apos;s happening, in two lines.</li>
            <li><strong>My take:</strong> where I stand, plainly.</li>
            <li><strong>What would change my mind.</strong></li>
            <li><strong>Revisit date:</strong> I come back and mark it right or wrong.</li>
          </ol>
        </div>
        <div className="stack grow" style={{ gap: 10, background: "var(--teal)", color: "#F6F0E4", borderRadius: 12, padding: 24 }}>
          <div className="kicker sm" style={{ color: "#F6F0E4", opacity: 0.85 }}>Scorecard</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 28 }}>
            {[["signals", SIGNALS.length], ["called", called.length], ["right", called.filter((s) => s.verdict === "right").length], ["wrong", called.filter((s) => s.verdict === "wrong").length]].map(([l, n]) => (
              <div key={l}><div className="serif" style={{ fontSize: 40, lineHeight: 1 }}>{n}</div><div style={{ fontSize: 13, opacity: 0.85 }}>{l}</div></div>
            ))}
          </div>
          <span style={{ fontSize: 14, opacity: 0.85 }}>Being wrong in public is part of the deal.</span>
        </div>
      </div>
      {SIGNALS.map((g, i) => (
        <article key={i} className="card row" style={{ borderRadius: 14, gap: "16px 32px" }}>
          <div className="stack" style={{ flex: "1 1 200px", minWidth: 0, gap: 8 }}>
            <span className="kicker sm" style={{ color: "var(--teal)" }}>{g.topic} · {g.date}</span>
            <span className={`stance ${g.stance}`} style={{ alignSelf: "flex-start" }}>{g.stance}</span>
            <span className="dim" style={{ fontSize: 13 }}>{g.verdict === "open" ? `Revisit: ${g.revisit}` : `Marked ${g.verdict}`}</span>
          </div>
          <div className="stack" style={{ flex: "3 1 440px", minWidth: 0, gap: 8 }}>
            <h3 className="h3" style={{ fontSize: 26 }}>{g.slug ? <Link href={`/signals/${g.slug}`}>{g.title}</Link> : g.title}</h3>
            <p style={{ margin: 0 }}><strong>My take:</strong> {g.take}</p>
            <p className="muted" style={{ margin: 0, fontSize: 15 }}><strong>What would change my mind:</strong> {g.mind}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
