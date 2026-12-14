import type { Metadata } from "next";
import Link from "next/link";
import { Cover, stars } from "@/components/BookCover";
import { Shelf } from "@/components/sections/Books";
import SubscribeForm from "@/components/SubscribeForm";
import { BOOKS, SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Books", description: SECTION_META.books.lede };

export default function BooksPage() {
  const meta = SECTION_META.books;
  const now = BOOKS.shelf.find((b) => b.id === BOOKS.nowReading.id)!;
  const pct = Math.round((BOOKS.nowReading.chapter / BOOKS.nowReading.chapters) * 100);
  const fb = BOOKS.shelf.find((b) => b.id === BOOKS.featured)!;
  const reviews = BOOKS.shelf.filter((b) => b.review && b.id !== fb.id);
  return (
    <div style={{ "--sec": "var(--books)" } as React.CSSProperties}>
      <section className="books-hero">
        <div className="wrap sec-hero-grid" style={{ padding: "56px 32px 48px" }}>
          <div className="stack">
            <div className="kicker" style={{ color: "var(--books)", display: "inline-flex", alignItems: "center", gap: 10 }}><span className="dot" style={{ background: "var(--books)", width: 10, height: 10 }} />{meta.kicker}</div>
            <h1 className="display" style={{ maxWidth: 900 }}>{meta.headline}</h1>
            <p className="lede" style={{ maxWidth: 560 }}>{meta.lede}</p>
          </div>
          <div className="now-reading">
            <Cover b={now} size="lg" />
            <div className="stack" style={{ gap: 10, minWidth: 0 }}>
              <span className="kicker sm" style={{ color: "var(--books)" }}>Now reading</span>
              <span className="serif" style={{ fontSize: 26, lineHeight: 1.2 }}>{now.title}</span>
              <span className="dim" style={{ fontSize: 14 }}>{now.author} · chapter {BOOKS.nowReading.chapter} of {BOOKS.nowReading.chapters}</span>
              <span className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Reading progress"><span style={{ width: `${pct}%` }} /></span>
              <span className="muted" style={{ fontSize: 14 }}>{BOOKS.nowReading.note}</span>
              {BOOKS.nowReading.notes && <Link href={`/books/${BOOKS.nowReading.notes}`} className="link" style={{ fontSize: 14, color: "var(--books)" }}>Read my chapter 4 notes</Link>}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ padding: "56px 32px 24px" }}>
        <Shelf books={BOOKS.shelf} />
        <p className="dim" style={{ fontSize: 14, marginTop: 12 }}>{BOOKS.shelf.length} books on the shelf · {BOOKS.yearCount} read this year</p>
      </section>

      <section className="wrap" style={{ padding: "40px 32px 64px" }}>
        <article className="review-card">
          <div className="stack" style={{ gap: 14 }}>
            <Cover b={fb} size="lg" />
            <span className="book-stars" style={{ fontSize: 26 }} aria-label={`${fb.rating} out of 5`}>{stars(fb.rating)}</span>
            <span className="dim" style={{ fontSize: 14 }}>Read in {fb.read} · {fb.pages} pages</span>
          </div>
          <div className="stack" style={{ gap: 20, minWidth: 0 }}>
            <span className="kicker sm" style={{ color: "var(--books)" }}>Review · {fb.tag}</span>
            <h2 className="h2" style={{ fontSize: 38, lineHeight: 1.15 }}>{fb.headline}</h2>
            <blockquote className="verdict">The verdict: {fb.verdict}</blockquote>
            <div className="review-trio">
              <div><strong style={{ color: "var(--green)" }}>What stuck</strong><span>{fb.stuck}</span></div>
              <div><strong style={{ color: "var(--accent)" }}>Push back</strong><span>{fb.pushBack}</span></div>
              <div><strong style={{ color: "var(--teal)" }}>Read it if</strong><span>{fb.readIf}</span></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <Link href={`/books/${fb.review}`} className="tuner-go">Read the full review</Link>
              {fb.pairs && <span className="dim" style={{ fontSize: 14 }}>Pairs well with: {fb.pairs}</span>}
            </div>
          </div>
        </article>
      </section>

      <section className="top-rule">
        <div className="wrap" style={{ padding: "56px 32px 72px" }}>
          <h2 className="h2" style={{ fontSize: 36, marginBottom: 12 }}>Recent reviews</h2>
          {reviews.map((b) => (
            <Link key={b.id} href={`/books/${b.review}`} className="review-row">
              <Cover b={b} size="sm" />
              <span style={{ minWidth: 0 }}><span className="serif" style={{ display: "block", fontSize: 23, lineHeight: 1.25 }}>{b.headline}</span><span className="dim" style={{ fontSize: 14 }}>{b.title} · {b.author}</span></span>
              <span className="book-stars" aria-label={b.rating ? `${b.rating} out of 5` : undefined}>{stars(b.rating)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="subscribe" className="subscribe" style={{ background: "var(--books)" }}>
        <div className="wrap">
          <h2 className="h2" style={{ flex: "1 1 360px", fontSize: 36 }}>New reviews in your inbox, a book at a time.</h2>
          <SubscribeForm id="email-books" channels={["books"]} label="Subscribe to Books" />
        </div>
      </section>
    </div>
  );
}
