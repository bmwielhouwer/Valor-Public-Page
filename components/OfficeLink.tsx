import type { PhysicalOffice } from "@/lib/content";

/**
 * The only way an office address or office name is linked on the site.
 * "address" shows the full street address; "name" shows just the town.
 */
export default function OfficeLink({
  office,
  show = "address",
  className = "",
}: {
  office: PhysicalOffice;
  show?: "address" | "name";
  className?: string;
}) {
  return (
    <a
      href={office.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${office.name} office, ${office.address} (opens Google Maps in a new tab)`}
      className={`inline-flex min-h-6 min-w-6 items-center underline underline-offset-2 hover:decoration-2 ${className}`}
    >
      {show === "address" ? office.address : office.name}
      <span className="sr-only"> (opens Google Maps in a new tab)</span>
    </a>
  );
}
