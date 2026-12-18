"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { enter, type EnterResult } from "@/app/actions";
import { checkField, entrySchema, toFieldErrors, type EntryField, type FieldErrors } from "@/lib/entry-schema";

type Props = {
  /** Called with the server's answer: the visitor's name and the prize it already picked. */
  onEntered: (entry: Extract<EnterResult, { ok: true }>) => void;
  /** This email already spun today: the server sends their earlier result instead of a new draw. */
  onAlreadyPlayed: (entry: Extract<EnterResult, { alreadyPlayed: true }>) => void;
  onBack: () => void;
};

const inputClass =
  "min-h-12 w-full rounded-xl border-2 border-ink bg-white px-4 text-lg outline-none focus-visible:ring-4 focus-visible:ring-sunny aria-[invalid=true]:border-error";

export function EntryForm({ onEntered, onAlreadyPlayed, onBack }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverProblem, setServerProblem] = useState(false);
  const [isPending, startTransition] = useTransition();
  // Stays true after a successful check, so taps during the fade-out do nothing.
  const [submitted, setSubmitted] = useState(false);
  const submittedRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  function readForm() {
    const data = new FormData(formRef.current!);
    return {
      firstName: String(data.get("firstName") ?? ""),
      email: String(data.get("email") ?? ""),
      consent: data.get("consent") === "on",
    };
  }

  // Check one field when the visitor leaves it, so errors appear early but not while typing.
  function validateField(field: EntryField) {
    const message = checkField(field, readForm()[field]);
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  function focusFirstError(fieldErrors: FieldErrors) {
    const first = (["firstName", "email", "consent"] as const).find((f) => fieldErrors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittedRef.current) return;
    setServerProblem(false);

    // 1. Browser check: instant feedback, no network trip.
    const local = entrySchema.safeParse(readForm());
    if (!local.success) {
      const fieldErrors = toFieldErrors(local.error);
      setErrors(fieldErrors);
      focusFirstError(fieldErrors);
      return;
    }

    // 2. Server check (the one that counts), then the server draws the prize.
    startTransition(async () => {
      try {
        const result = await enter(readForm());
        if (result.ok) {
          submittedRef.current = true;
          setSubmitted(true);
          onEntered(result);
        } else if (result.alreadyPlayed) {
          submittedRef.current = true;
          setSubmitted(true);
          onAlreadyPlayed(result);
        } else {
          setErrors(result.fieldErrors);
          focusFirstError(result.fieldErrors);
        }
      } catch {
        setServerProblem(true);
      }
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Field id="firstName" label="First name" error={errors.firstName}>
        <input
          id="firstName"
          name="firstName"
          type="text"
          autoComplete="given-name"
          autoCapitalize="words"
          enterKeyHint="next"
          maxLength={30}
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={errors.firstName ? "firstName-error" : undefined}
          onBlur={() => validateField("firstName")}
          className={inputClass}
        />
      </Field>

      <Field id="email" label="Email" hint="Only to keep it to one spin a day. No newsletters." error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="done"
          maxLength={254}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={["email-hint", errors.email && "email-error"].filter(Boolean).join(" ")}
          onBlur={() => validateField("email")}
          className={inputClass}
        />
      </Field>

      <div className="flex flex-col gap-1">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white p-3">
          <input
            name="consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            onChange={() => errors.consent && validateField("consent")}
            className="mt-0.5 h-6 w-6 shrink-0 accent-tomato-dark"
          />
          <span>
            I&apos;m 18 or over and I agree to the{" "}
            <Link href="/terms" target="_blank" className="font-semibold underline">
              demo terms and privacy note
            </Link>
            .
          </span>
        </label>
        {errors.consent && <ErrorText id="consent-error">{errors.consent}</ErrorText>}
      </div>

      <p className="rounded-xl bg-cream-deep p-3 text-sm">
        <strong>What we keep:</strong> a scrambled code made from your email, the date, your result and
        that you ticked the box. We never save your name.
      </p>

      {serverProblem && (
        <p role="alert" className="font-semibold text-error">
          Something went wrong on our side. Please try again.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:justify-start">
        <button
          type="submit"
          disabled={isPending || submitted}
          className="min-h-14 rounded-full bg-tomato-dark px-8 font-display text-xl font-semibold text-white shadow-[0_4px_0_#2b1d14] transition active:translate-y-1 active:shadow-none disabled:opacity-60 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {isPending ? "Checking…" : "Continue to the wheel"}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 rounded-full px-6 font-semibold underline focus-visible:outline-4 focus-visible:outline-ink"
        >
          Back
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="text-sm font-semibold text-error">
      {children}
    </p>
  );
}
