import Link from "next/link";
import { OPERATOR } from "@/lib/site";
import { Logo } from "./logo";

// Shared top and bottom of every page: demo notice, logo, footer.
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-sm font-semibold text-cream">
        Demo campaign: Bowlful is an invented brand and there are no real prizes.
      </p>
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" aria-label="Bowlful home" className="rounded-lg focus-visible:outline-4 focus-visible:outline-ink">
          <Logo />
        </Link>
        <span className="rounded-full border-2 border-ink bg-sunny px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
          Demo
        </span>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-4">{children}</main>
      <footer className="border-t-2 border-ink/10 px-4 py-6 text-center text-sm text-ink-soft">
        <p>Built and run by {OPERATOR} as a portfolio demo. Not a real promotion.</p>
        <p className="mt-1">Free entry, 18+, one spin per email per day.</p>
        <p className="mt-2">
          <Link href="/terms" className="font-semibold underline">
            Demo terms and privacy note
          </Link>
        </p>
      </footer>
    </>
  );
}
