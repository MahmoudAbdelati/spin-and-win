"use client";

import { animate, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { PrizeId } from "@/lib/prizes";
import { sliceFor, spinTarget } from "@/lib/wheel";
import { WheelFace, WheelPointer } from "./wheel-art";

type Props = {
  /** The prize the server already picked. The wheel only shows it. */
  prizeId: PrizeId;
  onDone: () => void;
};

export function SpinWheel({ prizeId, onDone }: Props) {
  const wheelRef = useRef<SVGGElement>(null);
  // A ref changes at once, unlike state, which only updates on the next draw.
  // So a fast double tap can't start a second spin.
  const startedRef = useRef(false);
  const [state, setState] = useState<"ready" | "spinning" | "stopped">("ready");
  const reduceMotion = useReducedMotion();

  async function spin() {
    if (startedRef.current || !wheelRef.current) return;
    startedRef.current = true;
    setState("spinning");

    const target = spinTarget(sliceFor(prizeId), reduceMotion ? 0 : 6, Math.random() - 0.5);
    await animate(
      wheelRef.current,
      { rotate: target },
      reduceMotion
        ? { duration: 0.3 }
        : // Fast start, long slow finish, like a real wheel losing speed.
          { duration: 4.5, ease: [0.12, 0.75, 0.2, 1] },
    );

    setState("stopped");
    // A short pause on the slice so the visitor sees where it landed, then the result.
    setTimeout(onDone, reduceMotion ? 300 : 900);
  }

  const busy = state !== "ready";

  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox="-110 -122 220 232" className="w-72 max-w-full sm:w-96" role="img" aria-label="Prize wheel">
        <g ref={wheelRef}>
          <WheelFace />
        </g>
        <WheelPointer />
      </svg>

      {/* aria-disabled, not disabled: a disabled button loses keyboard focus, which jumps to the top of the page. */}
      <button
        type="button"
        onClick={spin}
        aria-disabled={busy}
        className="min-h-14 w-full rounded-full bg-tomato-dark px-8 font-display text-xl font-semibold text-white shadow-[0_4px_0_#2b1d14] transition active:translate-y-1 active:shadow-none aria-disabled:opacity-60 aria-disabled:active:translate-y-0 aria-disabled:active:shadow-[0_4px_0_#2b1d14] sm:w-auto focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {busy ? "Spinning…" : "Spin the wheel"}
      </button>

      {/* Tells screen-reader users what is happening while the wheel turns. */}
      <p aria-live="polite" className="sr-only">
        {state === "spinning" ? "The wheel is spinning." : state === "stopped" ? "The wheel has stopped." : ""}
      </p>
    </div>
  );
}
