"use client";
import { useEffect, useState } from "react";

/**
 * Topic chips for a channel page. Filtering happens in the browser so the page
 * itself stays static (served from the CDN). ?topic=X links still work.
 */
export default function TopicFilter({ lane, label, topics }: { lane: string; label: string; topics: string[] }) {
  const [topic, setTopic] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setTopic(new URLSearchParams(location.search).get("topic"));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>("[data-topics]");
    let shown = 0;
    rows.forEach((r) => {
      const match = !topic || (JSON.parse(r.dataset.topics || "[]") as string[]).includes(topic);
      r.hidden = !match;
      if (match) shown++;
    });
    document.querySelectorAll<HTMLElement>("[data-sec-module]").forEach((m) => (m.hidden = Boolean(topic)));
    const h = document.getElementById("sec-list-title");
    if (h) h.textContent = topic ? `${topic} in ${label}` : `Latest in ${label}`;
    const empty = document.getElementById("sec-list-empty");
    if (empty) empty.hidden = shown > 0;
  }, [topic, label]);

  function pick(e: React.MouseEvent<HTMLAnchorElement>, t: string | null) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let new-tab clicks through
    e.preventDefault();
    history.pushState(null, "", t ? `/${lane}?topic=${encodeURIComponent(t)}` : `/${lane}`);
    setTopic(t);
  }

  return (
    <nav aria-label={`${label} topics`} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <a href={`/${lane}`} className="sec-chip" aria-pressed={!topic} onClick={(e) => pick(e, null)}>All</a>
      {topics.map((t) => (
        <a key={t} href={`/${lane}?topic=${encodeURIComponent(t)}`} className="sec-chip" aria-pressed={topic === t} onClick={(e) => pick(e, t)}>{t}</a>
      ))}
    </nav>
  );
}
