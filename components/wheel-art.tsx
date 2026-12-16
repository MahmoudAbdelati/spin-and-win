// Static wheel picture for the landing hero. Thursday's spinning wheel will replace it.
const SLICE_COLORS = ["#e8442e", "#ffc83d", "#fff7e8", "#e8442e", "#ffc83d", "#fff7e8"];

function slicePath(index: number, total: number, r: number) {
  const start = (index / total) * 2 * Math.PI - Math.PI / 2;
  const end = ((index + 1) / total) * 2 * Math.PI - Math.PI / 2;
  const x1 = r * Math.cos(start);
  const y1 = r * Math.sin(start);
  const x2 = r * Math.cos(end);
  const y2 = r * Math.sin(end);
  return `M0 0 L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export function WheelArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-110 -120 220 230" className={className} aria-hidden="true">
      {/* pointer */}
      <path d="M-10 -118 L10 -118 L0 -98 Z" fill="#2b1d14" />
      <circle r="102" fill="#2b1d14" />
      {SLICE_COLORS.map((color, i) => (
        <path
          key={i}
          d={slicePath(i, SLICE_COLORS.length, 96)}
          fill={color}
          stroke="#2b1d14"
          strokeWidth="2"
        />
      ))}
      <circle r="22" fill="#fff7e8" stroke="#2b1d14" strokeWidth="3" />
      <g fill="#e8442e">
        <ellipse cy="4" rx="7" ry="6" />
        <circle cx="-9" cy="-5" r="3" />
        <circle cx="-3.5" cy="-10" r="3" />
        <circle cx="3.5" cy="-10" r="3" />
        <circle cx="9" cy="-5" r="3" />
      </g>
    </svg>
  );
}
