import Link from "next/link";
import Crest from "./Crest";
import { OFFICE_LIST } from "@/lib/content";
import { FAX_DISPLAY, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import OfficeLink from "./OfficeLink";

const LEGAL_LINKS = [
  { href: "/privacy-practices", label: "Notice of Privacy Practices" },
  { href: "/privacy", label: "Privacy Policy" },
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
            If you are in crisis, call or text{" "}
            <a href="tel:988" className="inline-flex min-h-6 min-w-6 items-center justify-center font-bold underline underline-offset-2">988</a>.
            Veterans: dial 988 then press 1, or text{" "}
            <a href="sms:838255" className="inline-flex min-h-6 min-w-6 items-center justify-center font-bold underline underline-offset-2">838255</a>.
            In an emergency, call{" "}
            <a href="tel:911" className="inline-flex min-h-6 min-w-6 items-center justify-center font-bold underline underline-offset-2">911</a>.
            Valor Horses for Heroes is not a crisis service.
          </p>
        </div>
      </section>

      <div className="on-dark mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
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
