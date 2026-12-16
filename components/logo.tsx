// Invented Bowlful logo: a red bowl with a yellow paw above it, plus the word mark.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
        {/* paw */}
        <g fill="#ffc83d" stroke="#2b1d14" strokeWidth="1.5">
          <ellipse cx="24" cy="17" rx="6" ry="5" />
          <circle cx="15.5" cy="10.5" r="2.8" />
          <circle cx="21" cy="6.5" r="2.8" />
          <circle cx="27" cy="6.5" r="2.8" />
          <circle cx="32.5" cy="10.5" r="2.8" />
        </g>
        {/* bowl */}
        <path
          d="M4 24h40c0 10-8 18-20 18S4 34 4 24Z"
          fill="#e8442e"
          stroke="#2b1d14"
          strokeWidth="1.5"
        />
        <path d="M10 30h28" stroke="#fff7e8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">Bowlful</span>
    </span>
  );
}
