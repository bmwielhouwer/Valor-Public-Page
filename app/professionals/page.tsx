import type { Metadata } from "next";
import Link from "next/link";
import { PROFESSIONAL_PAGES, PROFESSIONALS_HUB } from "@/lib/content";

export const metadata: Metadata = {
  title: PROFESSIONALS_HUB.title,
  description: PROFESSIONALS_HUB.description,
};

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">{PROFESSIONALS_HUB.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text">{PROFESSIONALS_HUB.intro}</p>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {PROFESSIONAL_PAGES.map((p) => (
          <li key={p.id} className="flex flex-col rounded-lg border border-border bg-surface p-5">
            <h2 className="text-lg font-bold text-primary">{p.title}</h2>
            <p className="mt-2 flex-1 text-base text-text">{p.summary}</p>
            <Link
              href={p.href}
              className="mt-4 inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2 hover:decoration-2"
            >
              Learn more<span className="sr-only"> about {p.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
