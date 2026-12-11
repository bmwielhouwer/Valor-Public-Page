import type { ReactNode } from "react";
import { membersFor, type AudienceId, type ServiceId, servicesFor } from "@/lib/content";
import AppointmentButton from "./AppointmentButton";
import PhoneLink from "./PhoneLink";
import TeamCard from "./TeamCard";

/** A content section on an audience page. */
export function AudienceSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-14">
      <h2 id={`${id}-heading`} className="text-2xl font-bold text-primary md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-text">{children}</div>
    </section>
  );
}

export function ServiceList({ ids }: { ids: ServiceId[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {servicesFor(ids).map((s) => (
        <li key={s.title} className="rounded-lg border border-border bg-surface p-5">
          <h3 className="text-lg font-bold text-primary">{s.title}</h3>
          <p className="mt-2 text-base text-text">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Shared layout: H1, intro, sections, clinician grid, closing band. */
export default function AudiencePage({
  audience,
  title,
  intro,
  children,
}: {
  audience: AudienceId;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  const members = membersFor(audience);
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 md:pt-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight text-primary md:text-5xl">{title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-text">{intro}</div>
          {children}
        </div>

        <section aria-labelledby="clinicians-heading" className="mt-16">
          <h2 id="clinicians-heading" className="text-2xl font-bold text-primary md:text-3xl">
            Clinicians who focus on this work
          </h2>
          <ul className="mt-8 flex flex-wrap gap-4 sm:gap-6">
            {members.map((m) => (
              <TeamCard
                key={m.slug}
                member={m}
                headingLevel="h3"
                className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              />
            ))}
          </ul>
        </section>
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
