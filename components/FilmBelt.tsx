"use client";
import Link from "next/link";
import type { Photo, Video } from "@/lib/site";

type BeltItem =
  | { kind: "photo"; key: string; p: Photo; index: number; badge?: string }
  | { kind: "video"; key: string; v: Video };

// The endless film belt: photos and clips drift sideways in a loop.
// Hover or keyboard focus pauses it; "reduce motion" turns it into a plain scroller.
export default function FilmBelt({ featured, photos, videos, onPhoto, onVideo, href }: { featured: Photo; photos: Photo[]; videos: Video[]; onPhoto?: (i: number) => void; onVideo?: (v: Video) => void; href?: string }) {
  const stills: BeltItem[] = [{ kind: "photo", key: "featured", p: featured, index: -1, badge: "Photo of the week" }, ...photos.map((p, i) => ({ kind: "photo" as const, key: `p${i}`, p, index: i }))];
  const clips: BeltItem[] = videos.map((v, i) => ({ kind: "video" as const, key: `v${i}`, v }));
  // One clip after every two photos, so the belt reads as a mix.
  const items: BeltItem[] = [];
  stills.forEach((s, i) => { items.push(s); if (i % 2 === 1 && clips.length) items.push(clips.shift()!); });
  items.push(...clips);

  const tile = (it: BeltItem, copy: boolean) => {
    const common = { tabIndex: copy ? -1 : 0, "aria-hidden": copy || undefined } as const;
    if (href) {
      const label = it.kind === "photo" ? it.p.title : it.v.title;
      return (
        <Link key={(copy ? "c" : "") + it.key} href={href} className="belt-tile" style={it.kind === "photo" ? { aspectRatio: it.p.ratio } : { aspectRatio: "16 / 9", background: it.v.tone }} aria-label={copy ? undefined : `${label}, in the Lens gallery`} {...common}>
          {it.kind === "photo" && it.p.src && <img src={it.p.src} alt="" loading="lazy" />}
          {it.kind === "photo" && it.badge && <span className="lens-badge" style={{ top: 12, bottom: "auto" }}>{it.badge}</span>}
          {it.kind === "video" && <span className="belt-rec"><span className="belt-dot" />{it.v.length}</span>}
          <span className="belt-cap">{label}</span>
        </Link>
      );
    }
    if (it.kind === "photo") {
      return (
        <button key={(copy ? "c" : "") + it.key} type="button" className="belt-tile" style={{ aspectRatio: it.p.ratio }} onClick={() => onPhoto?.(it.index)} aria-label={copy ? undefined : `Open ${it.p.title}`} {...common}>
          {it.p.src && <img src={it.p.src} alt="" loading="lazy" />}
          {it.badge && <span className="lens-badge" style={{ top: 12, bottom: "auto" }}>{it.badge}</span>}
          <span className="belt-cap">{it.p.title}</span>
        </button>
      );
    }
    return (
      <button key={(copy ? "c" : "") + it.key} type="button" className="belt-tile" style={{ aspectRatio: "16 / 9", background: it.v.tone }} onClick={() => onVideo?.(it.v)} aria-label={copy ? undefined : `Play ${it.v.title}`} {...common}>
        {it.v.clip && <video src={it.v.clip} muted loop autoPlay playsInline preload="metadata" />}
        <span className="belt-rec"><span className="belt-dot" />{it.v.length}</span>
        <span className="belt-cap">{it.v.title}</span>
      </button>
    );
  };

  return (
    <section className="belt-wrap" aria-label="The reel: photos and clips">
      <div className="wrap between belt-meta"><span>The reel · {items.length} frames</span><span>Hover to pause · tap to open</span></div>
      <div className="belt-perf" aria-hidden="true" />
      <div className="belt-view">
        <div className="belt">
          {items.map((it) => tile(it, false))}
          {items.map((it) => tile(it, true))}
        </div>
      </div>
      <div className="belt-perf" aria-hidden="true" />
    </section>
  );
}
