// Turns an email into a scrambled code (HMAC-SHA256) so we never store the email itself.
// The same email always gives the same code, which is all "one spin per day" needs.
// Without the secret key, nobody can turn the code back into the email, or test guesses against it.
import "server-only";
import { createHmac } from "node:crypto";

// Gmail ignores dots in the name part, and these two domains are the same inbox.
const GMAIL_DOMAINS = new Set(["gmail.com", "googlemail.com"]);

/**
 * The inbox an address really delivers to, so aliases count as one email:
 *   "sara+1@x.com" -> "sara@x.com"     (most providers drop everything after a "+")
 *   "s.ara@gmail.com", "sara@googlemail.com" -> "sara@gmail.com"
 * Only used to build the code. The Zod schema has already trimmed and lowercased the email.
 */
export function inboxOf(email: string): string {
  const at = email.lastIndexOf("@");
  let name = email.slice(0, at);
  let domain = email.slice(at + 1);

  const plus = name.indexOf("+");
  if (plus > 0) name = name.slice(0, plus);

  if (GMAIL_DOMAINS.has(domain)) {
    name = name.replaceAll(".", "");
    domain = "gmail.com";
  }
  return `${name}@${domain}`;
}

export function hashEmail(email: string): string {
  const secret = process.env.EMAIL_HASH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("EMAIL_HASH_SECRET is missing or too short. Add it to .env.local (and to Vercel when deploying).");
  }
  return createHmac("sha256", secret).update(inboxOf(email)).digest("hex");
}
