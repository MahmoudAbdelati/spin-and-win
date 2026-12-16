"use server";

import { entrySchema, toFieldErrors, type FieldErrors } from "@/lib/entry-schema";

export type EntryCheckResult =
  | { ok: true; firstName: string }
  | { ok: false; fieldErrors: FieldErrors };

/**
 * Server check of the entry form. The browser already checked it, but a visitor
 * can change browser code, so the server checks again with the same Zod schema.
 * Today nothing is saved. Thursday this becomes the start of the draw.
 */
export async function checkEntry(input: unknown): Promise<EntryCheckResult> {
  const result = entrySchema.safeParse(input);
  if (!result.success) {
    return { ok: false, fieldErrors: toFieldErrors(result.error) };
  }
  return { ok: true, firstName: result.data.firstName };
}
