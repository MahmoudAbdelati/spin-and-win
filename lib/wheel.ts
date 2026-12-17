// What the wheel looks like: 6 equal slices, shared by the landing picture and the spinning wheel.
// The slices are only a picture. The server decides the prize; the wheel just stops on a matching slice.
import type { PrizeId } from "./prizes";

export type Slice = { prizeId: PrizeId; label: string; fill: string; text: string };

const TOMATO = "#e8442e";
const SUNNY = "#ffc83d";
const CREAM = "#fff7e8";
const INK = "#2b1d14";

// Slice 0 starts at the top (under the pointer) and they go clockwise.
export const SLICES: readonly Slice[] = [
  { prizeId: "year-of-bowlful", label: "1 YEAR", fill: TOMATO, text: "#ffffff" },
  { prizeId: "no-win", label: "NEXT TIME", fill: CREAM, text: INK },
  { prizeId: "treat-bag", label: "TREATS", fill: SUNNY, text: INK },
  { prizeId: "no-win", label: "NEXT TIME", fill: CREAM, text: INK },
  { prizeId: "discount-15", label: "15% OFF", fill: TOMATO, text: "#ffffff" },
  { prizeId: "no-win", label: "NEXT TIME", fill: CREAM, text: INK },
];

export const SLICE_DEGREES = 360 / SLICES.length;

/** SVG path for slice `index`, drawn around the point 0,0 with radius r. */
export function slicePath(index: number, r: number) {
  const start = (index / SLICES.length) * 2 * Math.PI - Math.PI / 2;
  const end = ((index + 1) / SLICES.length) * 2 * Math.PI - Math.PI / 2;
  const x1 = r * Math.cos(start);
  const y1 = r * Math.sin(start);
  const x2 = r * Math.cos(end);
  const y2 = r * Math.sin(end);
  return `M0 0 L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

/** Pick one of the slices for this prize ("Not this time" has three, so choose one at random for variety). */
export function sliceFor(prizeId: PrizeId): number {
  const matches = SLICES.flatMap((slice, i) => (slice.prizeId === prizeId ? [i] : []));
  return matches[Math.floor(Math.random() * matches.length)];
}

/**
 * How far to turn the wheel (in degrees, clockwise) so `sliceIndex` ends under the pointer at the top.
 * `fullTurns` makes it spin a few times first; `wobble` (-0.5 to 0.5) stops it off-centre so it looks natural.
 */
export function spinTarget(sliceIndex: number, fullTurns = 6, wobble = 0) {
  const sliceCentre = sliceIndex * SLICE_DEGREES + SLICE_DEGREES / 2;
  // Turning the wheel clockwise by (360 - centre) brings that slice's centre to the top.
  return fullTurns * 360 + (360 - sliceCentre) + wobble * SLICE_DEGREES * 0.7;
}
