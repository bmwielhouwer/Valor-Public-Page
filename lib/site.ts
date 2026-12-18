import { PRACTICE } from "./content";

export const APPOINTMENT_URL =
  "https://secure.therasoftonline.com/TMS/PreRegistration.aspx?Type=EN&CompanyCode=75055058060062062&CNID=63055057054059063&CNEN=Y";

// Contact facts live in lib/content.ts; these aliases keep existing imports working.
export const PHONE_DISPLAY = PRACTICE.phone.display;
export const PHONE_TEL = PRACTICE.phone.tel;
export const FAX_DISPLAY = PRACTICE.fax;

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/veterans", label: "Veterans" },
  { href: "/first-responders", label: "First Responders" },
  { href: "/team", label: "Team" },
  { href: "/locations", label: "Locations" },
  { href: "/fees-insurance", label: "Fees & Insurance" },
  { href: "/professionals", label: "For Professionals" },
] as const;
