import Link from "next/link";
import Crest from "./Crest";
import CrisisText from "./CrisisText";
import { OFFICE_LIST, PRACTICE, PROFESSIONALS_FOOTER } from "@/lib/content";
import { FAX_DISPLAY, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import OfficeLink from "./OfficeLink";

const LEGAL_LINKS = [
  { href: "/privacy-practices", label: "Notice of Privacy Practices" },
  { href: "/privacy", label: "Website Privacy Policy" },
  { href: "/accessibility", label: "Accessibility" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-dark text-dark-text">
      <section
        aria-labelledby="crisis-heading"
        className="border-b-4 border-accent bg-surface text-text"
      >
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h2 id="crisis-heading" className="text-lg font-bold text-primary">
            Crisis support
          </h2>
          <p className="mt-2 max-w-3xl">
            <CrisisText />
          </p>
        </div>
      </section>

      <div className="on-dark mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Crest size={64} className="mb-4 h-16 w-16" />
          <h2 className="font-heading text-lg font-bold">Contact</h2>
          <ul className="mt-3 space-y-1">
            <li>
              Phone:{" "}
              <a href={PHONE_TEL} className="inline-flex min-h-6 items-center underline underline-offset-2">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>Fax: {FAX_DISPLAY}</li>
            <li>
              Email:{" "}
              <a
                href={`mailto:${PRACTICE.email}`}
                className="inline-flex min-h-6 items-center break-all underline underline-offset-2"
              >
                {PRACTICE.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-lg font-bold">Offices</h2>
          <ul className="mt-3 space-y-3">
            {OFFICE_LIST.map((office) => (
              <li key={office.id}>
                <span className="block font-semibold">{office.name}</span>
                <OfficeLink office={office} />
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="For Professionals">
          <h2 className="font-heading text-lg font-bold">{PROFESSIONALS_FOOTER.heading}</h2>
          <ul className="mt-3 space-y-1">
            {PROFESSIONALS_FOOTER.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-6 items-center underline underline-offset-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="font-heading text-lg font-bold">Policies</h2>
          <ul className="mt-3 space-y-1">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-6 items-center underline underline-offset-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-dark-muted">
        © 2026 Valor Horses for Heroes. Preview build.
      </p>
    </footer>
  );
}
