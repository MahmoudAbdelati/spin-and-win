"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import type { PrizeId } from "@/lib/prizes";
import { EntryForm } from "./entry-form";
import { LandingStep } from "./landing-step";
import { AlreadyPlayedStep, ResultStep } from "./result-step";
import { SpinWheel } from "./spin-wheel";

// The whole visitor journey lives on one page. Each step replaces the previous one.
// Friday adds "share".
// What the screens need from the server's answer, plus when the next spin opens by this phone's own clock.
type Entry = { firstName: string; prizeId: PrizeId; nextSpinAtLocal: number };
type Step =
  | { name: "landing" }
  | { name: "form" }
  | { name: "wheel"; entry: Entry }
  | { name: "result"; entry: Entry }
  | { name: "already-played"; firstName: string; nextSpinAtLocal: number };

// Worked out the moment the answer arrives, so a phone clock that is set wrong doesn't matter.
function nextSpinAtLocal(msUntilNextSpin: number) {
  return Date.now() + msUntilNextSpin;
}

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
              onEntered={(answer) =>
                goTo({
                  name: "wheel",
                  entry: {
                    firstName: answer.firstName,
                    prizeId: answer.prizeId,
                    nextSpinAtLocal: nextSpinAtLocal(answer.msUntilNextSpin),
                  },
                })
              }
              onAlreadyPlayed={(answer) =>
                goTo({
                  name: "already-played",
                  firstName: answer.firstName,
                  nextSpinAtLocal: nextSpinAtLocal(answer.msUntilNextSpin),
                })
              }
              onBack={() => goTo({ name: "landing" })}
            />
          </section>
        )}

        {step.name === "wheel" && (
          <section aria-labelledby="wheel-heading" className="mx-auto flex max-w-md flex-col gap-4 text-center">
            <h1
              id="wheel-heading"
              tabIndex={-1}
              className="font-display text-3xl font-semibold outline-none"
            >
              Good luck, {step.entry.firstName}!
            </h1>
            <p className="text-ink-soft">Tap the button and watch where it stops.</p>
            <SpinWheel
              prizeId={step.entry.prizeId}
              onDone={() => goTo({ name: "result", entry: step.entry })}
            />
          </section>
        )}

        {step.name === "result" && (
          <ResultStep
            firstName={step.entry.firstName}
            prizeId={step.entry.prizeId}
            nextSpinAtLocal={step.entry.nextSpinAtLocal}
            onRestart={() => goTo({ name: "landing" })}
          />
        )}

        {step.name === "already-played" && (
          <AlreadyPlayedStep
            firstName={step.firstName}
            nextSpinAtLocal={step.nextSpinAtLocal}
            onRestart={() => goTo({ name: "landing" })}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
