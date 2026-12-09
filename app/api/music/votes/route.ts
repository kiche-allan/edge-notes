import { createHash } from "node:crypto";
import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { bad, json, noDb } from "@/lib/http";
import { MUSIC } from "@/lib/site";

const SONGS = new Set(MUSIC.upNext.map((s) => s.id));

function voterId(req: NextRequest): string {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  const ua = req.headers.get("user-agent") ?? "";
  const salt = process.env.VOTE_SALT ?? process.env.METRICS_TOKEN ?? "edge-notes";
  return createHash("sha256").update(`${salt}|${ip}|${ua}`).digest("hex").slice(0, 32);
}

async function counts(): Promise<Record<string, number> | null> {
  const rows = await query<{ song_id: string; n: number }>("SELECT song_id, count(*)::int AS n FROM song_votes GROUP BY song_id");
  if (!rows) return null;
  const out: Record<string, number> = Object.fromEntries([...SONGS].map((id) => [id, 0]));
  for (const r of rows) if (SONGS.has(r.song_id)) out[r.song_id] = r.n;
  return out;
}

export async function GET() {
  const votes = await counts();
  return json({ open: votes !== null, votes: votes ?? {} });
}

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => ({}));
  if (typeof b.song !== "string" || !SONGS.has(b.song)) return bad("Pick one of the songs on the list.");
  const rows = await query(
    "INSERT INTO song_votes (song_id, voter) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING song_id",
    [b.song, voterId(req)],
  );
  if (!rows) return noDb();
  return json({ ok: true, counted: rows.length > 0, votes: await counts() }, rows.length > 0 ? 201 : 200);
}
