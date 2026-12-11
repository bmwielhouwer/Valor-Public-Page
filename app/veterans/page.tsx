import type { Metadata } from "next";
import AudiencePage, { AudienceSection, ServiceList } from "@/components/AudiencePage";
import { EQUINE_FEE, SERVICE_FIRST_SESSION, SHOW_EQUINE, VETERAN_GRANT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Therapy for Veterans and Military Families",
  description:
    "Trauma therapy for veterans, service members, and military families, with clinicians who have served. VA Community Care and TRICARE by referral.",
};

export default function Page() {
  return (
    <AudiencePage
      audience="veterans"
      title="Therapy for veterans, service members, and military families"
      intro={
        <p>
          Several of our clinicians have served, including a Navy Independent Duty Corpsman with
          four deployments, a former Navy medical officer, and a retired Marine Corps Master
          Sergeant. We work with active duty service members, Guard and Reserve, veterans, and
          their families.
        </p>
      }
    >
      <AudienceSection id="paying" title="Paying for care">
        <dl className="space-y-5">
          <div>
            <dt className="font-bold text-primary">VA Community Care</dt>
            <dd className="mt-1">
              We are part of the VA Community Care Network through Optum. Veterans need a referral
              from the VA first. Ask your VA provider or your VA community care office to refer you
              to Valor Horses for Heroes.
            </dd>
          </div>
          <div>
            <dt className="font-bold text-primary">TRICARE</dt>
            <dd className="mt-1">Accepted by direct referral only.</dd>
          </div>
          <div>
            <dt className="font-bold text-primary">Self-pay</dt>
            <dd className="mt-1">
              The first session is {SERVICE_FIRST_SESSION} for military members and veterans.
            </dd>
          </div>
        </dl>
      </AudienceSection>

      {SHOW_EQUINE ? (
        <section
          aria-labelledby="grant-heading"
          className="mt-14 rounded-lg border-l-4 border-accent bg-surface p-6"
        >
          <h2 id="grant-heading" className="text-2xl font-bold text-primary">
            {VETERAN_GRANT.title}
          </h2>
          <p className="mt-3 text-lg text-text">{VETERAN_GRANT.text}</p>
          <p className="mt-3 text-text">
            The {EQUINE_FEE.amount} {EQUINE_FEE.label} is waived for VA Community Care clients.
          </p>
        </section>
      ) : null}

      <AudienceSection id="help" title="How we help">
        <ServiceList ids={["emdr", "cbt", "tfcbt", "medication", "telehealth"]} />
      </AudienceSection>
    </AudiencePage>
  );
}
