import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { INSURANCE_LINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Telehealth Therapy",
  description:
    "Secure video therapy sessions from home for clients located anywhere in North Carolina.",
};

export default function Page() {
  return (
    <ServicePage
      slug="telehealth"
      title="Telehealth therapy"
      intro={<p>Secure video sessions from home, available to clients anywhere in North Carolina.</p>}
      whoItHelps={
        <p>
          Clients located in North Carolina who would rather meet from home, including those who
          live far from one of our offices.
        </p>
      }
      whatToExpect={
        <>
          <p>
            You need a private space, a device with a camera and microphone, and a reliable internet
            connection.
          </p>
          <p>You must be located in North Carolina at the time of your session.</p>
          <p>The same confidentiality protections apply as in person.</p>
        </>
      }
      cost={<p>{INSURANCE_LINE}</p>}
    />
  );
}
