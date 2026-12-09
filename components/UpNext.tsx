"use client";
import { useEffect, useState } from "react";

type Song = { id: string; title: string; artist: string; why: string };

export default function UpNext({ songs }: { songs: Song[] }) {
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(true);
  const [mine, setMine] = useState<string[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { setMine(JSON.parse(localStorage.getItem("edge-votes") ?? "[]")); } catch { /* storage blocked */ }
    fetch("/api/music/votes").then((r) => r.json()).then((d) => { setOpen(d.open); setVotes(d.votes ?? {}); }).catch(() => setOpen(false));
  }, []);

  async function vote(id: string) {
    setMsg("");
    const r = await fetch("/api/music/votes", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ song: id }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { setMsg(d.error ?? "Voting isn't open yet."); return; }
    if (d.votes) setVotes(d.votes);
    const next = [...new Set([...mine, id])];
    setMine(next);
    try { localStorage.setItem("edge-votes", JSON.stringify(next)); } catch { /* storage blocked */ }
    setMsg(d.counted ? "Thanks, your vote is in." : "You've already voted for that one.");
  }

  return (
    <div className="card stack" style={{ flexBasis: "100%", borderRadius: 14, padding: 28, gap: 14 }}>
      <div className="between">
        <h2 className="h3" style={{ fontSize: 30 }}>Up next: you choose</h2>
        <span className="dim" style={{ fontSize: 14 }}>Hillsong or Gaither? Vote for the song I learn after these two.</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
        {songs.map((s) => {
          const done = mine.includes(s.id);
          return (
            <div key={s.id} className="upnext">
              <span className="kicker sm" style={{ color: "var(--plum)", fontSize: 11 }}>{s.artist}</span>
              <strong className="serif" style={{ fontWeight: 500, fontSize: 22, lineHeight: 1.2 }}>{s.title}</strong>
              <span className="muted" style={{ fontSize: 14 }}>{s.why}</span>
              <button type="button" className="vote" aria-pressed={done} disabled={!open} onClick={() => vote(s.id)}>
                {done ? "Voted" : "Vote"}{open ? ` · ${votes[s.id] ?? 0}` : ""}
              </button>
            </div>
          );
        })}
      </div>
      <span className="dim" role="status" style={{ fontSize: 14, minHeight: 20 }}>{open ? msg : "Voting opens once the database is connected."}</span>
    </div>
  );
}
