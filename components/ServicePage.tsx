import Link from "next/link";
import type { ReactNode } from "react";
import {
  getService,
  isOfferedByAllTherapists,
  isSpecialty,
  membersForService,
  splitByRole,
  type ServiceSlug,
} from "@/lib/content";
import AppointmentButton from "./AppointmentButton";
import PhoneLink from "./PhoneLink";
import PrescriberBlock from "./PrescriberBlock";
import TeamCard from "./TeamCard";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-14">
      <h2 id={`${id}-heading`} className="text-2xl font-bold text-primary md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-text">{children}</div>
    </section>
  );
}

/**
 * Shared service page: H1, intro, who it can help, what to expect, clinicians,
 * cost and insurance, then the closing band.
 */
export default function ServicePage({
  slug,
  title,
  intro,
  whoItHelps,
  whatToExpect,
  cost,
  extra,
  prescriberIsProvider = false,
}: {
  slug: ServiceSlug;
  title: string;
  intro: ReactNode;
  whoItHelps: ReactNode;
  whatToExpect: ReactNode;
  cost: ReactNode;
  /** Optional content after the cost section, such as the grant callout. */
  extra?: ReactNode;
  /** Medication management only: the prescriber is the main provider and fills the grid. */
  prescriberIsProvider?: boolean;
}) {
  const { therapists, prescribers } = splitByRole(membersForService(slug));
  const grid = prescriberIsProvider ? prescribers : therapists;
  const block = prescriberIsProvider ? [] : prescribers;
  const showSpecialty = isOfferedByAllTherapists(slug);
  const specialtyLabel = `${getService(slug)?.short} specialty`;
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-14">
        <Link
          href="/services"
          className="inline-flex min-h-6 items-center text-sm font-semibold text-accent-text underline underline-offset-2"
        >
          All services
        </Link>
        <div className="mt-6 max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight text-primary md:text-5xl">{title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-text">{intro}</div>
          <Section id="who" title="Who it can help">
            {whoItHelps}
          </Section>
          <Section id="expect" title="What to expect">
            {whatToExpect}
          </Section>
        </div>

        <section aria-labelledby="clinicians-heading" className="mt-16">
          <h2 id="clinicians-heading" className="text-2xl font-bold text-primary md:text-3xl">
            Clinicians who provide this
          </h2>
          {showSpecialty ? (
            <p className="mt-3 max-w-3xl text-muted">
              Each therapist has approaches they focus on most. Those marked {specialtyLabel} are listed first.
            </p>
          ) : null}
          <ul className="mt-8 flex flex-wrap gap-4 sm:gap-6">
            {grid.map((m) => (
              <TeamCard
                key={m.slug}
                member={m}
                headingLevel="h3"
                badge={showSpecialty && isSpecialty(m, slug) ? specialtyLabel : undefined}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              />
            ))}
          </ul>
        </section>
        <PrescriberBlock members={block} />

        <div className="max-w-3xl">
          <Section id="cost" title="Cost and insurance">
            {cost}
            <p>
              <Link
                href="/fees-insurance"
                className="inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2"
              >
                See fees and insurance
              </Link>
            </p>
          </Section>
          {extra}
        </div>
      </div>

      <section aria-labelledby="next-step-heading" className="on-dark border-t-2 border-accent bg-dark">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="next-step-heading" className="text-2xl font-bold text-dark-text md:text-3xl">
            Take the next step
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <AppointmentButton variant="accent" />
            <PhoneLink onDark />
          </div>
        </div>
      </section>
    </>
  );
}
