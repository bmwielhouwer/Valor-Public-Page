import manifest from "@/public/team/manifest.json";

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
/* Team                                                                */
/* ------------------------------------------------------------------ */

type Slug = keyof typeof manifest;

export type TeamMember = {
  slug: Slug;
  name: string;
  /** Title and credentials, exactly as the practice wants them shown. TODO: fill in. */
  role?: string;
  /** Short bio. TODO: fill in. */
  bio?: string;
  /** Where they see clients. Only set when the practice has confirmed it. */
  offices?: OfficeId[];
  /** Availability status, exactly as the practice wants it shown. */
  status?: string;
  /** CSS object-position for the 4:5 crop. Defaults to keeping faces near the top. */
  focus?: string;
  /** Describes the photo for animals; people get "Photo of <name>". */
  alt?: string;
};

// Names come from the photo file names on the old site. Roles and bios are
// intentionally empty until the practice supplies them.
export const PEOPLE: TeamMember[] = [
  { slug: "kenneth-palmer", name: "Kenneth Palmer" },
  {
    slug: "michael-mcclain",
    name: "Michael McClain",
    offices: ["grantsboro", "jacksonville", "telehealth"],
    status: "Case-by-case or direct referral only",
  },
  { slug: "casey-bennington-palmer", name: "Casey Bennington-Palmer" },
  { slug: "bethany-hart", name: "Bethany Hart" },
  { slug: "todd-erler", name: "Todd Erler" },
  { slug: "danielle-poteat", name: "Danielle Poteat" },
  { slug: "jacobia-evans", name: "Jacobia Evans" },
  { slug: "rosemary-curry", name: "Rosemary Curry" },
  { slug: "mckenzie-may", name: "McKenzie May" },
  { slug: "jessica-brandau", name: "Jessica Brandau" },
  { slug: "lukas-weygoldt", name: "Lukas Weygoldt" },
  { slug: "brian-wielhouwer", name: "Brian Wielhouwer" },
  { slug: "molly-stuelke", name: "Molly Stuelke" },
];

export const ANIMALS: TeamMember[] = [
  {
    slug: "lil-bit",
    name: "Lil Bit",
    focus: "50% 0%",
    alt: "Lil Bit, a tabby cat, sitting on a saddle",
  },
  {
    slug: "harvest",
    name: "Harvest",
    focus: "20% 60%",
    alt: "Harvest, a gray and white cat, lying in the grass in front of a barn",
  },
];

export function photoFor(slug: Slug) {
  const m = manifest[slug];
  return { src: `/team/${m.file}`, width: m.width, height: m.height };
}
