import type { Metadata } from "next";
import { Item, LegalShell, List, P, Phone, Section } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Our accessibility goal for this website, the features we build in, known limits, and how to get help or report a problem.",
};

export default function Page() {
  return (
    <LegalShell title="Accessibility" meta="Last reviewed: December 2026">
      <P className="mt-8">
        We want everyone to be able to use this website. Our goal is to meet the Web Content Accessibility Guidelines
        (WCAG) 2.2 at level AA.
      </P>

      <Section id="what-we-do" title="What we do">
        <List>
          <Item>Text alternatives for images</Item>
          <Item>Keyboard navigation</Item>
          <Item>Visible focus</Item>
          <Item>Sufficient color contrast</Item>
          <Item>A skip-to-content link</Item>
          <Item>Pages that work at large zoom and on small screens</Item>
        </List>
      </Section>

      <Section id="limits" title="Known limits">
        <P>Some content in our third-party client portal (TheraSoft) is outside our control.</P>
      </Section>

      <Section id="help" title="Need help or found a problem">
        <P>
          Call or text <Phone />. We will work with you to provide the information you need in another format.
        </P>
      </Section>
    </LegalShell>
  );
}
