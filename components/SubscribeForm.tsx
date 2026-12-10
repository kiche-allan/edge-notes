"use client";
import { useState } from "react";

const ALL = [
  { id: "tech", label: "Tech" }, { id: "health", label: "Health" }, { id: "music", label: "Music" }, { id: "lens", label: "Lens" }, { id: "books", label: "Books" },
  { id: "lifestyle", label: "Lifestyle" }, { id: "signals", label: "Signals" },
];

/** With `channels` fixed (a section page) it subscribes to those; without, the reader ticks their own. */
export default function SubscribeForm({ id = "email", channels, label = "Subscribe" }: { id?: string; channels?: string[]; label?: string }) {
  const [picked, setPicked] = useState<string[]>(channels ?? ALL.map((c) => c.id));
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setState("busy");
    try {
      const res = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, channels: picked }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setState("ok");
      setMsg(data.already ? "You were already subscribed. Any new channels are added." : "You're in. The next note comes to your inbox.");
    } catch (err) {
      setState("err");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }
  return (
    <form onSubmit={submit}>
      {!channels && (
        <fieldset className="channel-picks">
          <legend className="sr-only">Channels</legend>
          {ALL.map((c) => (
            <label key={c.id}>
              <input type="checkbox" checked={picked.includes(c.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, c.id] : p.filter((x) => x !== c.id)))} />
              {c.label}
            </label>
          ))}
        </fieldset>
      )}
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
      <button type="submit" disabled={state === "busy" || picked.length === 0}>{state === "busy" ? "Subscribing…" : label}</button>
      {msg && <p className="form-msg" role="status">{msg}</p>}
    </form>
  );
}
