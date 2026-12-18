"use server";

import { drawPrize } from "@/lib/draw";
import { hashEmail } from "@/lib/email-hash";
import { saveEntry } from "@/lib/entries";
import { entrySchema, toFieldErrors, type FieldErrors } from "@/lib/entry-schema";
import type { PrizeId } from "@/lib/prizes";
import { nextUkMidnight, ukDate } from "@/lib/uk-date";

export type EnterResult =
  | {
      ok: true;
      firstName: string;
      prizeId: PrizeId;
      /**
       * Milliseconds until the next free spin opens (UK midnight). A length of time, not a clock time,
       * so the countdown is right even when the visitor's phone clock is set wrong.
       */
      msUntilNextSpin: number;
    }
  | {
      /**
       * This email already spun today. We don't say what it won: the email isn't verified,
       * so the person asking may not be the person who played.
       */
      ok: false;
      alreadyPlayed: true;
      firstName: string;
      msUntilNextSpin: number;
    }
  | { ok: false; alreadyPlayed?: false; fieldErrors: FieldErrors };

/**
 * Enter the draw. The browser already checked the form, but a visitor can change browser code,
 * so the server checks again with the same Zod schema, then picks the prize itself and saves the entry.
 * The name is only sent back for the screen; it is never saved.
 */
export async function enter(input: unknown): Promise<EnterResult> {
  const result = entrySchema.safeParse(input);
  if (!result.success) {
    return { ok: false, fieldErrors: toFieldErrors(result.error) };
  }

  const now = new Date();
  const msUntilNextSpin = nextUkMidnight(now).getTime() - now.getTime();
  const { firstName, email } = result.data;
  // The prize is drawn first because the row needs it. On a repeat entry this roll is simply thrown away.
  const prize = drawPrize();

  const saved = await saveEntry({
    emailHash: hashEmail(email),
    entryDate: ukDate(now),
    prizeId: prize.id,
  });

  if (!saved) {
    return { ok: false, alreadyPlayed: true, firstName, msUntilNextSpin };
  }
  return { ok: true, firstName, prizeId: prize.id, msUntilNextSpin };
}
