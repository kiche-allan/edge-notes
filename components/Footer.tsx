import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>Edge Notes · Nairobi, Kenya</span>
        <nav aria-label="Footer">
          <Link href="/notes">Everything</Link>
          <Link href="/tech">Tech</Link>
          <Link href="/health">Health</Link>
          <Link href="/music">Music</Link>
          <Link href="/lens">Lens</Link>
          <Link href="/books">Books</Link>
          <Link href="/lifestyle">Lifestyle</Link>
          <Link href="/signals">Signals</Link>
          <Link href="/fail-log">Fail log</Link>
          <Link href="/ussd">USSD</Link>
          <Link href="/now#uses">Uses</Link>
          <a href="/rss.xml">RSS</a><a href="https://unsplash.com/?utm_source=edge_notes&utm_medium=referral" target="_blank" rel="noreferrer">Photos: Unsplash</a>
        </nav>
      </div>
    </footer>
  );
}
