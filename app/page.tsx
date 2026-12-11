import Link from "next/link";
import NetworkFigure from "@/components/NetworkFigure";
import { PostCard } from "@/components/PostCard";
import SubscribeForm from "@/components/SubscribeForm";
import { NowPractising } from "@/components/sections/Music";
import { PhotoGrid } from "@/components/sections/Lifestyle";
import { SignalRows } from "@/components/sections/Signals";
import { photoBg, photoUrl, type PhotoKey } from "@/lib/photos";

// Station cards: an even dark shade so the name stays readable over any photo.
const card = (k: PhotoKey) => `linear-gradient(180deg, rgba(18,17,15,.62), rgba(18,17,15,.82)), center/cover no-repeat url("${photoUrl(k, 700)}")`;
import ChannelTuner, { type TunerData } from "@/components/ChannelTuner";
import { getPosts, LANES } from "@/lib/posts";
import { BOOKS, FAILS, LENS, LIFESTYLE, MUSIC, NOW, PAPERS, SECTION_META, SIGNALS, SITE } from "@/lib/site";

export default function Home() {
  const posts = getPosts();
  // One newest post per section first, so the feed shows the range; then fill with the rest.
  const perSection = LANES.map((l) => posts.find((p) => p.lane === l.id)).filter((p) => p !== undefined);
  const byLane = Object.fromEntries(LANES.map((l) => [l.id, posts.filter((p) => p.lane === l.id).slice(0, 3).map((p) => ({ slug: p.slug, title: p.title, date: p.date }))])) as TunerData["posts"];
  const tuner: TunerData = {
    posts: byLane,
    tech: { papers: PAPERS.length, fails: FAILS.length },
    health: { topics: SECTION_META.health.topics },
    music: { song: MUSIC.song, artist: MUSIC.artist, also: MUSIC.also.song, chords: MUSIC.chords, week: MUSIC.week, streak: MUSIC.streakDays },
    lens: { title: LENS.featured.title, meta: `${LENS.camera} · ${LENS.photos.length} photos, ${LENS.videos.length + 1} films`, tone: LENS.featured.tone, src: LENS.featured.src, thumbs: LENS.photos.slice(1, 4).map((p) => (p.src ? `center/cover url("${p.src}")` : p.tone)) },
    books: (() => { const b = BOOKS.shelf.find((x) => x.id === BOOKS.nowReading.id)!; return { title: b.title, author: b.author, color: b.color, ink: b.ink, chapter: BOOKS.nowReading.chapter, chapters: BOOKS.nowReading.chapters, latest: BOOKS.shelf.filter((x) => x.review).slice(0, 4).map((x) => ({ title: x.title, author: x.author, rating: x.rating ?? 0, color: x.color, ink: x.ink })) }; })(),
    stations: { tech: card("tech-code"), health: card("gym-room"), music: card("guitar-worship"), lens: card("giraffe-city"), books: card("law-books"), lifestyle: card("nbo-skyline"), signals: card("tech-night") },
    bgs: { health: photoBg("gym-room", 900, 0.75), healthFeature: photoBg("gym-bench", 1400, 0.7), tech: photoBg("tech-servers", 1400, 0.78) },
    lifestyle: { day: LIFESTYLE.day, tones: LIFESTYLE.essays.map((e) => e.tone) },
    signals: { title: SIGNALS[0].title, stance: SIGNALS[0].stance, revisit: SIGNALS[0].revisit, open: SIGNALS.filter((g) => g.verdict === "open").length },
  };
  const latest = [...perSection, ...posts.filter((p) => !perSection.includes(p))].slice(0, 4);

  return (
    <>
      <Link href="/now" className="now-strip">
        <div className="wrap">
          <span className="kicker sm" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span className="dot" />Now · {NOW.updated}</span>
          <span>{NOW.strip}</span>
          <span className="link">What I&apos;m on</span>
        </div>
      </Link>

      <div className="wrap">
        <section className="hero" style={{ paddingTop: 64 }}>
          <div>
            <div className="kicker">Dispatches from Nairobi</div>
            <h1 className="display">Notes from the <em>edge</em> of everything I love.</h1>
            <p className="lede">{SITE.description}</p>
            <nav aria-label="Sections" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {LANES.map((l) => (
                <Link key={l.id} href={`/${l.id}`} className="sec-chip" style={{ "--sec": l.color, minHeight: 44 } as React.CSSProperties}>
                  <span className="dot" style={{ background: l.color, marginRight: 8 }} />{l.label}
                </Link>
              ))}
            </nav>
            <div className="alt-ways">
              <Link href="/notes" className="link">Read everything</Link>
              <Link href="/ussd">No data? Dial <strong>{SITE.ussdCode}</strong></Link>
              <Link href="/notes/why-one-scheduler-isnt-enough?lang=sw">Soma kwa Kiswahili</Link>
            </div>
          </div>
          <NetworkFigure />
        </section>

        <section className="stack" style={{ paddingBottom: 72, gap: 24 }}>
          <div className="between">
            <h2 className="h2">Seven channels</h2>
            <span className="dim" style={{ fontSize: 15 }}>Tune in to one, or follow them all.</span>
          </div>
          <ChannelTuner data={tuner} />
        </section>

        <section style={{ paddingBottom: 72 }}>
          <form action="/ask" method="get" className="askbox">
            <label htmlFor="ask" className="kicker sm">Ask the Notes</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <input id="ask" name="q" className="field" placeholder="How does PRISM decide where a task runs?" />
              <button className="btn ink" style={{ minHeight: 56, borderRadius: 10 }}>Ask</button>
            </div>
            <div className="dim" style={{ fontSize: 14 }}>Answers come only from what I&apos;ve written, across every section, with citations.</div>
          </form>
        </section>
      </div>

      <section className="top-rule">
        <div className="wrap section stack" style={{ gap: 36 }}>
          <div className="between">
            <h2 className="h2">Latest, from everywhere</h2>
            <Link href="/notes" className="link">Everything</Link>
          </div>
          <div className="row" style={{ gap: 32 }}>{latest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ gap: 12 }}>
          <div className="between"><div className="kicker sm" style={{ color: "var(--plum)" }}>Music · Now practising</div><Link href="/music" className="link" style={{ color: "var(--plum)", fontSize: 14 }}>All music</Link></div>
          <div className="row"><NowPractising /></div>
        </div>
      </section>

      <section className="lens-strip">
        <div className="wrap section stack" style={{ gap: 24 }}>
          <div className="between">
            <div className="stack" style={{ gap: 8 }}>
              <div className="kicker sm" style={{ color: "#9DB4D4" }}>Lens · photography and video</div>
              <h2 className="h2" style={{ color: "#F2EDE3" }}>Nairobi, through my lens</h2>
            </div>
            <Link href="/lens" className="link" style={{ color: "#F2EDE3" }}>Full gallery</Link>
          </div>
          <div className="row" style={{ gap: 12 }}>
            <Link href="/lens" className="photo" style={{ flex: "2 1 420px", minHeight: 340, background: LENS.featured.src ? `center/cover url(${LENS.featured.src})` : LENS.featured.tone, color: "#F2EDE3", borderRadius: 4 }}>
              <span className="kicker sm" style={{ color: "#F2EDE3", fontSize: 11 }}>Photo of the week</span>
              <span className="serif" style={{ fontSize: 26 }}>{LENS.featured.title}</span>
              <span style={{ fontSize: 13, opacity: 0.85 }}>{LENS.featured.place}</span>
            </Link>
            <div style={{ flex: "1 1 280px", minWidth: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {LENS.photos.slice(1, 4).map((p) => (
                <Link key={p.title} href="/lens" aria-label={`${p.title}, ${p.place}`} style={{ borderRadius: 4, minHeight: 160, background: p.src ? `center/cover url(${p.src})` : p.tone }} />
              ))}
              <Link href="/lens" style={{ position: "relative", borderRadius: 4, minHeight: 160, background: LENS.film.tone, display: "flex", alignItems: "center", justifyContent: "center", color: "#12110F" }}>
                <span className="lens-playbtn" style={{ width: 48, height: 48 }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
                <span style={{ position: "absolute", left: 10, bottom: 8, fontSize: 12, fontWeight: 600, color: "#F2EDE3" }}>Latest film</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="top-rule">
        <div className="wrap section stack" style={{ gap: 28 }}>
          <div className="between">
            <div className="stack" style={{ gap: 8 }}>
              <div className="kicker sm" style={{ color: "var(--ochre)" }}>Lifestyle</div>
              <h2 className="h2">How I live, in pictures and words</h2>
            </div>
            <Link href="/lifestyle" className="link" style={{ color: "var(--ochre)" }}>All lifestyle</Link>
          </div>
          <PhotoGrid />
        </div>
      </section>

      <section className="signals-band">
        <div className="wrap section row" style={{ gap: 48 }}>
          <div className="stack" style={{ flex: "1 1 320px", minWidth: 0, gap: 16 }}>
            <div className="kicker sm" style={{ color: "var(--teal)" }}>Signals · Emerging issues</div>
            <h2 className="h2">What&apos;s changing, and what I make of it.</h2>
            <p className="muted" style={{ margin: 0, fontSize: 17 }}>Short takes on AI, Kenya, work and the world. Each one says where I stand, and I come back to say if I was wrong.</p>
            <Link href="/signals" className="btn" style={{ alignSelf: "flex-start", background: "var(--teal)", borderColor: "var(--teal)", color: "var(--bg)" }}>All signals</Link>
          </div>
          <div style={{ flex: "2 1 520px", minWidth: 0 }}><SignalRows limit={3} /></div>
        </div>
      </section>

      <section className="night">
        <div className="wrap section stack" style={{ gap: 28 }}>
          <div className="between">
            <div className="stack" style={{ gap: 8 }}>
              <div className="kicker sm">Tech · Research you can play with</div>
              <h2 className="h2">The Lab, the papers, the builds</h2>
            </div>
            <Link href="/tech" className="link">Tech hub</Link>
          </div>
          <div className="grid-auto" style={{ gap: 16 }}>
            <Link href="/lab" className="lab-card" style={{ padding: 22, gap: 6 }}><span className="serif" style={{ fontSize: 26 }}>Place the Task</span><span className="muted" style={{ fontSize: 15 }}>Beat the scheduler on this week&apos;s round.</span></Link>
            <Link href="/work" className="lab-card" style={{ padding: 22, gap: 6 }}><span className="serif" style={{ fontSize: 26 }}>Papers, explained</span><span className="muted" style={{ fontSize: 15 }}>PRISM and Cozaik in plain words.</span></Link>
            <Link href="/fail-log" className="lab-card" style={{ padding: 22, gap: 6 }}><span className="serif" style={{ fontSize: 26 }}>Fail log</span><span className="muted" style={{ fontSize: 15 }}>Packets that dropped, and what I learned.</span></Link>
          </div>
        </div>
      </section>

      <section id="about" className="top-rule">
        <div className="wrap section row" style={{ alignItems: "flex-start", gap: 48 }}>
          <h2 className="h2 grow" style={{ flexBasis: 280, fontSize: 36 }}>Who is writing this</h2>
          <div className="stack" style={{ flex: "2 1 460px", gap: 16 }}>
            <p className="serif" style={{ margin: 0, fontSize: 24, lineHeight: 1.5 }}>
              I&apos;m Allan. By day I research distributed systems and reinforcement learning. The rest of the time I&apos;m in the gym, learning songs on the guitar, out with the camera around Nairobi and paying attention to what&apos;s changing. This is where all of it gets written down.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
              <Link href="/now" className="link">Now</Link>
              <Link href="/now#uses" className="link">Uses</Link>
              <Link href="/now#shelf" className="link">Shelf</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="subscribe" className="subscribe">
        <div className="wrap">
          <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 className="h2">Get only the channels you want.</h2>
            <p style={{ margin: 0, opacity: 0.9 }}>Here for the photos? You don&apos;t have to read about Kubernetes. Pick yours.</p>
          </div>
          <SubscribeForm />
        </div>
      </section>
    </>
  );
}
