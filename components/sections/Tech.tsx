import Link from "next/link";
import { SITE, SERIES } from "@/lib/site";
import { getPosts } from "@/lib/posts";

const HUB = [
  { href: "/lab", k: "The Lab", t: "Place the Task, Break the Network, Watch it learn" },
  { href: "/work", k: "Papers & demos", t: "Cozaik, PRISM, the Python 2 to 3 study, Sauti ya Sheria" },
  { href: "/fail-log", k: "Fail log", t: "Packets that dropped" },
  { href: "/ussd", k: "USSD mode", t: "Read from a kabambe" },
];

export default function TechModule() {
  const posts = getPosts();
  return (
    <>
      <section className="night">
        <div className="wrap grid-auto" style={{ padding: "56px 32px", gap: 16 }}>
          {HUB.map((h) => (
            <Link key={h.href} href={h.href} className="lab-card" style={{ minHeight: 160, padding: 24, gap: 8 }}>
              <span className="kicker sm">{h.k}</span>
              <span className="serif" style={{ fontSize: 25, lineHeight: 1.15 }}>{h.t}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap row" style={{ padding: "56px 32px 0", gap: 24 }}>
        <div className="stack" style={{ flex: "2 1 520px", minWidth: 0, gap: 14 }}>
          <h2 className="h3" style={{ fontSize: 32 }}>Routes</h2>
          {SERIES.map((s) => {
            const out = posts.filter((p) => p.series === s.id).length;
            return (
              <Link key={s.id} href="/notes" className="card" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "18px 22px" }}>
                <span className="route-badge">Route {s.num}</span>
                <span className="serif" style={{ fontSize: 23 }}>{s.title}</span>
                <span className="dim" style={{ fontSize: 14, marginLeft: "auto" }}>{out} of {s.stops.length} stops</span>
              </Link>
            );
          })}
        </div>
        <div id="office-hours" className="stack" style={{ flex: "1 1 300px", minWidth: 0, border: "2px solid var(--ink)", borderRadius: 14, padding: 26, gap: 12 }}>
          <div className="kicker sm">Office hours</div>
          <div className="serif" style={{ fontSize: 27, lineHeight: 1.2 }}>Bring a hard tech problem. Get thirty honest minutes.</div>
          <span className="muted" style={{ fontSize: 15 }}>System design, a research idea, a side project that stalled. A call, then written notes.</span>
          {SITE.bookingUrl ? <a href={SITE.bookingUrl} className="btn ink" style={{ alignSelf: "flex-start" }} target="_blank" rel="noopener noreferrer">Book a slot</a> : <span className="chip" style={{ alignSelf: "flex-start" }}>Booking opens soon</span>}
        </div>
      </section>
    </>
  );
}
