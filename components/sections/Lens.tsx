"use client";
import { useCallback, useEffect, useState } from "react";
import type { Photo, Video } from "@/lib/site";

type Props = {
  featured: Photo;
  photos: Photo[];
  collections: { title: string; meta: string; tones: string[] }[];
  film: Video;
  videos: Video[];
  shorts: Video[];
  gear: { k: string; v: string }[];
  spots: string[];
};

function Frame({ p, label }: { p: Photo; label?: string }) {
  return (
    <span className="lens-frame" style={{ aspectRatio: p.ratio, background: p.src ? "#0C0B0A" : p.tone }}>
      {p.src && <img src={p.src} alt={`${p.title}, ${p.place}`} loading="lazy" />}
      {label && <span className="lens-badge">{label}</span>}
    </span>
  );
}

function VideoTile({ v, big = false, vertical = false }: { v: Video; big?: boolean; vertical?: boolean }) {
  const [playing, setPlaying] = useState(false);
  if (playing && v.youtube) {
    return (
      <span className="lens-frame" style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9" }}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      </span>
    );
  }
  return (
    <button type="button" className="lens-frame lens-play" style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9", background: v.tone }} onClick={() => setPlaying(true)} disabled={!v.youtube} aria-label={v.youtube ? `Play ${v.title}` : `${v.title} (coming soon)`}>
      <span className={big ? "lens-playbtn big" : "lens-playbtn"} aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
      <span className="lens-len">{v.length}</span>
    </button>
  );
}

type BeltItem =
  | { kind: "photo"; key: string; p: Photo; index: number; badge?: string }
  | { kind: "video"; key: string; v: Video };

// The endless film belt: photos and clips drift sideways in a loop.
// Hover or keyboard focus pauses it; "reduce motion" turns it into a plain scroller.
function FilmBelt({ featured, photos, videos, onPhoto, onVideo }: { featured: Photo; photos: Photo[]; videos: Video[]; onPhoto: (i: number) => void; onVideo: (v: Video) => void }) {
  const stills: BeltItem[] = [{ kind: "photo", key: "featured", p: featured, index: -1, badge: "Photo of the week" }, ...photos.map((p, i) => ({ kind: "photo" as const, key: `p${i}`, p, index: i }))];
  const clips: BeltItem[] = videos.map((v, i) => ({ kind: "video" as const, key: `v${i}`, v }));
  // One clip after every two photos, so the belt reads as a mix.
  const items: BeltItem[] = [];
  stills.forEach((s, i) => { items.push(s); if (i % 2 === 1 && clips.length) items.push(clips.shift()!); });
  items.push(...clips);

  const tile = (it: BeltItem, copy: boolean) => {
    const common = { tabIndex: copy ? -1 : 0, "aria-hidden": copy || undefined } as const;
    if (it.kind === "photo") {
      return (
        <button key={(copy ? "c" : "") + it.key} type="button" className="belt-tile" style={{ aspectRatio: it.p.ratio }} onClick={() => onPhoto(it.index)} aria-label={copy ? undefined : `Open ${it.p.title}`} {...common}>
          {it.p.src && <img src={it.p.src} alt="" loading="lazy" />}
          {it.badge && <span className="lens-badge" style={{ top: 12, bottom: "auto" }}>{it.badge}</span>}
          <span className="belt-cap">{it.p.title}</span>
        </button>
      );
    }
    return (
      <button key={(copy ? "c" : "") + it.key} type="button" className="belt-tile" style={{ aspectRatio: "16 / 9", background: it.v.tone }} onClick={() => onVideo(it.v)} aria-label={copy ? undefined : `Play ${it.v.title}`} {...common}>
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

export default function LensGallery(props: Props) {
  const { featured, photos, collections, film, videos, shorts, gear, spots } = props;
  const [show, setShow] = useState<"all" | "photos" | "videos">("all");
  const [tag, setTag] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null); // -1 = featured
  const [vid, setVid] = useState<Video | null>(null);
  const list = tag ? photos.filter((p) => p.tag === tag) : photos;
  const current = open === -1 ? featured : open !== null ? list[open] : null;

  const step = useCallback((d: number) => setOpen((i) => (i === null || i < 0 ? 0 : (i + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  useEffect(() => {
    if (!vid) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setVid(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [vid]);

  return (
    <>
      <section className="wrap" style={{ padding: "8px 32px 32px", display: "flex", flexWrap: "wrap", gap: 8 }} role="group" aria-label="Show">
        {(["all", "photos", "videos"] as const).map((k) => (
          <button key={k} type="button" className="lens-chip" aria-pressed={show === k} onClick={() => setShow(k)}>{k[0].toUpperCase() + k.slice(1)}</button>
        ))}
        <span style={{ width: 1, background: "#2E2A24", margin: "0 6px" }} />
        {["Nature", "Wildlife", "City", "Landscape"].map((t) => (
          <button key={t} type="button" className="lens-chip soft" aria-pressed={tag === t} onClick={() => { setTag(tag === t ? null : t); setShow("photos"); }}>{t}</button>
        ))}
      </section>

      {show === "all" && !tag && (
        <FilmBelt featured={featured} photos={photos} videos={[film, ...videos, ...shorts]} onPhoto={setOpen} onVideo={setVid} />
      )}

      {show !== "videos" && (
        <>
          <section className="wrap stack" style={{ paddingBottom: 64 }}>
            <div className="between">
              <h2 className="h2" style={{ fontSize: 40 }}>{tag ?? "Photos"}</h2>
              <span className="lens-dim" style={{ fontSize: 14 }}>Tap a photo to see it full size, with the camera settings.</span>
            </div>
            <div className="lens-grid">
              {list.map((p, i) => (
                <button key={p.title + i} type="button" className="lens-open" onClick={() => setOpen(i)}>
                  <Frame p={p} label={p.tag} />
                  <span className="serif" style={{ display: "block", paddingTop: 8, fontSize: 19 }}>{p.title}</span>
                  <span className="lens-dim" style={{ fontSize: 13 }}>{p.place}</span>
                </button>
              ))}
            </div>
          </section>
          {!tag && (
            <section className="lens-rule">
              <div className="wrap stack" style={{ padding: "56px 32px" }}>
                <h2 className="h2" style={{ fontSize: 36 }}>Collections</h2>
                <div className="grid-auto" style={{ gap: 16 }}>
                  {collections.map((c) => (
                    <div key={c.title} className="stack" style={{ gap: 10 }}>
                      <span className="lens-collage"><span style={{ background: c.tones[0], gridRow: "span 2" }} /><span style={{ background: c.tones[1] }} /><span style={{ background: c.tones[2] }} /></span>
                      <span className="serif" style={{ fontSize: 22 }}>{c.title}</span>
                      <span className="lens-dim" style={{ fontSize: 13 }}>{c.meta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {show !== "photos" && (
        <section className="lens-rule" style={{ background: "#0C0B0A" }}>
          <div className="wrap stack" style={{ padding: "56px 32px 64px", gap: 24 }}>
            <div className="between">
              <h2 className="h2" style={{ fontSize: 40 }}>Videos</h2>
              <span className="lens-dim" style={{ fontSize: 14 }}>Short films and clips. Hosted on YouTube, played right here.</span>
            </div>
            <div className="row" style={{ gap: 20 }}>
              <div className="stack" style={{ flex: "2 1 520px", minWidth: 0, gap: 10 }}>
                <VideoTile v={film} big />
                <span className="serif" style={{ fontSize: 28 }}>{film.title}</span>
                <span className="lens-dim" style={{ fontSize: 14 }}>{film.place} · {film.date}</span>
              </div>
              <div className="stack" style={{ flex: "1 1 280px", minWidth: 0, gap: 14 }}>
                {videos.map((v) => (
                  <div key={v.title} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <span style={{ flex: "none", width: 150 }}><VideoTile v={v} /></span>
                    <span style={{ minWidth: 0 }}><span className="serif" style={{ display: "block", fontSize: 19, lineHeight: 1.25 }}>{v.title}</span><span className="lens-dim" style={{ fontSize: 13 }}>{v.place} · {v.date}</span></span>
                  </div>
                ))}
              </div>
            </div>
            <div className="stack" style={{ gap: 14, paddingTop: 12 }}>
              <div className="kicker sm" style={{ color: "var(--lens-glow)" }}>Shorts</div>
              <div className="lens-shorts">
                {shorts.map((s) => (
                  <div key={s.title} className="stack" style={{ flex: "none", width: 160, gap: 8 }}>
                    <VideoTile v={s} vertical />
                    <span style={{ fontSize: 14, lineHeight: 1.3 }}>{s.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="lens-rule">
        <div className="wrap row" style={{ padding: "56px 32px", gap: 24 }}>
          <div className="lens-box stack" style={{ flex: "1 1 320px", gap: 10 }}>
            <div className="kicker sm" style={{ color: "var(--lens-glow)" }}>In the bag</div>
            {gear.map((g) => <span key={g.k}><strong>{g.k}:</strong> {g.v}</span>)}
          </div>
          <div className="lens-box stack" style={{ flex: "2 1 460px", gap: 10 }}>
            <div className="kicker sm" style={{ color: "var(--lens-glow)" }}>Where I shoot</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{spots.map((s) => <span key={s} className="lens-chip soft" style={{ cursor: "default" }}>{s}</span>)}</div>
          </div>
        </div>
      </section>

      {vid && (
        <div className="lens-lightbox" role="dialog" aria-modal="true" aria-label={vid.title} onClick={(e) => e.target === e.currentTarget && setVid(null)}>
          <div className="between" style={{ width: "min(1000px, 100%)" }}>
            <span className="lens-dim" style={{ fontSize: 13 }}>Video · {vid.length}</span>
            <button type="button" className="lens-round" onClick={() => setVid(null)} aria-label="Close">✕</button>
          </div>
          <span className="lens-frame" style={{ width: "min(1000px, 100%)", aspectRatio: "16 / 9", background: vid.tone }}>
            {vid.youtube ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${vid.youtube}?autoplay=1`} title={vid.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : vid.clip ? (
              <video src={vid.clip} autoPlay controls playsInline />
            ) : (
              <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>Film coming soon</span>
            )}
          </span>
          <div style={{ width: "min(1000px, 100%)" }}>
            <span className="serif" style={{ fontSize: 26, display: "block" }}>{vid.title}</span>
            <span className="lens-dim">{vid.place} · {vid.date}</span>
          </div>
        </div>
      )}

      {current && (
        <div className="lens-lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="between" style={{ width: "min(1000px, 100%)" }}>
            <span className="lens-dim" style={{ fontSize: 13 }}>{open === -1 ? "Photo of the week" : `${(open ?? 0) + 1} of ${list.length}`}</span>
            <button type="button" className="lens-round" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          </div>
          <div style={{ width: "min(1000px, 100%)", display: "flex", alignItems: "center", gap: 12 }}>
            {open !== -1 && <button type="button" className="lens-round" onClick={() => step(-1)} aria-label="Previous photo">‹</button>}
            <div style={{ flex: 1, maxHeight: "70vh", display: "flex", justifyContent: "center" }}>
              <span className="lens-frame" style={{ aspectRatio: current.ratio, background: current.src ? "#0C0B0A" : current.tone, maxHeight: "70vh", width: "100%", maxWidth: `calc(70vh * (${current.ratio.replace("/", "/")}))` }}>
                {current.src && <img src={current.src} alt={`${current.title}, ${current.place}`} />}
              </span>
            </div>
            {open !== -1 && <button type="button" className="lens-round" onClick={() => step(1)} aria-label="Next photo">›</button>}
          </div>
          <div className="between" style={{ width: "min(1000px, 100%)" }}>
            <span><span className="serif" style={{ fontSize: 26, display: "block" }}>{current.title}</span><span className="lens-dim">{current.place} · {current.date}</span></span>
            <span className="lens-dim" style={{ fontSize: 13, alignSelf: "flex-end", textAlign: "right" }}>{current.exif}{current.credit && <><br /><a href="https://unsplash.com/?utm_source=edge_notes&utm_medium=referral" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>{current.credit}</a></>}</span>
          </div>
        </div>
      )}
    </>
  );
}
