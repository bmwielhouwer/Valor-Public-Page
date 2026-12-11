import type { ReactNode } from "react";
import { PRACTICE } from "@/lib/content";

/** Shared building blocks for the legal pages (privacy notice, website privacy, accessibility). */

export function LegalShell({
  title,
  before,
  meta,
  children,
}: {
  title: string;
  before?: ReactNode;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-16">
      {before}
      <h1 className="text-4xl font-bold text-primary md:text-5xl">{title}</h1>
      {meta ? <p className="mt-3 text-muted">{meta}</p> : null}
      {children}
    </div>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-2xl font-bold text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="mt-6 text-xl font-bold text-primary">{title}</h3>
      {children}
    </>
  );
}

export function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-4 leading-relaxed text-text ${className}`}>{children}</p>;
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-text">{children}</ul>;
}

/** A list item with an optional bold lead-in, e.g. "Treatment." */
export function Item({ lead, children }: { lead?: string; children: ReactNode }) {
  return (
    <li>
      {lead ? <strong className="font-semibold">{lead}</strong> : null}
      {lead ? " " : null}
      {children}
    </li>
  );
}

/** A blank the owner still has to fill in, e.g. [NAME]. Highlighted so it is easy to spot. */
export function Blank({ children }: { children: string }) {
  return <mark className="rounded-sm bg-highlight px-1 text-text">[{children}]</mark>;
}

/** The practice phone as a tel: link. */
export function Phone() {
  return (
    <a href={PRACTICE.phone.tel} className="inline-flex min-h-6 items-center underline underline-offset-2 hover:decoration-2">
      {PRACTICE.phone.display}
    </a>
  );
}

/** The practice email as a mailto: link. */
export function Email() {
  return (
    <a
      href={`mailto:${PRACTICE.email}`}
      className="inline-flex min-h-6 items-center break-all underline underline-offset-2 hover:decoration-2"
    >
      {PRACTICE.email}
    </a>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-6 items-center underline underline-offset-2 hover:decoration-2"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
