"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const COLORS = ["#e8442e", "#ffc83d", "#c2331f", "#2f7d4f"];
const COUNT = 24;

type Paw = { left: number; delay: number; duration: number; size: number; spin: number; drift: number; color: string };

/** Paw prints that fall once over the screen when someone wins. Pure decoration: hidden from screen readers. */
export function PawConfetti() {
  const reduceMotion = useReducedMotion();
  // Random positions are made once, when the confetti first appears, so they don't jump on a redraw.
  const [paws] = useState<Paw[]>(() =>
    Array.from({ length: COUNT }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 2.2 + Math.random() * 1.6,
      size: 18 + Math.random() * 18,
      spin: (Math.random() - 0.5) * 540,
      drift: (Math.random() - 0.5) * 120,
      color: COLORS[i % COLORS.length],
    })),
  );

  // People who asked their phone for less motion get no falling shapes.
  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {paws.map((paw, i) => (
        <motion.svg
          key={i}
          viewBox="-12 -14 24 24"
          width={paw.size}
          height={paw.size}
          className="absolute top-0"
          style={{ left: `${paw.left}%` }}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: "110vh", x: paw.drift, rotate: paw.spin, opacity: [1, 1, 0] }}
          transition={{ duration: paw.duration, delay: paw.delay, ease: "easeIn" }}
        >
          <g fill={paw.color}>
            <ellipse cy="4" rx="7" ry="6" />
            <circle cx="-9" cy="-5" r="3" />
            <circle cx="-3.5" cy="-10" r="3" />
            <circle cx="3.5" cy="-10" r="3" />
            <circle cx="9" cy="-5" r="3" />
          </g>
        </motion.svg>
      ))}
    </div>
  );
}
