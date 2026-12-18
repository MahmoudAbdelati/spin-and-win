import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { PRIZES } from "@/lib/prizes";
import { OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demo terms and privacy note · Bowlful Spin & Win",
};

export default function TermsPage() {
  return (
    <SiteFrame>
      <article className="mx-auto flex max-w-2xl flex-col gap-6 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc">
        <h1 className="font-display text-3xl font-semibold">Demo terms and privacy note</h1>

        <section className="flex flex-col gap-2">
          <h2>This is a demo</h2>
          <p>
            Bowlful is an invented brand. This page is a portfolio demo of a campaign microsite, built and run
            by {OPERATOR}. There are no real prizes and nothing will be sent to you.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2>Who can play</h2>
          <ul>
            <li>Anyone aged 18 or over.</li>
            <li>Entry is free. No purchase is needed.</li>
            <li>
              One spin per email address per day (UK time). Versions of the same address, like
              name+1@example.com, count as that address.
            </li>
            <li>
              We don&apos;t check that the email is yours, to keep entry quick. If someone else has already used
              your email today, you can play again tomorrow. For the same reason, we never show the result of an
              earlier spin.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2>How the result is picked</h2>
          <p>
            Our server picks each result at random when you spin. The wheel on your screen only shows that
            result. The chances for every spin are:
          </p>
          <ul>
            {PRIZES.map((prize) => (
              <li key={prize.id}>
                {prize.name}: {prize.chanceIn100} in 100
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2>What we keep, and why</h2>
          <ul>
            <li>
              <strong>Your first name:</strong> shown on screen only. We never save it.
            </li>
            <li>
              <strong>Your email:</strong> we save only a scrambled code made from it (a keyed hash), so we can
              keep it to one spin a day. Your email itself is not stored. Only someone holding our secret key
              could check a guessed email against the code.
            </li>
            <li>
              <strong>Also saved:</strong> the date, your result and that you ticked the box.
            </li>
            <li>No marketing emails, no tracking cookies, no analytics tools.</li>
            <li>The demo data is deleted when the demo ends.</li>
          </ul>
        </section>

        <p>
          <Link href="/" className="font-semibold underline">
            Back to the game
          </Link>
        </p>
      </article>
    </SiteFrame>
  );
}
