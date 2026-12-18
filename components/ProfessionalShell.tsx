import Link from "next/link";
import type { ReactNode } from "react";
import { PROFESSIONALS_HUB } from "@/lib/content";

/** Page frame for /professionals/* pages: back link, H1, optional intro. */
export default function ProfessionalShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-10">
      <Link
        href="/professionals"
        className="inline-flex min-h-6 items-center text-sm font-semibold text-accent-text underline underline-offset-2"
      >
        Back to {PROFESSIONALS_HUB.title}
      </Link>
      <h1 className="mt-6 text-4xl font-bold text-primary md:text-5xl">{title}</h1>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-text">{intro}</p> : null}
      {children}
    </div>
  );
}
