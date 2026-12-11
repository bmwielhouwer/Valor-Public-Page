import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GrantCallout from "@/components/GrantCallout";
import OfficeLink from "@/components/OfficeLink";
import ServicePage from "@/components/ServicePage";
import { EQUINE_FEE, OFFICES, SHOW_EQUINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Equine-Assisted Psychotherapy",
  description:
    "Ground-based equine-assisted psychotherapy following the Eagala model. No riding and no horse experience needed. Offered in Grantsboro.",
};

export default function Page() {
  if (!SHOW_EQUINE) notFound();
  return (
    <ServicePage
      slug="equine-assisted-psychotherapy"
      title="Equine-assisted psychotherapy"
      intro={
        <p>
          Ground-based therapy sessions with horses, led by a licensed mental health professional
          and an EAGALA-certified Equine Specialist, following the Eagala model. No riding is
          involved, and no horse experience is needed.
        </p>
      }
      whoItHelps={
        <p>
          Children, adolescents, adults, couples, families, and groups working through trauma,
          PTSD, anxiety, depression, grief, stress, relationship concerns, and emotional
          regulation.
        </p>
      }
      whatToExpect={
        <>
          <p>Most individual sessions are about an hour and take place mostly outdoors.</p>
          <p>You will never be pressured to touch or approach a horse before you are ready.</p>
          <p>Wear comfortable clothes, closed-toe shoes, and dress for the weather.</p>
          <p>
            Offered in{" "}
            <OfficeLink office={OFFICES.grantsboro} show="name" className="text-accent-text" />{" "}
            only.
          </p>
        </>
      }
      cost={
        <p>
          The {EQUINE_FEE.label} is {EQUINE_FEE.amount}. {EQUINE_FEE.note}
        </p>
      }
      extra={<GrantCallout className="mt-10" />}
    />
  );
}
