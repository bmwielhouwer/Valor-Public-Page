import type { Metadata } from "next";
import { List, P, Section } from "@/components/Legal";
import ProfessionalContact from "@/components/ProfessionalContact";
import ProfessionalShell from "@/components/ProfessionalShell";
import { getProfessionalPage, INTERNSHIPS as I, internshipExposure } from "@/lib/content";

const page = getProfessionalPage("internships");

export const metadata: Metadata = { title: page.title, description: page.summary };

export default function Page() {
  return (
    <ProfessionalShell title={page.title} intro={I.intro}>
      <Section id="setting" title={I.settingHeading}>
        <P>{I.setting}</P>
      </Section>

      <Section id="exposure" title={I.exposureHeading}>
        <List>
          {internshipExposure().map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      </Section>

      <Section id="supervision" title={I.supervisionHeading}>
        <P>{I.supervision}</P>
      </Section>

      <ProfessionalContact id="apply" heading={I.applyHeading} text={I.apply} />
    </ProfessionalShell>
  );
}
