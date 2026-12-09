import UpNext from "@/components/UpNext";
import { MUSIC } from "@/lib/site";

const SHADES = ["var(--panel)", "#D3AEC5", "#A86D93", "#6B3A5B"];

export function NowPractising() {
  return (
    <div className="music-card" style={{ flex: "2 1 480px", minWidth: 0 }}>
      <div className="kicker sm" style={{ color: "#E3A9CC" }}>Now practising · week {MUSIC.week}</div>
      <div>
        <div className="serif" style={{ fontSize: 36, lineHeight: 1.1 }}>{MUSIC.song}</div>
        <div className="dim" style={{ fontSize: 15 }}>{MUSIC.artist} · {MUSIC.details}</div>
        <div className="dim" style={{ fontSize: 14, paddingTop: 4 }}>Also learning: <strong style={{ color: "#F6F0E4" }}>{MUSIC.also.song}</strong> · {MUSIC.also.artist}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{MUSIC.chords.map((c, i) => <span key={i} className="chord">{c}</span>)}</div>
      <div style={{ background: "#3A2532", borderRadius: 12, padding: 12 }}>
        {MUSIC.recording ? (
          <audio controls preload="none" src={MUSIC.recording} style={{ width: "100%" }}>Your browser can&apos;t play this recording.</audio>
        ) : (
          <span className="dim" style={{ fontSize: 14 }}>This week&apos;s recording is coming soon.</span>
        )}
      </div>
      <div className="dim" style={{ fontSize: 14 }}>Practice streak: <strong style={{ color: "#F6F0E4" }}>{MUSIC.streakDays} days</strong>. Recorded on my phone, mistakes included.</div>
    </div>
  );
}

export default function MusicModule() {
  return (
    <section className="wrap row" style={{ padding: "56px 32px 0", gap: 24 }}>
      <NowPractising />
      <div className="card stack" style={{ flex: "1 1 300px", minWidth: 0, borderRadius: 14, padding: 28, gap: 12 }}>
        <h2 className="h3" style={{ fontSize: 30 }}>Songbook</h2>
        <span className="dim" style={{ fontSize: 14 }}>Every song I&apos;ve learned, in order.</span>
        {MUSIC.songs.map((s, i) => (
          <div key={i} style={{ borderTop: "1px solid var(--rule)", paddingTop: 10, display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
            <span style={{ minWidth: 0 }}><strong>{s.title}</strong><span className="dim" style={{ display: "block", fontSize: 13 }}>{s.artist} · {s.when}</span></span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--plum)", whiteSpace: "nowrap" }}>{s.level}</span>
          </div>
        ))}
      </div>
      <UpNext songs={MUSIC.upNext} />
      <div className="row" style={{ flexBasis: "100%", gap: 24 }}>
        <div className="card stack grow" style={{ gap: 8, background: "transparent" }}>
          <div className="kicker sm" style={{ color: "var(--plum)" }}>Practice streak</div>
          <div className="serif" style={{ fontSize: 34, lineHeight: 1 }}>{MUSIC.streakDays} days</div>
          <div className="streak" role="img" aria-label="Practice over the last four weeks">
            {MUSIC.streak.map((v, i) => <span key={i} style={{ background: SHADES[v] ?? SHADES[0] }} />)}
          </div>
          <span className="dim" style={{ fontSize: 13 }}>Last 4 weeks. Darker means a longer session.</span>
        </div>
        <div className="card stack grow" style={{ gap: 8, background: "transparent" }}>
          <div className="kicker sm" style={{ color: "var(--plum)" }}>Gear</div>
          {MUSIC.gear.map((g) => <span key={g.k}><strong>{g.k}:</strong> {g.v}</span>)}
        </div>
      </div>
    </section>
  );
}
