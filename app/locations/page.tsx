import type { Metadata } from "next";
import AppointmentButton from "@/components/AppointmentButton";
import OfficeLink from "@/components/OfficeLink";
import PhoneLink from "@/components/PhoneLink";
import { OFFICE_DIRECTIONS, OFFICE_LIST, PRACTICE, TELEHEALTH_LABEL } from "@/lib/content";

export const metadata: Metadata = { title: "Locations" };

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">Locations</h1>

      <section aria-labelledby="hours-heading" className="mt-8 rounded-lg border border-border bg-surface p-6">
        <h2 id="hours-heading" className="text-xl font-bold text-primary">
          Hours for all offices
        </h2>
        <ul className="mt-3 space-y-1 text-text">
          <li>{PRACTICE.hours.days}</li>
          <li>{PRACTICE.hours.closed}</li>
          <li>{PRACTICE.hours.evenings}</li>
        </ul>
      </section>

      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {OFFICE_LIST.map((office) => (
          <li key={office.id} className="rounded-lg border-t-4 border-accent bg-surface p-6">
            <h2 className="text-xl font-bold text-primary">{office.name}</h2>
            <p className="mt-2 text-text">
              <OfficeLink office={office} className="text-accent-text" />
            </p>
            {OFFICE_DIRECTIONS[office.id] ? (
              <p className="mt-3 text-muted">{OFFICE_DIRECTIONS[office.id]}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <section aria-labelledby="telehealth-heading" className="mt-8">
        <h2 id="telehealth-heading" className="text-xl font-bold text-primary">
          {TELEHEALTH_LABEL}
        </h2>
        <p className="mt-2 text-text">Many of our clinicians also see clients by telehealth.</p>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
        <AppointmentButton />
        <PhoneLink />
      </div>
    </div>
  );
}
