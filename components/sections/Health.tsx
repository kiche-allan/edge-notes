import { HEALTH } from "@/lib/site";

export default function HealthModule({ compact = false }: { compact?: boolean }) {
  return (
    <section className="wrap row" style={{ padding: compact ? 0 : "56px 32px 0", gap: 24 }}>
      <div className="card stack" style={{ flex: "2 1 520px", minWidth: 0, borderRadius: 14, padding: 28, gap: 18 }}>
        <div className="between">
          <h2 className="h3" style={{ fontSize: 30 }}>{compact ? "This week in the gym" : "Training log"}</h2>
          <span className="dim" style={{ fontSize: 14 }}>Week of {HEALTH.weekOf} · {HEALTH.block}</span>
        </div>
        <div className="week">
          {HEALTH.week.map((d) => (
            <div key={d.day} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="dim" style={{ fontSize: 12, textAlign: "center" }}>{d.day}</span>
              <span className={`day ${d.train ? "train" : "rest"}`}><strong>{d.label}</strong>{!compact && <span>{d.detail}</span>}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 32, borderTop: "1px solid var(--rule)", paddingTop: 16 }}>
          {HEALTH.stats.map((s) => (
            <div key={s.label}><div className="serif" style={{ fontSize: 34, lineHeight: 1 }}>{s.value}</div><div className="dim" style={{ fontSize: 13 }}>{s.label}</div></div>
          ))}
        </div>
      </div>
      {!compact && (
        <>
          <div className="stack" style={{ flex: "1 1 300px", minWidth: 0, background: "var(--green)", color: "#F6F0E4", borderRadius: 14, padding: 28, gap: 12 }}>
            <h2 className="h3" style={{ fontSize: 30 }}>PR board</h2>
            <span style={{ fontSize: 14, opacity: 0.85 }}>Personal records, updated when they move.</span>
            {HEALTH.prs.map((r) => (
              <div key={r.lift} style={{ borderTop: "1px solid rgba(246,240,228,0.25)", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                <span><strong>{r.lift}</strong><span style={{ display: "block", fontSize: 13, opacity: 0.8 }}>{r.when}</span></span>
                <span className="serif" style={{ fontSize: 28 }}>{r.value}</span>
              </div>
            ))}
          </div>
          <div className="row" style={{ flexBasis: "100%", gap: 24 }}>
            <div className="card stack grow" style={{ gap: 8, background: "transparent" }}>
              <div className="kicker sm" style={{ color: "var(--green)" }}>On the plate</div>
              <div className="serif" style={{ fontSize: 24, lineHeight: 1.25 }}>{HEALTH.plate}</div>
              <span className="dim" style={{ fontSize: 14 }}>Full meal notes live in the Food posts.</span>
            </div>
            <div className="card stack grow" style={{ gap: 8, background: "transparent" }}>
              <div className="kicker sm" style={{ color: "var(--green)" }}>Current goal</div>
              <div className="serif" style={{ fontSize: 24, lineHeight: 1.25 }}>{HEALTH.goal.text}</div>
              <div style={{ height: 10, background: "var(--panel)", borderRadius: 99 }} role="progressbar" aria-valuenow={HEALTH.goal.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Goal progress">
                <div style={{ width: `${HEALTH.goal.progress}%`, height: 10, background: "var(--green)", borderRadius: 99 }} />
              </div>
              <span className="dim" style={{ fontSize: 14 }}>{HEALTH.goal.note}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
