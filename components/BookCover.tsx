import type { Book } from "@/lib/site";

export const stars = (n?: number) => (n ? "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n) : "");

export function Cover({ b, size = "md" }: { b: Pick<Book, "title" | "author" | "color" | "ink">; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`book-cover ${size}`} style={{ background: b.color, color: b.ink }} aria-hidden="true">
      <span className="t">{b.title}</span>
      <span className="a">{b.author}</span>
    </span>
  );
}

