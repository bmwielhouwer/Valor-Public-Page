import type { Metadata } from "next";
import AudiencePage, { AudienceSection, ServiceList } from "@/components/AudiencePage";
import GrantCallout from "@/components/GrantCallout";
import { SERVICE_FIRST_SESSION } from "@/lib/content";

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

      <GrantCallout className="mt-14" />

      <AudienceSection id="help" title="How we help">
        <ServiceList ids={["emdr", "cbt", "tfcbt", "medication-management", "telehealth"]} />
      </AudienceSection>
    </AudiencePage>
  );
}
