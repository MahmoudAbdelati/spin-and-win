import { SLICES, SLICE_DEGREES, slicePath } from "@/lib/wheel";

const INK = "#2b1d14";

/** The wheel picture: slices, labels and the paw in the middle. Used still on the landing page and spinning on the wheel step. */
export function WheelFace() {
  return (
    <g>
      <circle r="102" fill={INK} />
      {SLICES.map((slice, i) => (
        <path key={i} d={slicePath(i, 96)} fill={slice.fill} stroke={INK} strokeWidth="2" />
      ))}
      {SLICES.map((slice, i) => (
        <text
          key={i}
          transform={`rotate(${i * SLICE_DEGREES + SLICE_DEGREES / 2}) translate(0 -64)`}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={slice.text}
          fontSize="11"
          fontWeight="700"
          className="font-display"
        >
          {slice.label}
        </text>
      ))}
      <circle r="22" fill="#fff7e8" stroke={INK} strokeWidth="3" />
      <g fill="#e8442e">
        <ellipse cy="4" rx="7" ry="6" />
        <circle cx="-9" cy="-5" r="3" />
        <circle cx="-3.5" cy="-10" r="3" />
        <circle cx="3.5" cy="-10" r="3" />
        <circle cx="9" cy="-5" r="3" />
      </g>
    </g>
  );
}

export function WheelPointer() {
  return <path d="M-11 -119 L11 -119 L0 -96 Z" fill={INK} stroke="#fff7e8" strokeWidth="2" strokeLinejoin="round" />;
}

/** Still wheel picture for the landing hero. */
export function WheelArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-110 -122 220 232" className={className} aria-hidden="true">
      <WheelFace />
      <WheelPointer />
    </svg>
  );
}
