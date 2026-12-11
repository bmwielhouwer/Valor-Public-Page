import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { INSURANCE_LINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cognitive Behavioral Therapy",
  description:
    "Cognitive Behavioral Therapy and trauma-focused CBT for anxiety, depression, trauma, and stress, in person and by telehealth in North Carolina.",
};

export default function Page() {
  return (
    <ServicePage
      slug="cbt"
      title="Cognitive Behavioral Therapy"
      intro={
        <>
          <p>
            CBT is built on the connection between thoughts, emotions, and behavior. You and your
            therapist identify patterns that keep you stuck and build practical skills to change
            them.
          </p>
          <p>
            Led by Michael McClain, LCSW, our Director of Cognitive Behavioral Therapy Services.
          </p>
        </>
      }
      whoItHelps={
        <p>
          Anxiety, depression, trauma, stress, OCD, substance use, life transitions, relationship
          difficulties, and low self-esteem.
        </p>
      }
      whatToExpect={
        <>
          <p>
            Structured sessions with clear goals, skills practice between sessions, and regular
            check-ins on progress.
          </p>
          <p>CBT may be combined with EMDR. Trauma-focused CBT (TF-CBT) is also offered.</p>
        </>
      }
      cost={<p>{INSURANCE_LINE}</p>}
    />
  );
}
