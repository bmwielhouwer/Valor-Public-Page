import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell, P, Phone, Section } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Website Privacy Policy",
  description:
    "What this website collects, how appointment requests through our client portal are handled, and who to contact with questions.",
};

const link = "inline-flex min-h-6 items-center underline underline-offset-2 hover:decoration-2";

export default function Page() {
  return (
    <LegalShell title="Website Privacy Policy" meta="Last updated: December 2026">
      <Section id="covers" title="What this policy covers">
        <P>
          This policy covers this website only. Your health information is covered by our{" "}
          <Link href="/privacy-practices" className={link}>
            Notice of Privacy Practices
          </Link>
          .
        </P>
      </Section>

      <Section id="collect" title="What we collect">
        <P>
          This website has no contact forms, does not use cookies for tracking, and does not use advertising or
          analytics trackers.
        </P>
        <P>
          Our hosting provider keeps standard server logs, such as IP address, browser type, and pages requested, for
          security and reliability.
        </P>
      </Section>

      <Section id="scheduling" title="Scheduling and registration">
        <P>
          The Request an appointment button takes you to our secure client portal, operated by TheraSoft. Information
          you enter there is handled under our Notice of Privacy Practices, not this website.
        </P>
        <P>We never ask you to send health information by email.</P>
      </Section>

      <Section id="links" title="Links to other sites">
        <P>Google Maps links and crisis hotline links go to sites we do not control.</P>
      </Section>

      <Section id="changes" title="Changes">
        <P>We may update this policy. The date at the top of this page shows when it last changed.</P>
      </Section>

      <Section id="questions" title="Questions">
        <P>
          Call or text <Phone />.
        </P>
      </Section>
    </LegalShell>
  );
}
