import { z } from "zod";

// One schema, used twice: in the browser (quick feedback while typing)
// and on the server (the real check, because browser code can be changed).
export const entrySchema = z.object({
  firstName: z
    .string()
    .trim()
    // iPhones type curly apostrophes (D’Andre) by default: turn them into a plain ' first.
    .transform((name) => name.replace(/[‘’ʼ]/g, "'"))
    .pipe(
      z
        .string()
        .min(1, "Please tell us your first name.")
        .max(30, "Please use 30 letters or fewer.")
        .regex(/^\p{L}[\p{L}\p{M}' -]*$/u, "Letters only, please."),
    ),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please enter your email.")
    .max(254, "That email is too long.")
    .pipe(z.email("That email doesn't look right.")),
  consent: z.literal(true, "Please tick the box to play."),
});

export type EntryInput = z.input<typeof entrySchema>;
export type Entry = z.output<typeof entrySchema>;
export type EntryField = keyof Entry;
export type FieldErrors = Partial<Record<EntryField, string>>;

/** Keep the first message for each field, which is all the form shows. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EntryField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

/** Check one field on its own, for feedback when the visitor leaves it. */
export function checkField(field: EntryField, value: unknown): string | undefined {
  const result = entrySchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}
