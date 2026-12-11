import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { INSURANCE_LINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "EMDR Therapy",
  description:
    "EMDR therapy for PTSD, anxiety, grief, and other effects of painful experiences, in person and by telehealth in North Carolina.",
};

export default function Page() {
  return (
    <ServicePage
      slug="emdr"
      title="EMDR therapy"
      intro={
        <>
          <p>
            Eye Movement Desensitization and Reprocessing (EMDR) is an evidence-based therapy that
            helps the brain reprocess distressing memories so they carry less emotional weight. You
            do not have to describe every detail of what happened.
          </p>
          <p>
            Our founder is EMDR certified and an approved EMDR consultant. EMDR is available in
            person and by telehealth.
          </p>
        </>
      }
      whoItHelps={
        <p>
          PTSD, anxiety, depression, grief, phobias, chronic stress, and other difficulties rooted
          in painful experiences.
        </p>
      }
      whatToExpect={
        <>
          <p>
            EMDR follows eight phases: history, preparation, assessment, desensitization,
            installation, body scan, closure, and reevaluation.
          </p>
          <p>Early sessions focus on building coping skills before any memory work begins.</p>
          <p>
            Reprocessing uses bilateral stimulation, such as guided eye movements, alternating taps,
            or tones.
          </p>
        </>
      }
      cost={<p>{INSURANCE_LINE}</p>}
    />
  );
}
