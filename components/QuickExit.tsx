"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SAFETY_RESOURCES } from "@/lib/content";

const PAGES = ["/survivors"];

function leave() {
  window.location.replace(SAFETY_RESOURCES.quickExitUrl);
}

/**
 * Quick exit for survivor pages. Rendered from the root layout right after the
 * skip link so it is the first focusable control on the page. Pressing Escape
 * twice within one second also leaves the site.
 */
export default function QuickExit() {
  const pathname = usePathname();
  const active = PAGES.includes(pathname);

  useEffect(() => {
    if (!active) return;
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const now = Date.now();
      if (now - last < 1000) leave();
      last = now;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  if (!active) return null;
  return (
    <button
      type="button"
      onClick={leave}
      className="quick-exit fixed inset-x-0 bottom-0 z-40 min-h-14 border-t-2 border-accent bg-primary px-5 py-3 text-base font-bold text-primary-contrast shadow-lg md:inset-x-auto md:bottom-auto md:right-4 md:top-24 md:min-h-12 md:rounded-md md:border-2 xl:top-36"
    >
      Leave this site quickly
      <span className="sr-only"> (or press Escape twice)</span>
    </button>
  );
}
