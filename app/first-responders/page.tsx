import type { Metadata } from "next";
import Link from "next/link";
import AudiencePage, { AudienceSection, ServiceList } from "@/components/AudiencePage";
import { INSURANCE, SERVICE_FIRST_SESSION } from "@/lib/content";

export const metadata: Metadata = {
  title: "Therapy for First Responders",
  description:
    "Trauma therapy for law enforcement officers, firefighters, and EMS in eastern North Carolina and by telehealth.",
};

export default function Page() {
  return (
    <AudiencePage
      audience="first-responders"
      title="Therapy for first responders"
      intro={
        <p>
          For law enforcement officers, firefighters, and EMS. Our founder spent more than ten
          years as a volunteer firefighter and has worked alongside law enforcement on mental
          health crisis calls.
        </p>
      }
    >
      <AudienceSection id="privacy" title="Your privacy">
        <p>
          We do not share your information with your department or employer without your written
          authorization, except where the law requires it.
        </p>
        <p>
          <Link
            href="/privacy-practices"
            className="inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2"
          >
            Read our Notice of Privacy Practices
          </Link>
        </p>
      </AudienceSection>

      <AudienceSection id="help" title="How we help">
        <ServiceList ids={["emdr", "cbt", "tfcbt", "telehealth"]} />
      </AudienceSection>

      <AudienceSection id="payment" title="Payment">
        <p>The first session is {SERVICE_FIRST_SESSION} for first responders who self-pay.</p>
        <div>
          <h3 className="text-lg font-bold text-primary">Insurance we accept</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {INSURANCE.accepted.map((plan) => (
              <li
                key={plan}
                className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-semibold text-text"
              >
                {plan}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-base text-muted">{INSURANCE.medicaid}</p>
        </div>
      </AudienceSection>
    </AudiencePage>
  );
}
