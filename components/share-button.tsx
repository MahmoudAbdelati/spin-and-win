"use client";

import { useState } from "react";

const SHARE_TEXT = "I just spun the Bowlful wheel. One free spin a day, over in 30 seconds:";

/**
 * "Tell a friend". On phones it opens the phone's own share sheet (WhatsApp, Messages and so on).
 * Where that isn't available (most desktops) it copies the link instead.
 * It shares the page link only, never the visitor's result or details.
 */
export function ShareButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    const url = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Bowlful Spin & Win", text: SHARE_TEXT, url });
        return;
      } catch (error) {
        // Closing the share sheet without picking an app is not a problem: do nothing.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${url}`);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <button
        type="button"
        onClick={share}
        className="min-h-14 w-full rounded-full bg-tomato-dark px-8 font-display text-xl font-semibold text-white shadow-[0_4px_0_#2b1d14] transition active:translate-y-1 active:shadow-none sm:w-auto focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        Tell a friend
      </button>
      <p aria-live="polite" className="min-h-5 text-sm font-semibold">
        {status === "copied" && "Link copied. Paste it anywhere to share."}
        {status === "failed" && "Couldn't copy. The link is the address at the top of this page."}
      </p>
    </div>
  );
}
