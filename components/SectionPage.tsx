import Link from "next/link";
import { credit, PHOTOS, photoUrl, UNSPLASH } from "@/lib/photos";
import { PostRow } from "./PostCard";
import SubscribeForm from "./SubscribeForm";
import { getPosts, laneOf, type Lane } from "@/lib/posts";
import { SECTION_META } from "@/lib/site";

/** Hero, the section's own module (children), its posts and a one-channel subscribe band. */
export default function SectionPage({ lane, topic, children }: { lane: Lane; topic?: string; children?: React.ReactNode }) {
  const meta = SECTION_META[lane];
  const l = laneOf(lane);
  const posts = getPosts().filter((p) => p.lane === lane && (!topic || p.topics.includes(topic)));
  const style = { "--sec": l.color } as React.CSSProperties;
  return (
    <div style={style}>
      <section className="sec-hero">
        <div className="wrap sec-hero-grid" style={{ padding: "56px 32px 48px" }}>
          <div className="stack">
          <div className="kicker" style={{ color: "var(--sec)", display: "inline-flex", alignItems: "center", gap: 10 }}><span className="dot" style={{ background: "var(--sec)", width: 10, height: 10 }} />{meta.kicker}</div>
          <h1 className="display" style={{ maxWidth: 900 }}>{meta.headline}</h1>
          <p className="lede" style={{ maxWidth: 620 }}>{meta.lede}</p>
          <nav aria-label={`${l.label} topics`} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Link href={`/${lane}`} className="sec-chip" aria-pressed={!topic}>All</Link>
            {meta.topics.map((t) => (
              <Link key={t} href={`/${lane}?topic=${encodeURIComponent(t)}`} className="sec-chip" aria-pressed={topic === t}>{t}</Link>
            ))}
          </nav>
          </div>
          {meta.photo && (
            <figure style={{ margin: 0 }}>
              <img className="sec-hero-img" src={photoUrl(meta.photo, 1000)} alt={PHOTOS[meta.photo].alt} />
              <figcaption className="photo-credit"><a href={UNSPLASH} target="_blank" rel="noreferrer">{credit(meta.photo)}</a></figcaption>
            </figure>
          )}
        </div>
      </section>

      {!topic && children}

      <section className="wrap" style={{ padding: "64px 32px" }}>
        <div className="between" style={{ paddingBottom: 12 }}>
          <h2 className="h2" style={{ fontSize: 40 }}>{topic ? `${topic} in ${l.label}` : `Latest in ${l.label}`}</h2>
          <Link href="/notes" className="link">Everything</Link>
        </div>
        {posts.length ? posts.map((p) => <PostRow key={p.slug} post={p} showTopic />) : (
          <p className="muted" style={{ padding: "24px 0", borderTop: "1px solid var(--rule)" }}>The first {l.label.toLowerCase()} post is on its way.</p>
        )}
      </section>

      <section id="subscribe" className="subscribe" style={{ background: "var(--sec)" }}>
        <div className="wrap">
          <h2 className="h2" style={{ flex: "1 1 360px", fontSize: 38 }}>Only {l.label}, straight to your inbox.</h2>
          <SubscribeForm id={`email-${lane}`} channels={[lane]} label={`Subscribe to ${l.label}`} />
        </div>
      </section>
    </div>
  );
}
