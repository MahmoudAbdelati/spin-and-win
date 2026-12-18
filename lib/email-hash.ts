// Turns an email into a scrambled code (HMAC-SHA256) so we never store the email itself.
// The same email always gives the same code, which is all "one spin per day" needs.
// Without the secret key, nobody can turn the code back into the email, or test guesses against it.
import "server-only";
import { createHmac } from "node:crypto";

export function hashEmail(email: string): string {
  const secret = process.env.EMAIL_HASH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("EMAIL_HASH_SECRET is missing or too short. Add it to .env.local (and to Vercel when deploying).");
  }
  // The Zod schema has already trimmed and lowercased the email, so "Sara@x.com " and "sara@x.com" match.
  return createHmac("sha256", secret).update(email).digest("hex");
}
