"use client";
import Link from "next/link";
import { useState } from "react";
import type { Book } from "@/lib/site";
import { Cover, stars } from "@/components/BookCover";

const STATUS_COLOR: Record<Book["status"], string> = { Reading: "var(--books)", Finished: "var(--green)", "Up next": "var(--muted2)" };
export function Shelf({ books }: { books: Book[] }) {
  const [f, setF] = useState<"All" | Book["tag"]>("All");
  const list = books.filter((b) => f === "All" || b.tag === f);
  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="between">
        <h2 className="h2" style={{ fontSize: 40 }}>The shelf</h2>
        <div role="group" aria-label="Filter books" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(["All", "Psychology", "Habits", "Philosophy"] as const).map((t) => (
            <button key={t} type="button" className="book-chip" aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div className="book-shelf">
        {list.map((b) => {
          const inner = (
            <>
              <Cover b={b} />
              <span className="between" style={{ fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: STATUS_COLOR[b.status] }}>{b.status}</span>
                <span className="book-stars" aria-label={b.rating ? `${b.rating} out of 5` : undefined}>{stars(b.rating)}</span>
              </span>
            </>
          );
          return b.review
            ? <Link key={b.id} href={`/notes/${b.review}`} className="book" aria-label={`${b.title} by ${b.author}: read the review`}>{inner}</Link>
            : <div key={b.id} className="book" aria-label={`${b.title} by ${b.author}, ${b.status.toLowerCase()}`}>{inner}</div>;
        })}
      </div>
      <p className="dim" style={{ fontSize: 13, margin: 0 }}>Covers are drawn from each book&apos;s title and author. Tap a finished book for its review.</p>
    </div>
  );
}
