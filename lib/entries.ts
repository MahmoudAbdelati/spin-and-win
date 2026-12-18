// Saving entries in Neon (Postgres). Server only.
// The Neon driver sends each query over HTTPS, which suits serverless functions on Vercel:
// no long-lived connection to open and close on every visit.
import "server-only";
import { neon } from "@neondatabase/serverless";
import type { PrizeId } from "./prizes";

function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is missing. Add it to .env.local (and to Vercel when deploying).");
  return neon(url);
}

export type SaveResult =
  | { saved: true }
  /** This email already played today. Their earlier prize, so we can show it again. */
  | { saved: false; earlierPrizeId: PrizeId };

/**
 * Save one entry. If this email already has an entry for this UK date, the database's unique rule
 * stops the insert ("on conflict do nothing"), and we read back the prize they got earlier.
 * Values go in as parameters (the ${...} parts), never pasted into the SQL text, so they can't change the query.
 */
export async function saveEntry(entry: {
  emailHash: string;
  entryDate: string;
  prizeId: PrizeId;
}): Promise<SaveResult> {
  const sql = db();

  const inserted = await sql`
    insert into entries (email_hash, entry_date, prize, consent)
    values (${entry.emailHash}, ${entry.entryDate}, ${entry.prizeId}, true)
    on conflict (email_hash, entry_date) do nothing
    returning id
  `;
  if (inserted.length > 0) return { saved: true };

  const earlier = await sql`
    select prize from entries
    where email_hash = ${entry.emailHash} and entry_date = ${entry.entryDate}
  `;
  return { saved: false, earlierPrizeId: (earlier[0]?.prize ?? "no-win") as PrizeId };
}
