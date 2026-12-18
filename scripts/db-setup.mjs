// Creates the tables in the Neon database named in .env.local.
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

// Neon's HTTP driver runs one statement per request, so split the file on ";".
// Comment lines are removed first, so a ";" inside a comment can't cut a statement in two.
const statements = schema
  .split("\n")
  .filter((line) => !line.trim().startsWith("--"))
  .join("\n")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

// All or nothing: if one statement fails, none of them is kept.
await sql.transaction(statements.map((s) => sql.query(s)));

const [{ count }] = await sql`select count(*)::int as count from entries`;
console.log(`Ran ${statements.length} statement(s). Table "entries" is ready. It has ${count} row(s).`);
