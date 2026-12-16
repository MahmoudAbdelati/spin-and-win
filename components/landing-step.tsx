import { NO_WIN, WINNING_PRIZES } from "@/lib/prizes";
import { WheelArt } from "./wheel-art";

const STEPS = [
  { title: "Two details", text: "Your first name and email. That's all." },
  { title: "Spin the wheel", text: "One free spin per email, every day." },
  { title: "See your result", text: "Straight away, on this page." },
];

export function LandingStep({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="flex flex-col gap-12">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex flex-1 flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-tomato-dark">
            Winter Spin &amp; Win
          </p>
          <h1
            tabIndex={-1}
            className="font-display text-4xl font-semibold leading-tight text-balance outline-none sm:text-5xl"
          >
            Spin the wheel. Win dinner for your best friend.
          </h1>
          <p className="text-lg text-ink-soft">
            Free to play and over in 30 seconds. No purchase, no app, no account.
          </p>
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <button
              type="button"
              onClick={onPlay}
              className="min-h-14 w-full rounded-full bg-tomato-dark px-8 font-display text-xl font-semibold text-white shadow-[0_4px_0_#2b1d14] transition active:translate-y-1 active:shadow-none sm:w-auto focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Play now, it&apos;s free
            </button>
            <ul className="flex flex-wrap justify-center gap-2 text-sm sm:justify-start">
              {["Free entry", "30 seconds", "Your name is never saved"].map((chip) => (
                <li key={chip} className="rounded-full bg-cream-deep px-3 py-1 font-semibold">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <WheelArt className="w-56 shrink-0 sm:w-72" />
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="flex flex-col gap-4">
        <h2 id="how-heading" className="font-display text-2xl font-semibold">
          How it works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sunny font-display font-semibold"
              >
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold">{step.title}</span>
                <span className="text-ink-soft">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Prizes, with the odds shown up front */}
      <section aria-labelledby="prizes-heading" className="flex flex-col gap-4">
        <h2 id="prizes-heading" className="font-display text-2xl font-semibold">
          Prizes and your chances
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {WINNING_PRIZES.map((prize) => (
            <li key={prize.id} className="flex flex-col gap-1 rounded-2xl border-2 border-ink bg-white p-4">
              <span className="font-display text-lg font-semibold">{prize.name}</span>
              <span className="text-ink-soft">{prize.description}</span>
              <span className="mt-auto pt-2 text-sm font-bold text-tomato-dark">
                {prize.chanceIn100} in 100 spins
              </span>
            </li>
          ))}
        </ul>
        <p className="text-ink-soft">
          The other {NO_WIN.chanceIn100} in 100 spins win nothing, and you can try again tomorrow. Our server picks the result,
          never your phone.
        </p>
      </section>
    </div>
  );
}
