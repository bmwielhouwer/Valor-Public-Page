import type { Metadata } from "next";
import Link from "next/link";
import { List, P, Section } from "@/components/Legal";
import ProfessionalContact from "@/components/ProfessionalContact";
import ProfessionalShell from "@/components/ProfessionalShell";
import { EMDR_CONSULTATION as C, getProfessionalPage } from "@/lib/content";

const page = getProfessionalPage("emdr-consultation");

export const metadata: Metadata = { title: page.title, description: page.summary };

export default function Page() {
  return (
    <ProfessionalShell title={page.title}>
      <Section id="who" title={C.whoHeading}>
        <P>{C.who}</P>
      </Section>

      <Section id="consultant" title={C.consultantHeading}>
        <P>
          Consultation is provided by{" "}
          <Link
            href={`/team/${C.consultantSlug}`}
            className="inline-flex min-h-6 items-center font-semibold underline underline-offset-2 hover:decoration-2"
          >
            {C.consultantName}
          </Link>
          , {C.consultantCredentials}.
        </P>
        <P>{C.consultantBackground}</P>
      </Section>

      <Section id="covers" title={C.coversHeading}>
        <List>
          {C.covers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      </Section>

      <Section id="format" title={C.formatHeading}>
        <P>{C.format}</P>
      </Section>

      <ProfessionalContact />
    </ProfessionalShell>
  );
}
