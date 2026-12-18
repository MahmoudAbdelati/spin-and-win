"use client";

import { useEffect, useState } from "react";
import { NO_WIN, PRIZES, type PrizeId } from "@/lib/prizes";

type Props = {
  firstName: string;
  prizeId: PrizeId;
  /** When the next spin opens, by this phone's clock (see campaign.tsx). */
  nextSpinAtLocal: number;
  onRestart: () => void;
};

// A simple result screen. Friday adds the prize details, confetti and sharing.
export function ResultStep({ firstName, prizeId, nextSpinAtLocal, onRestart }: Props) {
  const prize = PRIZES.find((p) => p.id === prizeId) ?? NO_WIN;
  const won = prize.id !== NO_WIN.id;

  return (
    <section aria-labelledby="result-heading" className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-tomato-dark">
        {won ? "You won!" : "So close"}
      </p>
      <h1 id="result-heading" tabIndex={-1} className="font-display text-3xl font-semibold text-balance outline-none">
        {won ? `${prize.name}, ${firstName}!` : `Not this time, ${firstName}`}
      </h1>
      <p className="text-lg text-ink-soft">
        {won ? `${prize.description} This is a demo, so no real prize is sent.` : "No prize today, but the wheel is yours again tomorrow."}
      </p>

      <Countdown until={nextSpinAtLocal} />

      <button
        type="button"
        onClick={onRestart}
        className="min-h-12 rounded-full px-6 font-semibold underline focus-visible:outline-4 focus-visible:outline-ink"
      >
        Back to the start
      </button>
    </section>
  );
}

/**
 * Shown when this email already spun today. It doesn't say what was won: we don't check that
 * the email belongs to the person typing it, so the result could be someone else's.
 */
export function AlreadyPlayedStep({
  firstName,
  nextSpinAtLocal,
  onRestart,
}: Omit<Props, "prizeId">) {
  return (
    <section aria-labelledby="result-heading" className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
      <h1 id="result-heading" tabIndex={-1} className="font-display text-3xl font-semibold text-balance outline-none">
        You&apos;ve had today&apos;s spin, {firstName}
      </h1>
      <p className="text-lg text-ink-soft">
        This email has already played today. It&apos;s one free spin per email, per day.
      </p>

      <Countdown until={nextSpinAtLocal} />

      <button
        type="button"
        onClick={onRestart}
        className="min-h-12 rounded-full px-6 font-semibold underline focus-visible:outline-4 focus-visible:outline-ink"
      >
        Back to the start
      </button>
    </section>
  );
}

/** "Next free spin in 6 h 20 min", counted down to UK midnight. */
function Countdown({ until }: { until: number }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    // Minutes are enough here, so a check every 15 seconds keeps it right without wasting battery.
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const minutesLeft = Math.ceil((until - now) / 60_000);
  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;
  // "2 h" rather than "2 h 0 min"; "45 min" rather than "0 h 45 min".
  const timeLeft = [hours > 0 && `${hours} h`, minutes > 0 && `${minutes} min`].filter(Boolean).join(" ");

  return (
    <p className="w-full rounded-2xl bg-cream-deep p-4">
      {minutesLeft <= 0 ? (
        <strong>Your next free spin is ready.</strong>
      ) : (
        <>
          Next free spin in{" "}
          <strong>{timeLeft}</strong>
          <span className="block text-sm text-ink-soft">The wheel resets at midnight UK time.</span>
        </>
      )}
    </p>
  );
}
