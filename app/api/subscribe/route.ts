import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { bad, clean, EMAIL_RE, json, noDb } from "@/lib/http";
import { isLane, LANES } from "@/lib/posts";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = clean(body.email, 254)?.toLowerCase();
  if (!email || !EMAIL_RE.test(email)) return bad("Please enter a valid email address.");
  const channels = Array.isArray(body.channels) ? [...new Set(body.channels.map(String).filter(isLane))] : LANES.map((l) => l.id);
  if (channels.length === 0) return bad("Pick at least one channel.");
  const rows = await query<{ inserted: boolean }>(
    `INSERT INTO subscribers (email, channel, channels) VALUES ($1, 'email', $2)
     ON CONFLICT (email) DO UPDATE SET unsubscribed_at = NULL,
       channels = ARRAY(SELECT DISTINCT unnest(subscribers.channels || EXCLUDED.channels))
     RETURNING (xmax = 0) AS inserted`,
    [email, channels],
  );
  if (!rows) return noDb();
  return json({ ok: true, already: !rows[0].inserted, channels }, rows[0].inserted ? 201 : 200);
}
