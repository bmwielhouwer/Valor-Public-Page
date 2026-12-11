import type { Metadata } from "next";
import OfficeLink from "@/components/OfficeLink";
import ServicePage from "@/components/ServicePage";
import { INSURANCE_LINE, OFFICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medication Management",
  description:
    "Psychiatric evaluation and medication follow-up with our psychiatric nurse practitioner, in Grantsboro and by telehealth.",
};

export default function Page() {
  return (
    <ServicePage
      slug="medication-management"
      prescriberIsProvider
      title="Medication management"
      intro={
        <p>
          Psychiatric evaluation and medication follow-up with our psychiatric nurse practitioner,
          coordinated with your therapy when you are seeing one of our therapists.
        </p>
      }
      whoItHelps={
        <p>
          People with mental health conditions including depression, anxiety, and trauma-related
          symptoms.
        </p>
      }
      whatToExpect={
        <>
          <p>
            An initial evaluation, then follow-up visits to review how a medication is working and
            adjust as needed.
          </p>
          <p>
            Available in{" "}
            <OfficeLink office={OFFICES.grantsboro} show="name" className="text-accent-text" /> and
            by telehealth.
          </p>
        </>
      }
      cost={<p>{INSURANCE_LINE}</p>}
    />
  );
}
