import manifest from "@/public/team/manifest.json";

import { SHOW_EQUINE } from "./flags";

export { SHOW_EQUINE };

/* ------------------------------------------------------------------ */
/* Offices                                                             */
/* ------------------------------------------------------------------ */

const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export type PhysicalOfficeId = "grantsboro" | "jacksonville" | "morganton";
export type OfficeId = PhysicalOfficeId | "telehealth";

export type PhysicalOffice = {
  id: PhysicalOfficeId;
  name: string;
  address: string;
  mapsUrl: string;
};

function office(id: PhysicalOfficeId, name: string, address: string): PhysicalOffice {
  return { id, name, address, mapsUrl: mapsUrl(address) };
}

/** Every physical office. Any address shown on the site must render through OfficeLink. */
export const OFFICES: Record<PhysicalOfficeId, PhysicalOffice> = {
  grantsboro: office("grantsboro", "Grantsboro", "1303 NC 306 Hwy S, Grantsboro, NC 28529"),
  jacksonville: office(
    "jacksonville",
    "Jacksonville",
    "3466 Henderson Drive, Suite A, Jacksonville, NC 28546",
  ),
  morganton: office("morganton", "Morganton", "210 Valdese Ave, Morganton, NC 28655"),
};

export const OFFICE_LIST: PhysicalOffice[] = [
  OFFICES.grantsboro,
  OFFICES.jacksonville,
  OFFICES.morganton,
];

export const TELEHEALTH_LABEL = "Telehealth";

export function isPhysicalOffice(id: OfficeId): id is PhysicalOfficeId {
  return id !== "telehealth";
}

/* ------------------------------------------------------------------ */
/* Practice                                                            */
/* ------------------------------------------------------------------ */

export const PRACTICE = {
  name: "Valor Horses for Heroes",
  legalName: "Valor Horses for Heroes, PLLC",
  phone: { display: "252-631-8150", tel: "tel:+12526318150", label: "Call or text" },
  fax: "252-458-2265",
  email: "valorhorsesforheroes@gmail.com",
  hours: {
    days: "Tuesday to Saturday, 9 AM to 6 PM",
    closed: "Closed Sunday and Monday",
    evenings: "Evening appointments available with some clinicians",
  },
  crisis:
    "Current clients: contact your provider directly. If you are in crisis, call or text 988. Veterans: dial 988 then press 1, or text 838255. In an emergency, call 911.",
} as const;

/** Contact and effective date for the Notice of Privacy Practices. Owners approved this notice. */
export const PRIVACY_NOTICE = {
  officer: "Kenneth Palmer, MSW, LCSW",
  effectiveDate: "December 18, 2026",
} as const;

/** Directions shown with an office. Not every office has them. */
export const OFFICE_DIRECTIONS: Partial<Record<PhysicalOfficeId, string>> = {
  grantsboro: "The main office is the house at the end of the drive.",
  jacksonville:
    "The sign out front is for a realtor office. Use the side door by the ramp and stairs.",
};

/* ------------------------------------------------------------------ */
/* Fees and insurance                                                  */
/* ------------------------------------------------------------------ */

export type FeeLine = { label: string; amount: string; note?: string };

/** First session self-pay rate for military, veterans, and first responders. */
export const SERVICE_FIRST_SESSION = "$100";

export const FEES: FeeLine[] = [
  {
    label: "New client first session (self-pay)",
    amount: "$150",
    note: `Military, veterans, and first responders: ${SERVICE_FIRST_SESSION}`,
  },
  { label: "Follow-up session (self-pay)", amount: "$100" },
];

/** Only shown when SHOW_EQUINE is true. */
export const EQUINE_FEE: FeeLine = {
  label: "Equine Specialist fee",
  amount: "$50",
  note: "May not be covered by insurance. Waived for VA Community Care clients.",
};

/** Only shown when SHOW_EQUINE is true. */
export const VETERAN_GRANT = {
  title: "Veteran Trauma Therapy Grant",
  text: "Eligible veterans may receive up to 8 weekly equine-assisted sessions (individual, couples, or family) at no cost.",
} as const;

export const INSURANCE = {
  accepted: [
    "Aetna",
    "Blue Cross Blue Shield",
    "Medcost",
    "Optum / VA Community Care",
    "TRICARE (direct referral only)",
  ],
  medicaid: "If Medicaid is primary or secondary, sessions are billed as self-pay.",
} as const;

/** "a, b, and c" */
export function joinList(items: readonly string[]): string {
  if (items.length < 3) return items.join(" and ");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/** One-line insurance summary used on service pages. */
export const INSURANCE_LINE = `We accept ${joinList(INSURANCE.accepted)}. Self-pay rates are also available.`;

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

/** Services that have their own page under /services. */
export type ServiceSlug =
  | "emdr"
  | "cbt"
  | "medication-management"
  | "telehealth"
  | "equine-assisted-psychotherapy";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Lowercase form for running text, e.g. "Learn more about telehealth". */
  short: string;
  summary: string;
  equine?: boolean;
};

const ALL_SERVICES: Service[] = [
  {
    slug: "emdr",
    name: "EMDR",
    short: "EMDR",
    summary:
      "A structured therapy that helps the mind process traumatic memories so they feel less overwhelming.",
  },
  {
    slug: "cbt",
    name: "Cognitive Behavioral Therapy",
    short: "CBT",
    summary: "Practical work on the thoughts and patterns that keep trauma symptoms in place.",
  },
  {
    slug: "medication-management",
    name: "Medication Management",
    short: "medication management",
    summary: "Medication evaluation and follow-up with our psychiatric nurse practitioner.",
  },
  {
    slug: "telehealth",
    name: "Telehealth",
    short: "telehealth",
    summary: "Sessions from home for clients anywhere in North Carolina.",
  },
  {
    slug: "equine-assisted-psychotherapy",
    name: "Equine-Assisted Psychotherapy",
    short: "equine-assisted psychotherapy",
    summary:
      "Ground-based sessions with a licensed therapist and an equine specialist. No riding involved.",
    equine: true,
  },
];

/** Every service with a page. The equine service is dropped when SHOW_EQUINE is false. */
export const SERVICES: Service[] = ALL_SERVICES.filter((s) => SHOW_EQUINE || !s.equine);

export function getService(slug: ServiceSlug): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function serviceHref(slug: ServiceSlug): string {
  return `/services/${slug}`;
}

/** Cards used on the home and audience pages. TF-CBT has no page of its own and links to CBT. */
export type ServiceCardId = ServiceSlug | "tfcbt";

export type ServiceCard = { title: string; short: string; text: string; href: string };

export function serviceCards(ids: ServiceCardId[]): ServiceCard[] {
  return ids.flatMap((id): ServiceCard[] => {
    if (id === "tfcbt") {
      return [
        {
          title: "Trauma-Focused CBT",
          short: "trauma-focused CBT",
          text: "A structured form of CBT that builds coping skills and works through traumatic memories step by step.",
          href: serviceHref("cbt"),
        },
      ];
    }
    const s = getService(id);
    return s ? [{ title: s.name, short: s.short, text: s.summary, href: serviceHref(s.slug) }] : [];
  });
}

/* ------------------------------------------------------------------ */
/* Survivor safety resources                                           */
/* ------------------------------------------------------------------ */

export const SAFETY_RESOURCES = {
  emergency: { display: "911", href: "tel:911" },
  ndvh: {
    name: "National Domestic Violence Hotline",
    call: { display: "1-800-799-7233", href: "tel:+18007997233" },
    text: { display: "88788", keyword: "START", href: "sms:88788?&body=START" },
  },
  rainn: {
    name: "RAINN National Sexual Assault Hotline",
    call: { display: "1-800-656-4673", href: "tel:+18006564673" },
  },
  quickExitUrl: "https://weather.com",
} as const;

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

type Slug = keyof typeof manifest;

/** A bio sentence. Equine sentences only render when SHOW_EQUINE is true. */
type BioSentence = { text: string; equine?: boolean };

/** A title line. Equine lines only render when SHOW_EQUINE is true. */
type TitleLine = { text: string; equine?: boolean };

export type Role = "therapist" | "prescriber" | "staff";

export type AudienceId = "veterans" | "first-responders" | "survivors";

export type TeamMember = {
  slug: Slug;
  /** "therapist" appears in clinician grids; "prescriber" gets its own block; "staff" appears only on /team. */
  role: Role;
  /** Audience pages that list this clinician under "Clinicians who focus on this work". */
  audiences?: AudienceId[];
  /** Services this member provides. Telehealth is derived from offices, not listed here. */
  /** Specialties. For EMDR and CBT every therapist provides the service; this marks the ones it is a specialty for. */
  services?: Exclude<ServiceSlug, "telehealth">[];
  name: string;
  credentials?: string;
  titles: TitleLine[];
  offices?: OfficeId[];
  ages?: string;
  status?: string;
  /** Written only from facts the practice supplied. Empty means no bio paragraph. */
  bio?: BioSentence[];
  /** CSS object-position for the 4:5 crop. Defaults to keeping faces near the top. */
  focus?: string;
};

const t = (...lines: string[]): TitleLine[] => lines.map((text) => ({ text }));

export const TEAM: TeamMember[] = [
  {
    slug: "kenneth-palmer",
    role: "therapist",
    services: ["emdr", "equine-assisted-psychotherapy"],
    audiences: ["veterans", "first-responders", "survivors"],
    name: "Kenneth Palmer",
    credentials: "MSW, LCSW, PGTC",
    titles: t("Founder and Co-owner", "Director of EMDR and Trauma Therapy Services"),
    offices: ["grantsboro", "jacksonville", "telehealth"],
    ages: "Teens and adults",
    status: "Case-by-case or direct referral only",
    bio: [
      {
        text: "Kenneth Palmer served 15 years as a U.S. Navy Independent Duty Corpsman with Marine Corps units, including four deployments to Iraq, Afghanistan, and Sicily, and has been a volunteer firefighter for more than 10 years.",
      },
      {
        text: "Kenneth is EMDR certified, an approved EMDR consultant, and trained in FLASH and A-TIP.",
      },
      {
        text: "Kenneth is also an EAGALA certified Mental Health Professional and Equine Specialist with military designation.",
        equine: true,
      },
      {
        text: "Kenneth holds a B.S. from George Washington University, an MSW from the University of New England, and a Post Graduate Trauma Certificate from the University of Tennessee.",
      },
    ],
  },
  {
    slug: "michael-mcclain",
    role: "therapist",
    services: ["cbt"],
    audiences: ["veterans", "first-responders", "survivors"],
    name: "Michael McClain",
    credentials: "MSW, LCSW",
    titles: t("Co-owner", "Director of Cognitive Behavioral Therapy Services"),
    offices: ["grantsboro", "jacksonville", "telehealth"],
    ages: "Children, adolescents, adults, and families",
    status: "Case-by-case or direct referral only",
    bio: [
      { text: "Michael McClain is a U.S. Navy veteran and former Navy medical officer." },
      {
        text: "Michael treats PTSD, depression, mood and anxiety disorders, substance use, relationship conflict, and combat and sexual trauma.",
      },
      {
        text: "Michael holds a BSW from Florida State University and an MSW from the University of South Florida.",
      },
    ],
  },
  {
    slug: "todd-erler",
    role: "therapist",
    audiences: ["veterans", "first-responders"],
    name: "Todd Erler",
    credentials: "MSW, LCSWA",
    titles: t("Clinical Therapist", "Jacksonville Site Supervisor"),
    offices: ["grantsboro", "jacksonville", "telehealth"],
    ages: "Kids and adults",
    status: "Limited openings",
    bio: [
      {
        text: "Todd Erler served 22 years in the U.S. Marine Corps and retired as a Master Sergeant.",
      },
      { text: "Todd holds an MSW from Walden University." },
      {
        text: "Todd works with veterans, first responders, people living with complex trauma, and clients for whom therapy has not worked before.",
      },
      { text: "Todd's practice is LGBTQIA+ affirming." },
    ],
  },
  {
    slug: "danielle-poteat",
    role: "therapist",
    services: ["cbt"],
    audiences: ["veterans", "first-responders"],
    name: "Danielle Poteat",
    credentials: "MSW, LCSWA",
    titles: t("Clinical Therapist"),
    offices: ["morganton", "telehealth"],
    ages: "Adults",
    status: "Accepting new clients",
    bio: [
      { text: "Danielle Poteat holds a BSW and an MSW from UNC Wilmington." },
      { text: "Danielle's work draws on TF-CBT, CBT, and Motivational Interviewing." },
      { text: "Danielle focuses on military veterans and first responders." },
    ],
  },
  {
    slug: "jacobia-evans",
    role: "therapist",
    name: "Jacobia Evans",
    credentials: "LCMHC",
    titles: t("Clinical Therapist"),
    offices: ["jacksonville", "telehealth"],
    ages: "Children, adolescents, adults, and families",
    status: "Accepting new clients",
    bio: [
      {
        text: "Jacobia Evans holds an MS in Clinical Mental Health Counseling from North Carolina A&T State University.",
      },
      {
        text: "Jacobia has more than 10 years of experience in outpatient, acute behavioral health, family, and school settings.",
      },
      {
        text: "Jacobia works with anxiety, depression, trauma, life transitions, and family conflict, using a culturally responsive, trauma-informed approach.",
      },
    ],
  },
  {
    slug: "rosemary-curry",
    role: "prescriber",
    services: ["medication-management"],
    audiences: ["veterans"],
    name: "Rosemary Curry",
    credentials: "ANP, PMHNP",
    titles: t("Psychiatric Nurse Practitioner (medication management)"),
    offices: ["grantsboro", "telehealth"],
    status: "Accepting new clients",
    bio: [
      {
        text: "Rosemary Curry is dual certified as an Adult Health Nurse Practitioner and a Psychiatric Mental Health Nurse Practitioner.",
      },
      { text: "Rosemary provides medication management." },
      {
        text: "Rosemary has practiced in the New Bern area for more than 20 years, much of that time serving veterans.",
      },
      { text: "Rosemary is also EAGALA trained.", equine: true },
    ],
  },
  {
    slug: "molly-stuelke",
    role: "therapist",
    services: ["emdr"],
    audiences: ["veterans"],
    name: "Molly Stuelke",
    credentials: "MA, LMFT",
    titles: t("Clinical Therapist"),
    offices: ["telehealth"],
    ages: "Kids, adults, couples, and families",
    status: "Not currently accepting new clients",
    bio: [
      { text: "Molly Stuelke is a military spouse." },
      {
        text: "Molly holds an MA in Marriage and Family Therapy from Capella University.",
      },
      { text: "Molly takes a systemic approach to therapy and is EMDR trained." },
      { text: "Molly is also an EAGALA Equine Specialist.", equine: true },
    ],
  },
  {
    slug: "mckenzie-may",
    role: "therapist",
    services: ["equine-assisted-psychotherapy"],
    audiences: ["veterans"],
    name: "McKenzie May",
    credentials: "MSW, LCSWA pending",
    titles: [{ text: "Clinical Therapy Intern" }, { text: "Equine Specialist", equine: true }],
    offices: ["grantsboro", "telehealth"],
    status: "Accepting new clients",
    bio: [
      {
        text: "McKenzie May holds a B.S. in Animal Science from the University of New Hampshire and an M.S. in Veterinary Medicine from the University of Florida.",
      },
      { text: "McKenzie also holds an MSW." },
      { text: "McKenzie's focus is on veterans." },
    ],
  },
  {
    slug: "jessica-brandau",
    role: "staff",
    name: "Jessica Brandau",
    titles: t("Practice Manager", "General Therapy Intern (BSW student)"),
  },
  {
    slug: "lukas-weygoldt",
    role: "staff",
    name: "Lukas Weygoldt",
    titles: t("General Therapy Intern (MSW student)"),
  },
  {
    slug: "brian-wielhouwer",
    role: "staff",
    name: "Brian Wielhouwer",
    titles: t("General Therapy Intern (BSW student)"),
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function membersFor(audience: AudienceId): TeamMember[] {
  return TEAM.filter((m) => m.audiences?.includes(audience));
}

/**
 * Clinicians included on a service page, therapists and prescribers alike.
 * Telehealth means any clinician whose offices include Telehealth.
 * Pages split the result with splitByRole.
 */
export function membersForService(slug: ServiceSlug): TeamMember[] {
  if (slug === "equine-assisted-psychotherapy" && !SHOW_EQUINE) return [];
  if (slug === "telehealth") {
    return TEAM.filter((m) => m.role !== "staff" && m.offices?.includes("telehealth"));
  }
  if (isOfferedByAllTherapists(slug)) {
    const therapists = TEAM.filter((m) => m.role === "therapist");
    return [
      ...therapists.filter((m) => isSpecialty(m, slug)),
      ...therapists.filter((m) => !isSpecialty(m, slug)),
    ];
  }
  return TEAM.filter((m) => m.services?.includes(slug));
}

/** Services every therapist provides. Each therapist still has their own specialties. */
const ALL_THERAPIST_SERVICES: ServiceSlug[] = ["emdr", "cbt"];

export function isOfferedByAllTherapists(slug: ServiceSlug) {
  return ALL_THERAPIST_SERVICES.includes(slug);
}

export function isSpecialty(member: TeamMember, slug: ServiceSlug) {
  return (member.services as ServiceSlug[] | undefined)?.includes(slug) ?? false;
}

/** Therapists go in clinician grids; prescribers get their own Medication management block. */
export function splitByRole(members: TeamMember[]) {
  return {
    therapists: members.filter((m) => m.role === "therapist"),
    prescribers: members.filter((m) => m.role === "prescriber"),
  };
}

export function getMember(slug: string): TeamMember | undefined {
  return TEAM.find((m) => m.slug === slug);
}

export function displayName(m: TeamMember): string {
  return m.credentials ? `${m.name}, ${m.credentials}` : m.name;
}

export function titlesFor(m: TeamMember): string[] {
  return m.titles.filter((l) => SHOW_EQUINE || !l.equine).map((l) => l.text);
}

export function bioFor(m: TeamMember): string | undefined {
  const text = (m.bio ?? [])
    .filter((b) => SHOW_EQUINE || !b.equine)
    .map((b) => b.text)
    .join(" ");
  return text || undefined;
}

export function photoFor(slug: Slug) {
  const f = manifest[slug];
  return { src: `/team/${f.file}`, width: f.width, height: f.height };
}

export const FILTERS: { id: "all" | OfficeId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "grantsboro", label: "Grantsboro" },
  { id: "jacksonville", label: "Jacksonville" },
  { id: "morganton", label: "Morganton" },
  { id: "telehealth", label: TELEHEALTH_LABEL },
];

/* ------------------------------------------------------------------ */
/* In Memoriam. Always shown in full; not controlled by SHOW_EQUINE.   */
/* ------------------------------------------------------------------ */

export type Memorial = { name: string; born: number; died: number; text: string; photo: string };

export const MEMORIAL: Memorial[] = [
  {
    name: "Angel",
    photo: "/memorial/angel.jpg",
    born: 2010,
    died: 2026,
    text: "Ken's therapy dog, Angel sat beside clients through some of the hardest moments of trauma work. Her calm presence made difficult sessions feel safer.",
  },
  {
    name: "Onyx",
    photo: "/memorial/onyx.jpg",
    born: 2004,
    died: 2022,
    text: "One of the practice's first three horses, Onyx served in therapy sessions and riding lessons and helped lay the foundation for the work that followed.",
  },
  {
    name: "Red",
    photo: "/memorial/red.jpg",
    born: 1994,
    died: 2022,
    text: "A former nationally ranked reining horse, Red found a second calling as a therapy horse, bringing steadiness and quiet patience to clients.",
  },
  {
    name: "Sunny",
    photo: "/memorial/sunny.jpg",
    born: 1997,
    died: 2024,
    text: "Sunny came home to Valor in 2020 and became a trusted part of our trauma therapy work.",
  },
  {
    name: "Perry",
    photo: "/memorial/perry.jpg",
    born: 2004,
    died: 2024,
    text: "A former lesson horse who joined us in retirement, Perry was known for his affectionate and curious nature, and he greeted everyone who came to the barn.",
  },
];

/* ------------------------------------------------------------------ */
/* For Professionals                                                   */
/* ------------------------------------------------------------------ */

export type ProfessionalPageId = "emdr-consultation" | "internships" | "continuing-education";

export type ProfessionalPage = {
  id: ProfessionalPageId;
  href: `/professionals/${ProfessionalPageId}`;
  title: string;
  /** One line for the hub card and the page's meta description. */
  summary: string;
};

export const PROFESSIONALS_HUB = {
  title: "For Professionals",
  intro: "Training and consultation for clinicians and students.",
  description:
    "Training and consultation for clinicians and students, including EMDR consultation, clinical internships, and continuing education.",
} as const;

export const PROFESSIONAL_PAGES: ProfessionalPage[] = [
  {
    id: "emdr-consultation",
    href: "/professionals/emdr-consultation",
    title: "EMDR Consultation and Certification",
    summary:
      "Consultation for therapists who have completed EMDRIA-approved basic training and are working toward EMDR certification.",
  },
  {
    id: "internships",
    href: "/professionals/internships",
    title: "Clinical Internships",
    summary:
      "Supervised field placements for graduate and undergraduate social work and counseling students in a trauma-focused practice.",
  },
  {
    id: "continuing-education",
    href: "/professionals/continuing-education",
    title: "Continuing Education",
    summary:
      "Continuing education trainings for mental health professionals, including EMDR-focused training, are in development.",
  },
];

export function getProfessionalPage(id: ProfessionalPageId): ProfessionalPage {
  return PROFESSIONAL_PAGES.find((p) => p.id === id)!;
}

export const EMDR_CONSULTATION = {
  whoHeading: "Who it is for",
  who: "Therapists who have completed EMDRIA-approved basic training and are working toward EMDR certification or want ongoing consultation.",
  consultantHeading: "Your consultant",
  consultantSlug: "kenneth-palmer" as Slug,
  consultantName: "Kenneth Palmer, MSW, LCSW",
  consultantCredentials: "EMDR Certified Therapist and EMDRIA Approved Consultant",
  consultantBackground:
    "Kenneth is a U.S. Navy veteran who served 15 years as an Independent Duty Corpsman with Marine Corps units and has been a volunteer firefighter for more than 10 years.",
  coversHeading: "What consultation covers",
  covers: [
    "Case conceptualization",
    "EMDR protocols",
    "Cognitive interweaves",
    "Dissociation and complex trauma",
    "Ethics",
  ],
  formatHeading: "Format and fees",
  format: "Contact us for current format, availability, and rates.",
} as const;

export const INTERNSHIPS = {
  intro:
    "Valor offers supervised field placements for social work and counseling students at the graduate and undergraduate level.",
  settingHeading: "The setting",
  setting:
    "Interns train in a trauma-focused outpatient practice that serves veterans, active duty military, first responders, and survivors of trauma.",
  exposureHeading: "Training exposure",
  exposure: ["EMDR", "CBT", "IFS-informed therapy", "Play therapy", "Experiential approaches"],
  /** Only listed when SHOW_EQUINE is true. */
  equineExposure: "Equine-assisted psychotherapy (Eagala model)",
  supervisionHeading: "Supervision",
  supervision: "Interns receive individual and group supervision from licensed clinicians.",
  applyHeading: "How to apply",
  apply: "Email or call us with your program, degree level, and placement dates.",
} as const;

export function internshipExposure(): string[] {
  return SHOW_EQUINE ? [...INTERNSHIPS.exposure, INTERNSHIPS.equineExposure] : [...INTERNSHIPS.exposure];
}

export const CONTINUING_EDUCATION = {
  intro:
    "Valor is developing continuing education trainings for mental health professionals, including EMDR-focused training. Dates, credit hours, and registration details will be posted here.",
  notifyHeading: "Get notified",
  notify: "Contact us to be notified when trainings are announced.",
} as const;

/** Heading and links for the For Professionals footer column. */
export const PROFESSIONALS_FOOTER = {
  heading: "For Professionals",
  links: PROFESSIONAL_PAGES.map((p) => ({ href: p.href, label: p.title })),
} as const;
