import { EQUINE_FEE, SHOW_EQUINE, VETERAN_GRANT } from "@/lib/content";

/** Veteran Trauma Therapy Grant band. Renders nothing when SHOW_EQUINE is false. */
export default function GrantCallout({ className = "" }: { className?: string }) {
  if (!SHOW_EQUINE) return null;
  return (
    <section
      aria-labelledby="grant-heading"
      className={`rounded-lg border-l-4 border-accent bg-surface p-6 ${className}`}
    >
      <h2 id="grant-heading" className="text-2xl font-bold text-primary">
        {VETERAN_GRANT.title}
      </h2>
      <p className="mt-3 text-lg text-text">{VETERAN_GRANT.text}</p>
      <p className="mt-3 text-text">
        The {EQUINE_FEE.amount} {EQUINE_FEE.label} is waived for VA Community Care clients.
      </p>
    </section>
  );
}
