"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { EntryForm } from "./entry-form";
import { LandingStep } from "./landing-step";

// The whole visitor journey lives on one page. Each step replaces the previous one.
// Thursday adds "spin", Friday adds "result" and "share".
type Step = { name: "landing" } | { name: "form" } | { name: "ready"; firstName: string };

export function Campaign() {
  const [step, setStep] = useState<Step>({ name: "landing" });
  const reduceMotion = useReducedMotion();
  const hasMoved = useRef(false);

  function goTo(next: Step) {
    hasMoved.current = true;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    setStep(next);
  }

  // When the new step is put on the page, move focus to its heading,
  // so screen-reader and keyboard users know the page changed.
  // (Not on first load: then the browser's normal focus is right.)
  // useCallback keeps this the same function across redraws, so React calls it
  // only when a new step element appears, not on every redraw.
  const focusHeading = useCallback((element: HTMLDivElement | null) => {
    if (!element || !hasMoved.current) return;
    element.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={step.name}
        ref={focusHeading}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : -16 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {step.name === "landing" && <LandingStep onPlay={() => goTo({ name: "form" })} />}

        {step.name === "form" && (
          <section aria-labelledby="form-heading" className="mx-auto flex max-w-md flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h1
                id="form-heading"
                tabIndex={-1}
                className="font-display text-3xl font-semibold outline-none"
              >
                Two quick details and you&apos;re in
              </h1>
              <p className="text-ink-soft">One free spin per email, every day.</p>
            </div>
            <EntryForm
              onValid={(firstName) => goTo({ name: "ready", firstName })}
              onBack={() => goTo({ name: "landing" })}
            />
          </section>
        )}

        {step.name === "ready" && (
          <section aria-labelledby="ready-heading" className="mx-auto flex max-w-md flex-col gap-4 text-center">
            <h1
              id="ready-heading"
              tabIndex={-1}
              className="font-display text-3xl font-semibold outline-none"
            >
              Good luck, {step.firstName}!
            </h1>
            <p className="rounded-2xl border-2 border-dashed border-ink p-6 text-ink-soft">
              The spinning wheel goes here (next build step).
            </p>
            <button
              type="button"
              onClick={() => goTo({ name: "landing" })}
              className="min-h-12 font-semibold underline"
            >
              Back to the start
            </button>
          </section>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
