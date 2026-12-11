import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import AppointmentButton from "@/components/AppointmentButton";
import Crest from "@/components/Crest";
import OfficeLink from "@/components/OfficeLink";
import PhoneLink from "@/components/PhoneLink";
import {
  FEES,
  INSURANCE,
  OFFICE_LIST,
  PRACTICE,
  SHOW_EQUINE,
  VETERAN_GRANT,
} from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Trauma Therapy for Veterans and First Responders | Valor Horses for Heroes" },
  description:
    "Trauma therapy, including EMDR and CBT, for veterans, first responders, and survivors in eastern North Carolina and by telehealth.",
};

/** "Grantsboro, Jacksonville, and Morganton" built from the office list. */
function listOfNames(names: string[]) {
  if (names.length < 3) return names.join(" and ");
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

const AUDIENCES = [
  {
    title: "Veterans and Military",
    href: "/veterans",
    linkText: "Care for veterans and military",
    text: "Care from clinicians who have served, including Navy and Marine Corps veterans. We accept VA Community Care and TRICARE by direct referral.",
  },
  {
    title: "First Responders",
    href: "/first-responders",
    linkText: "Care for first responders",
    text: "Support for law enforcement, firefighters, EMS, and dispatchers who carry the weight of the job home.",
  },
  {
    title: "Survivors",
    href: "/survivors",
    linkText: "Care for survivors",
    text: "Trauma-focused care for survivors of domestic and intimate partner violence and physical or sexual assault.",
  },
];

const SERVICES = [
  {
    title: "EMDR",
    text: "A structured therapy that helps the mind process traumatic memories so they feel less overwhelming.",
  },
  {
    title: "Cognitive Behavioral Therapy",
    text: "Practical work on the thoughts and patterns that keep trauma symptoms in place.",
  },
  {
    title: "Medication Management",
    text: "Medication evaluation and follow-up with our psychiatric nurse practitioner.",
  },
  {
    title: "Telehealth",
    text: "Sessions from home for clients anywhere in North Carolina.",
  },
  ...(SHOW_EQUINE
    ? [
        {
          title: "Equine-Assisted Psychotherapy",
          text: "Ground-based sessions with a licensed therapist and an equine specialist. No riding involved.",
        },
      ]
    : []),
];

/** Card fill that contrasts with the section it sits in. */
const alt = (tone: "bg" | "surface") => (tone === "bg" ? "bg-surface" : "bg-bg");

const cardLink =
  "mt-4 inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2 hover:decoration-2";

function Section({
  id,
  tone,
  children,
}: {
  id: string;
  tone: "bg" | "surface";
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={tone === "bg" ? "bg-bg" : "bg-surface"}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">{children}</div>
    </section>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={`${id}-heading`} className="text-3xl font-bold text-primary md:text-4xl">
      {children}
    </h2>
  );
}

export default function Home() {
  const officeNames = listOfNames(OFFICE_LIST.map((o) => o.name));
  const therapies = SHOW_EQUINE
    ? "EMDR, CBT, and equine-assisted psychotherapy"
    : "EMDR and CBT";
  const militaryFee = FEES.find((f) => f.note)?.note;

  const sections: { id: string; render: (tone: "bg" | "surface") => ReactNode }[] = [
    {
      id: "who",
      render: (tone) => (
        <Section id="who" tone={tone}>
          <SectionHeading id="who">Who we serve</SectionHeading>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.href} className={`flex flex-col rounded-lg border border-border border-t-4 border-t-accent p-6 ${alt(tone)}`}>
                <h3 className="text-xl font-bold text-primary">{a.title}</h3>
                <p className="mt-3 flex-1 text-text">{a.text}</p>
                <Link href={a.href} className={cardLink}>
                  {a.linkText}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ),
    },
    {
      id: "help",
      render: (tone) => (
        <Section id="help" tone={tone}>
          <SectionHeading id="help">How we help</SectionHeading>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.title} className={`flex flex-col rounded-lg border border-border p-6 ${alt(tone)}`}>
                <h3 id={`svc-${i}`} className="text-xl font-bold text-primary">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-text">{s.text}</p>
                <Link href="/services" aria-describedby={`svc-${i}`} className={cardLink}>
                  About our services
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ),
    },
    ...(SHOW_EQUINE
      ? [
          {
            id: "grant",
            render: (tone: "bg" | "surface") => (
              <Section id="grant" tone={tone}>
                <div className="border-l-4 border-accent pl-6">
                  <h2 id="grant-heading" className="text-2xl font-bold text-primary md:text-3xl">
                    {VETERAN_GRANT.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-lg text-text">{VETERAN_GRANT.text}</p>
                  <a href={PRACTICE.phone.tel} className={cardLink}>
                    Ask about eligibility
                    <span className="sr-only">: {PRACTICE.phone.label.toLowerCase()} {PRACTICE.phone.display}</span>
                  </a>
                </div>
              </Section>
            ),
          },
        ]
      : []),
    {
      id: "insurance",
      render: (tone) => (
        <Section id="insurance" tone={tone}>
          <SectionHeading id="insurance">Insurance and payment</SectionHeading>
          <h3 className="mt-8 text-lg font-bold text-primary">Plans we accept</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {INSURANCE.accepted.map((plan) => (
              <li
                key={plan}
                className={`rounded-full border border-border px-4 py-1.5 text-sm font-semibold text-text ${alt(tone)}`}
              >
                {plan}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">{INSURANCE.medicaid}</p>
          <h3 className="mt-10 text-lg font-bold text-primary">Self-pay rates</h3>
          <dl className={`mt-3 max-w-2xl divide-y divide-border rounded-lg border border-border ${alt(tone)}`}>
            {FEES.map((fee) => (
              <div key={fee.label} className="flex items-baseline justify-between gap-6 p-4">
                <dt className="text-text">{fee.label}</dt>
                <dd className="font-bold text-primary">{fee.amount}</dd>
              </div>
            ))}
            {militaryFee ? (
              <div className="p-4">
                <dt className="sr-only">Military, veteran, and first responder rate</dt>
                <dd className="text-text">{militaryFee} for the first session.</dd>
              </div>
            ) : null}
          </dl>
          <Link href="/fees-insurance" className={cardLink}>
            See full fees and policies
          </Link>
        </Section>
      ),
    },
    {
      id: "start",
      render: (tone) => (
        <Section id="start" tone={tone}>
          <SectionHeading id="start">Getting started</SectionHeading>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              `Request an appointment online or call or text ${PRACTICE.phone.display}.`,
              "Complete your registration in our secure client portal. We never ask you to email forms.",
              "Bring your insurance card and photo ID to your first visit, or join by telehealth.",
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-contrast"
                >
                  {i + 1}
                </span>
                <p className="pt-1.5 text-text">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <AppointmentButton />
          </div>
        </Section>
      ),
    },
    {
      id: "offices",
      render: (tone) => (
        <Section id="offices" tone={tone}>
          <SectionHeading id="offices">Our offices</SectionHeading>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {OFFICE_LIST.map((office) => (
              <li key={office.id} className={`rounded-lg border border-border p-6 ${alt(tone)}`}>
                <h3 className="text-xl font-bold text-primary">{office.name}</h3>
                <p className="mt-2">
                  <OfficeLink office={office} className="text-text" />
                </p>
                <p className="mt-4 text-sm text-muted">
                  {PRACTICE.hours.days}
                  <br />
                  {PRACTICE.hours.closed}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text">Telehealth available across North Carolina.</p>
          <Link href="/locations" className={cardLink}>
            Directions and details
          </Link>
        </Section>
      ),
    },
  ];

  return (
    <>
      <section className="on-dark border-b-2 border-accent bg-dark">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_auto] md:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-dark-text md:text-5xl">
              Trauma therapy for veterans, first responders, and survivors in eastern North Carolina
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-dark-muted">
              Specialized trauma therapy, including {therapies}, in {officeNames}, and by telehealth
              across North Carolina.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <AppointmentButton variant="accent" />
              <PhoneLink onDark />
            </div>
          </div>
          <Crest
            size={360}
            preload
            className="mx-auto h-auto w-full max-w-[240px] md:max-w-[340px]"
          />
        </div>
      </section>
      {sections.map((s, i) => (
        <div key={s.id}>{s.render(i % 2 === 0 ? "surface" : "bg")}</div>
      ))}
    </>
  );
}
