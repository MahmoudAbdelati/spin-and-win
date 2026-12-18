"use server";

import { drawPrize } from "@/lib/draw";
import { entrySchema, toFieldErrors, type FieldErrors } from "@/lib/entry-schema";
import type { PrizeId } from "@/lib/prizes";
import { nextUkMidnight } from "@/lib/uk-date";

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
  | { ok: false; fieldErrors: FieldErrors };

/**
 * Enter the draw. The browser already checked the form, but a visitor can change browser code,
 * so the server checks again with the same Zod schema, then picks the prize itself.
 * Next step (PR B): save the entry in Neon and refuse a second entry for the same email today.
 */
export async function enter(input: unknown): Promise<EnterResult> {
  const result = entrySchema.safeParse(input);
  if (!result.success) {
    return { ok: false, fieldErrors: toFieldErrors(result.error) };
  }

  const now = new Date();
  const prize = drawPrize();

  return {
    ok: true,
    firstName: result.data.firstName,
    prizeId: prize.id,
    msUntilNextSpin: nextUkMidnight(now).getTime() - now.getTime(),
  };
}
