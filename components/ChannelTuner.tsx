"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lane } from "@/lib/posts";

export type TunerPost = { slug: string; title: string; date: string };
export type TunerData = {
  posts: Record<Lane, TunerPost[]>;
  tech: { papers: number; fails: number };
  health: { topics: string[] };
  music: { song: string; artist: string; also: string; chords: string[]; week: string; streak: string };
  lens: { title: string; meta: string; tone: string; src?: string; thumbs: string[] };
  lifestyle: { day: { t: string; what: string }[]; tones: string[] };
  signals: { title: string; stance: string; revisit: string; open: number };
  stations: Record<Lane, string>;
  bgs: { health: string; healthFeature: string; tech: string };
  books: { title: string; author: string; color: string; ink: string; chapter: number; chapters: number; latest: { title: string; author: string; rating: number; color: string; ink: string }[] };
};

type Station = { id: Lane; name: string; freq: string; color: string; line: string; peek: string; tone: "cream" | "solid" | "photo" | "ink" | "books"; bg?: string };

const STATIONS: Omit<Station, "peek">[] = [
  { id: "tech", name: "Tech", freq: "88.1", color: "var(--accent)", line: "Research, builds and the Lab", tone: "cream" },
  { id: "health", name: "Health", freq: "91.4", color: "var(--green)", line: "Training, food, recovery", tone: "solid", bg: "#3F5A4A" },
  { id: "music", name: "Music", freq: "94.7", color: "var(--plum)", line: "Worship guitar, week by week", tone: "cream" },
  { id: "lens", name: "Lens", freq: "97.2", color: "var(--lens)", line: "Nairobi through the R50", tone: "photo" },
  { id: "books", name: "Books", freq: "99.5", color: "var(--books)", line: "Psychology, reviewed honestly", tone: "books" },
  { id: "lifestyle", name: "Lifestyle", freq: "101.9", color: "var(--ochre)", line: "Places, routines, faith", tone: "cream" },
  { id: "signals", name: "Signals", freq: "104.5", color: "var(--teal)", line: "Takes with a stance", tone: "ink" },
];

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default function ChannelTuner({ data }: { data: TunerData }) {
  const [on, setOn] = useState(3); // open on Lens
  const [paused, setPaused] = useState(false);
  const hold = useRef(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const onChange = () => setStill(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const t = setInterval(() => {
      if (hold.current > 0) { hold.current -= 1; return; }
      setOn((i) => (i + 1) % STATIONS.length);
    }, 4000);
    return () => clearInterval(t);
  }, [paused, still]);

  const peek: Record<Lane, string> = {
    tech: "Lab · Papers",
    health: `${data.posts.health.length} blogs`,
    music: data.music.song,
    lens: "Photo of the week",
    books: "Now reading",
    lifestyle: data.posts.lifestyle[0]?.title.split(":")[0] ?? "Nairobi",
    signals: data.signals.stance,
  };
  const stations: Station[] = STATIONS.map((s) => ({ ...s, peek: peek[s.id] }));
  const cur = stations[on];
  const tune = (i: number) => { setOn(i); hold.current = 2; };
  const moving = !paused && !still;

  return (
    <div className="stack" style={{ gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="btn sm" aria-pressed={paused} onClick={() => setPaused((p) => !p)} hidden={still}>
          {paused ? "Play rotation" : "Pause rotation"}
        </button>
      </div>
      <div className="tuner-viewport">
        <div role="tablist" aria-label="Channels" className="tuner-track" style={{ animationPlayState: moving ? "running" : "paused" }}>
          {[0, 1].map((copy) =>
            stations.map((s, i) => (
              <button
                key={`${copy}-${s.id}`}
                type="button"
                role={copy ? undefined : "tab"}
                aria-selected={copy ? undefined : i === on}
                aria-hidden={copy ? true : undefined}
                tabIndex={copy ? -1 : 0}
                onClick={() => tune(i)}
                className={`station ${s.tone} has-photo${i === on ? " on" : ""}`}
                style={{ "--sec": s.color, background: data.stations[s.id] } as React.CSSProperties}
              >
                <span className="freq">{s.freq} FM</span>
                <span className="name">{s.name}</span>
                <span className="line">{s.line}</span>
                <span className="peek">{s.peek}</span>
                {i === on && <span className="onair">ON AIR</span>}
              </button>
            )),
          )}
        </div>
      </div>

      <div className="tuner-panel" role="tabpanel" aria-live="polite" aria-label={`${cur.name} channel`}>
        <Feature id={cur.id} data={data} />
        <div className="tuner-posts" style={{ "--sec": cur.color } as React.CSSProperties}>
          <span className="kicker sm" style={{ color: cur.color }}>Now tuned to {cur.freq} · latest</span>
          {data.posts[cur.id].slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/${cur.id}/${p.slug}`} className="tuner-post">
              <span className="serif" style={{ fontSize: 21, lineHeight: 1.25 }}>{p.title}</span>
              <span className="dim" style={{ flex: "none", fontSize: 13 }}>{fmt(p.date)}</span>
            </Link>
          ))}
          {data.posts[cur.id].length === 0 && <span className="dim" style={{ padding: "16px 0" }}>First post coming soon.</span>}
          <div style={{ marginTop: "auto", paddingTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href={`/${cur.id}`} className="tuner-go">Go to {cur.name}</Link>
            <Link href={`/${cur.id}#subscribe`} className="tuner-sub">Subscribe to {cur.name} only</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ id, data }: { id: Lane; data: TunerData }) {
  if (id === "tech") return (
    <Link href="/tech" className="feature ink tech" style={{ background: data.bgs.tech }}>
      <span className="between"><span className="fname" style={{ color: "#F2EDE3" }}>Tech</span><span style={{ fontSize: 13, color: "#C9C0B0" }}>{data.posts.tech.length} posts</span></span>
      <span style={{ fontSize: 17, color: "#E8E1D4" }}>Research and builds: edge computing, RL, RAG and Kubernetes. With a Lab to play in and a fail log.</span>
      <span className="feature-tiles">
        <span><b>Lab</b><small>3 games</small></span>
        <span><b>Papers</b><small>{data.tech.papers} write-ups</small></span>
        <span><b>Fail log</b><small>{data.tech.fails} entries</small></span>
      </span>
    </Link>
  );
  if (id === "health") return (
    <Link href="/health" className="feature solid" style={{ background: data.bgs.healthFeature }}>
      <span className="fname">Health</span>
      <span style={{ fontSize: 17, opacity: 0.85 }}>Training, food and recovery, from someone with a desk job.</span>
      <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 8 }}>
        {data.health.topics.map((t) => <span key={t} className="fchip">{t}</span>)}
      </span>
    </Link>
  );
  if (id === "music") return (
    <Link href="/music" className="feature cream" style={{ "--sec": "var(--plum)" } as React.CSSProperties}>
      <span className="between"><span className="fname">Music</span><span className="dim" style={{ fontSize: 13 }}>Week {data.music.week} · {data.music.streak}-day streak</span></span>
      <span className="muted" style={{ fontSize: 17 }}>On the stand: <strong>{data.music.song}</strong>, {data.music.artist}. Also <strong>{data.music.also}</strong>.</span>
      <span style={{ display: "flex", gap: 8 }}>{data.music.chords.map((c, i) => <span key={i} className="fchord">{c}</span>)}</span>
      <span style={{ marginTop: "auto", fontSize: 15, fontWeight: 600, color: "var(--plum)" }}>Vote for my next song →</span>
    </Link>
  );
  if (id === "lens") return (
    <Link href="/lens" className="feature photo" style={{ background: `linear-gradient(180deg, rgba(18,17,15,0) 40%, rgba(18,17,15,.75)), ${data.lens.src ? `center/cover url(${data.lens.src})` : data.lens.tone}` }}>
      <span className="between"><span className="fname">Lens</span><span className="fbadge">Photo of the week</span></span>
      <span className="between" style={{ marginTop: "auto", alignItems: "flex-end" }}>
        <span><span className="serif" style={{ display: "block", fontSize: 28, lineHeight: 1.2 }}>{data.lens.title}</span><span style={{ fontSize: 14, opacity: 0.85 }}>{data.lens.meta}</span></span>
        <span style={{ display: "flex", gap: 6 }}>{data.lens.thumbs.map((t, i) => <span key={i} style={{ width: 56, height: 56, borderRadius: 8, background: t }} />)}</span>
      </span>
    </Link>
  );
  if (id === "books") return (
    <Link href="/books" className="feature books">
      <span className="between"><span className="fname" style={{ color: "#D9A27E" }}>Books</span><span style={{ fontSize: 13, color: "#C9C0B0" }}>Now reading</span></span>
      <span style={{ display: "flex", gap: 20, alignItems: "center" }}>
        <span className="book-cover lg" style={{ background: data.books.color, color: data.books.ink, width: 104, boxShadow: "inset 6px 0 0 rgba(0,0,0,.25), 0 0 0 1px rgba(242,237,227,.25)" }}><span className="t">{data.books.title}</span><span className="a">{data.books.author}</span></span>
        <span className="stack" style={{ gap: 8, minWidth: 0 }}>
          <span className="serif" style={{ fontSize: 24, lineHeight: 1.2 }}>{data.books.title}</span>
          <span style={{ fontSize: 14, color: "#C9C0B0" }}>Chapter {data.books.chapter} of {data.books.chapters}</span>
          <span className="progress" style={{ background: "rgba(242,237,227,.15)" }}><span style={{ width: `${Math.round((data.books.chapter / data.books.chapters) * 100)}%`, background: "#D9A27E" }} /></span>
        </span>
      </span>
      <span style={{ marginTop: "auto", display: "flex", gap: 8 }}>{data.books.latest.map((b) => <span key={b.title} className="book-cover sm" style={{ background: b.color, color: b.ink, width: 44 }}><span className="t">{b.title}</span><span className="a" /></span>)}<span style={{ alignSelf: "center", fontSize: 14, color: "#C9C0B0", paddingLeft: 6 }}>Latest reviews →</span></span>
    </Link>
  );
  if (id === "lifestyle") return (
    <Link href="/lifestyle" className="feature cream" style={{ "--sec": "var(--ochre)" } as React.CSSProperties}>
      <span className="fname">Lifestyle</span>
      <span className="muted" style={{ fontSize: 17 }}>Nairobi, routines, places, food and faith.</span>
      <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{data.lifestyle.day.slice(0, 4).map((d) => <span key={d.t} className="fday"><b>{d.t}</b> {d.what.split(",")[0]}</span>)}</span>
      <span style={{ marginTop: "auto", display: "flex", gap: 8 }}>{data.lifestyle.tones.map((t, i) => <span key={i} style={{ flex: i ? 1 : 2, height: 84, borderRadius: 10, background: t }} />)}</span>
    </Link>
  );
  return (
    <Link href="/signals" className="feature ink">
      <span className="between"><span className="fname" style={{ color: "#8FC1C4" }}>Signals</span><span style={{ fontSize: 13, color: "#A79E8E" }}>{data.signals.open} open</span></span>
      <span className="serif" style={{ fontSize: 26, lineHeight: 1.25 }}>{data.signals.title}</span>
      <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><span className="fchip" style={{ background: "#D3E2E0", color: "#2F5D62", borderColor: "#D3E2E0" }}>{data.signals.stance}</span><span className="fchip">Revisit {data.signals.revisit}</span></span>
      <span style={{ marginTop: "auto", fontSize: 15, color: "#A79E8E" }}>Takes with a stance, marked right or wrong a year later.</span>
    </Link>
  );
}
