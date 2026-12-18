import type { Metadata } from "next";
import ProfessionalContact from "@/components/ProfessionalContact";
import ProfessionalShell from "@/components/ProfessionalShell";
import { CONTINUING_EDUCATION as CE, getProfessionalPage } from "@/lib/content";

const page = getProfessionalPage("continuing-education");

export const metadata: Metadata = { title: page.title, description: page.summary };

export default function Page() {
  return (
    <ProfessionalShell title={page.title} intro={CE.intro}>
      <ProfessionalContact id="notify" heading={CE.notifyHeading} text={CE.notify} />
    </ProfessionalShell>
  );
}
