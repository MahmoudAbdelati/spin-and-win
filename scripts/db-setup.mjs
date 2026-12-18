// Creates the entries table in the Neon database named in .env.local.
// Run once (running again is safe):  pnpm db:setup
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing. Put it in .env.local first.");
  process.exit(1);
}

const sql = neon(url);
const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
await sql.query(schema);

const [{ count }] = await sql`select count(*)::int as count from entries`;
console.log(`Table "entries" is ready. It has ${count} row(s).`);
