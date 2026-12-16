import Link from "next/link";
import { credit, PHOTOS, photoSrcSet, photoUrl, UNSPLASH } from "@/lib/photos";
import { PostRow } from "./PostCard";
import SubscribeForm from "./SubscribeForm";
import TopicFilter from "./TopicFilter";
import { getPosts, laneOf, type Lane } from "@/lib/posts";
import { SECTION_META } from "@/lib/site";

/** Hero, the section's own module (children), its posts and a one-channel subscribe band. */
export default function SectionPage({ lane, children }: { lane: Lane; children?: React.ReactNode }) {
  const meta = SECTION_META[lane];
  const l = laneOf(lane);
  const posts = getPosts().filter((p) => p.lane === lane);
  const style = { "--sec": l.color } as React.CSSProperties;
  return (
    <div style={style}>
      <section className="sec-hero">
        <div className="wrap sec-hero-grid" style={{ padding: "56px 32px 48px" }}>
          <div className="stack">
          <div className="kicker" style={{ color: "var(--sec)", display: "inline-flex", alignItems: "center", gap: 10 }}><span className="dot" style={{ background: "var(--sec)", width: 10, height: 10 }} />{meta.kicker}</div>
          <h1 className="display" style={{ maxWidth: 900 }}>{meta.headline}</h1>
          <p className="lede" style={{ maxWidth: 620 }}>{meta.lede}</p>
          <TopicFilter lane={lane} label={l.label} topics={meta.topics} />
          </div>
          {meta.photo && (
            <figure style={{ margin: 0 }}>
              <img className="sec-hero-img" src={photoUrl(meta.photo, 1000)} srcSet={photoSrcSet(meta.photo, [480, 720, 1000])} sizes="(max-width: 900px) 100vw, 460px" alt={PHOTOS[meta.photo].alt} fetchPriority="high" decoding="async" />
              <figcaption className="photo-credit"><a href={UNSPLASH} target="_blank" rel="noreferrer">{credit(meta.photo)}</a></figcaption>
            </figure>
          )}
        </div>
      </section>

      <div data-sec-module>{children}</div>

      <section className="wrap" style={{ padding: "64px 32px" }}>
        <div className="between" style={{ paddingBottom: 12 }}>
          <h2 id="sec-list-title" className="h2" style={{ fontSize: 40 }}>Latest in {l.label}</h2>
          <Link href="/notes" className="link">Everything</Link>
        </div>
        {posts.map((p) => <div key={p.slug} data-topics={JSON.stringify(p.topics)}><PostRow post={p} showTopic /></div>)}
        <p id="sec-list-empty" hidden={posts.length > 0} className="muted" style={{ padding: "24px 0", borderTop: "1px solid var(--rule)" }}>Nothing here yet. The first one is on its way.</p>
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
