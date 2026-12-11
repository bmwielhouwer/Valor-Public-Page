import type { Metadata } from "next";
import Link from "next/link";
import AppointmentButton from "@/components/AppointmentButton";
import PhoneLink from "@/components/PhoneLink";
import { SERVICES, serviceHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Trauma therapy services at Valor Horses for Heroes, including EMDR, CBT, medication management, and telehealth across North Carolina.",
};

export default function Page() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 md:pt-16">
        <h1 className="text-4xl font-bold text-primary md:text-5xl">Our services</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-text">
          We offer trauma-focused therapy and psychiatric care in person and by telehealth. Choose
          a service to learn who it can help, what to expect, and which clinicians provide it.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug} className="flex flex-col rounded-lg border border-border bg-surface p-6">
              <h2 className="text-xl font-bold text-primary">{s.name}</h2>
              <p className="mt-3 flex-1 text-text">{s.summary}</p>
              <Link
                href={serviceHref(s.slug)}
                className="mt-4 inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2 hover:decoration-2"
              >
                Learn more about {s.short}
              </Link>
            </li>
          ))}
        </ul>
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
