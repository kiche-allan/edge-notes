"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DownloadIcon, MicIcon } from "./Icons";
import type { TocItem } from "@/lib/toc";

type Body = { title: string; dek: string; html: string };
type Props = {
  slug: string;
  channelHref: string;
  path: string;
  kicker: string;
  date: string;
  readMinutes: number;
  en: Body;
  sw?: Body;
  hops: { place: string; what: string }[];
  cover?: { src: string; srcSet?: string; alt: string; credit: string };
  source?: { title: string; author: string; url: string };
  toc: { en: TocItem[]; sw?: TocItem[] };
  related: { href: string; title: string; meta: string; img?: string }[];
  seriesBox?: { title: string; stops: { href: string; title: string; part: number; current: boolean }[] };
  color: string;
};

const T = {
  en: { onPage: "On this page", more: "Read next", series: "Series", part: "Part", share: "Share on WhatsApp", read: "min read", save: "Save for offline", saved: "Saved for offline", ask: "Ask about this post", show: "Show margin notes", hide: "Hide margin notes", trace: "Packet trace for this note", you: "You", from: "ms from Nairobi", readers: "Read" },
  sw: { onPage: "Katika ukurasa huu", more: "Soma inayofuata", series: "Mfululizo", part: "Sehemu", share: "Shiriki kwenye WhatsApp", read: "dakika za kusoma", save: "Hifadhi kwa nje ya mtandao", saved: "Imehifadhiwa nje ya mtandao", ask: "Uliza kuhusu makala hii", show: "Onyesha maoni", hide: "Ficha maoni", trace: "Njia ya pakiti ya makala hii", you: "Wewe", from: "ms kutoka Nairobi", readers: "Imesomwa" },
};

export default function PostReader({ slug, channelHref, path, kicker, date, readMinutes, en, sw, hops, cover, source, toc, related, seriesBox, color }: Props) {
  const [lang, setLang] = useState<"en" | "sw">("en");
  const [saved, setSaved] = useState(false);
  const [ping, setPing] = useState<number | null>(null);
  const articleRef = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const body = lang === "sw" && sw ? sw : en;
  const items = (lang === "sw" && toc.sw) || toc.en;
  const showToc = items.length >= 3;
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Reading progress line and the highlighted heading in "On this page".
  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1))));
      let cur: string | null = null;
      el.querySelectorAll<HTMLElement>("h2[id], h3[id]").forEach((h) => { if (h.getBoundingClientRect().top < 140) cur = h.id; });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [lang]);

  const relatedList = (
    <ul className="rail-related">
      {related.map((r) => (
        <li key={r.href}>
          <Link href={r.href}>
            {r.img ? <img src={r.img} alt="" loading="lazy" decoding="async" width={64} height={48} /> : <span className="rail-thumb" />}
            <span><span className="serif">{r.title}</span><span className="dim">{r.meta}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );

  useEffect(() => {
    // ?lang=sw is read here, in the browser, so the page itself can stay static.
    if (sw && new URLSearchParams(location.search).get("lang") === "sw") setLang("sw");
    // Round trip to the server in Nairobi-time: the reader's own "hop".
    const start = performance.now();
    fetch("/api/health", { cache: "no-store" }).then(() => setPing(Math.round(performance.now() - start))).catch(() => {});
    if ("caches" in window) caches.open("edge-notes-pages").then((c) => c.match(location.pathname)).then((hit) => setSaved(Boolean(hit))).catch(() => {});
  }, []);

  async function saveOffline() {
    if (!("caches" in window)) return;
    const cache = await caches.open("edge-notes-pages");
    await cache.add(location.pathname);
    setSaved(true);
  }

  return (
    <>
      <div className="read-progress" style={{ transform: `scaleX(${progress})`, background: color }} aria-hidden="true" />
      <section className="wrap article-head">
        <div className="between">
          <Link href={channelHref} className="kicker">{kicker}</Link>
          {sw && (
            <div role="group" aria-label="Language" style={{ display: "inline-flex", gap: 4, border: "1.5px solid var(--rule)", borderRadius: 999, padding: 3 }}>
              <button type="button" className="btn sm" style={{ border: 0, minHeight: 38 }} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" className="btn sm" style={{ border: 0, minHeight: 38 }} aria-pressed={lang === "sw"} onClick={() => setLang("sw")}>SW</button>
            </div>
          )}
        </div>
        <h1 lang={lang}>{body.title}</h1>
        <div className="meta-row">
          <span style={{ marginRight: 8 }}>Allan · {date} · {readMinutes} {t.read}</span>
          <button type="button" className="btn sm soft" onClick={saveOffline} disabled={saved}><DownloadIcon />{saved ? t.saved : t.save}</button>
          <Link href={`/ask?q=${encodeURIComponent(en.title.split(":")[0])}`} className="btn sm soft"><MicIcon />{t.ask}</Link>
        </div>
      </section>

      <section className="wrap article-grid">
        <div className="article-col">
        {cover && (
          <figure className="post-cover">
            <img src={cover.src} srcSet={cover.srcSet} sizes="(max-width: 760px) 100vw, 720px" alt={cover.alt} fetchPriority="high" decoding="async" width={1600} height={900} />
            <figcaption><a href="https://unsplash.com/?utm_source=edge_notes&utm_medium=referral" target="_blank" rel="noreferrer">{cover.credit}</a></figcaption>
          </figure>
        )}
        {source && (
          <aside className="source-box">
            <span className="kicker sm">Based on</span>
            <a href={source.url} target="_blank" rel="noreferrer" className="serif">{source.title}</a>
            <span className="dim">{source.author}. My summary in my own words; read the original for the full detail.</span>
          </aside>
        )}
        <div ref={articleRef} className="prose" lang={lang} dangerouslySetInnerHTML={{ __html: body.html }} />
        {related.length > 0 && (
          <section className="related-mobile" aria-label={t.more}>
            <div className="kicker sm">{t.more}</div>
            {relatedList}
          </section>
        )}
        </div>

        {/* Desktop only: a sticky reading guide. Hidden on phones and tablets. */}
        <aside className="post-rail" aria-label={t.onPage}>
          <div className="post-rail-inner">
            {showToc && (
              <nav className="rail-block" aria-label={t.onPage}>
                <div className="kicker sm">{t.onPage}</div>
                <ol className="rail-toc">
                  {items.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "sub" : undefined}>
                      <a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined} style={active === h.id ? { borderColor: color } : undefined}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {seriesBox && (
              <div className="rail-block">
                <div className="kicker sm">{t.series} · {seriesBox.title}</div>
                <ol className="rail-toc">
                  {seriesBox.stops.map((s) => (
                    <li key={s.href}><Link href={s.href} aria-current={s.current ? "page" : undefined} style={s.current ? { borderColor: color } : undefined}>{t.part} {s.part}: {s.title}</Link></li>
                  ))}
                </ol>
              </div>
            )}
            {related.length > 0 && (
              <div className="rail-block">
                <div className="kicker sm">{t.more}</div>
                {relatedList}
              </div>
            )}
            <div className="rail-block rail-actions">
              <Link href={`/ask?q=${encodeURIComponent(en.title.split(":")[0])}`} className="btn sm soft"><MicIcon />{t.ask}</Link>
              <a className="btn sm soft" href={`https://wa.me/?text=${encodeURIComponent(`${body.title} https://edge-notes.vercel.app${path}`)}`} target="_blank" rel="noreferrer">{t.share}</a>
            </div>
          </div>
        </aside>
      </section>

      <section className="wrap" style={{ paddingBottom: 64 }}>
        <div className="trace">
          <div className="between">
            <div className="kicker sm">{t.trace}</div>
            <div className="dim" style={{ fontSize: 13 }}>traceroute edge-notes{path}</div>
          </div>
          <ol className="hops">
            {[...hops, { place: t.you, what: ping === null ? "…" : `${ping} ${t.from}`, you: true }].map((h, i) => (
              <li key={i}>
                <div className="hop-line"><i className={"you" in h ? "open" : undefined} /><b /></div>
                <div className="dim" style={{ fontSize: 12 }}>Hop {i + 1}</div>
                <div className="serif" style={{ fontSize: 22, lineHeight: 1.2 }}>{h.place}</div>
                <div className="dim" style={{ fontSize: 14 }}>{h.what}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
