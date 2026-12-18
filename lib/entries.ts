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

/**
 * Save one entry. Returns false when this email already has an entry for this UK date:
 * the database's unique rule stops the insert ("on conflict do nothing").
 * We never read back the earlier prize: the email isn't verified, so whoever typed it may not own it.
 * Values go in as parameters (the ${...} parts), never pasted into the SQL text, so they can't change the query.
 *
 * Stretch goal note: if daily prize stock is added, take stock in this same statement (or a transaction),
 * so a refused repeat entry can never use some up.
 */
export async function saveEntry(entry: { emailHash: string; entryDate: string; prizeId: PrizeId }): Promise<boolean> {
  const inserted = await db()`
    insert into entries (email_hash, entry_date, prize, consent)
    values (${entry.emailHash}, ${entry.entryDate}, ${entry.prizeId}, true)
    on conflict (email_hash, entry_date) do nothing
    returning id
  `;
  return inserted.length > 0;
}
