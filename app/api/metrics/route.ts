import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { getPosts, LANES } from "@/lib/posts";
import { metrics } from "@/lib/metrics";

export const dynamic = "force-dynamic";

// Prometheus scrape endpoint. When METRICS_TOKEN is set, callers must send "Authorization: Bearer <token>".
export async function GET(req: NextRequest) {
  const token = process.env.METRICS_TOKEN;
  if (token && req.headers.get("authorization") !== `Bearer ${token}`) {
    return new NextResponse("Unauthorised\n", { status: 401 });
  }
  const m = metrics();
  m.info.set({ version: process.env.APP_VERSION ?? "dev" }, 1);
  const posts = getPosts();
  for (const l of LANES) m.posts.set({ section: l.id }, posts.filter((p) => p.lane === l.id).length);

  const pool = getPool();
  if (pool) {
    const start = performance.now();
    try {
      const [subs, notes, qs, scores] = await Promise.all([
        pool.query<{ channel: string; n: string }>("SELECT unnest(channels) AS channel, count(*) AS n FROM subscribers WHERE unsubscribed_at IS NULL GROUP BY 1"),
        pool.query<{ n: string }>("SELECT count(*) AS n FROM margin_notes"),
        pool.query<{ answered: boolean; n: string }>("SELECT answered, count(*) AS n FROM questions GROUP BY 1"),
        pool.query<{ n: string }>("SELECT count(*) AS n FROM lab_scores"),
      ]);
      m.dbLatency.set((performance.now() - start) / 1000);
      m.dbUp.set(1);
      for (const l of LANES) m.subscribers.set({ channel: l.id }, Number(subs.rows.find((r) => r.channel === l.id)?.n ?? 0));
      m.notes.set(Number(notes.rows[0].n));
      for (const a of [true, false]) m.questions.set({ answered: String(a) }, Number(qs.rows.find((r) => r.answered === a)?.n ?? 0));
      m.scores.set(Number(scores.rows[0].n));
    } catch {
      m.dbUp.set(0);
    }
  } else {
    m.dbUp.set(0);
  }
  return new NextResponse(await m.registry.metrics(), { headers: { "content-type": m.registry.contentType } });
}
