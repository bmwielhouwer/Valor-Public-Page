import manifest from "@/public/team/manifest.json";

type Slug = keyof typeof manifest;

export type TeamMember = {
  slug: Slug;
  name: string;
  /** Title and credentials, exactly as the practice wants them shown. TODO: fill in. */
  role?: string;
  /** Short bio. TODO: fill in. */
  bio?: string;
  /** CSS object-position for the 4:5 crop. Defaults to keeping faces near the top. */
  focus?: string;
  /** Describes the photo for animals; people get "Photo of <name>". */
  alt?: string;
};

// Names come from the photo file names on the old site. Roles and bios are
// intentionally empty until the practice supplies them.
export const PEOPLE: TeamMember[] = [
  { slug: "kenneth-palmer", name: "Kenneth Palmer" },
  { slug: "michael-mcclain", name: "Michael McClain" },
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
