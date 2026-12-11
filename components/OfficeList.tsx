import { isPhysicalOffice, OFFICES, TELEHEALTH_LABEL, type OfficeId } from "@/lib/content";
import OfficeLink from "./OfficeLink";

/** Office names for a team member. Physical offices link to Maps; Telehealth is plain text. */
export default function OfficeList({
  offices,
  className = "",
  linkClassName = "",
}: {
  offices: OfficeId[];
  className?: string;
  linkClassName?: string;
}) {
  if (offices.length === 1 && offices[0] === "telehealth") {
    return <p className={className}>{TELEHEALTH_LABEL} only</p>;
  }
  return (
    <ul className={`flex flex-wrap items-center gap-x-1 ${className}`}>
      {offices.map((id, i) => (
        <li key={id} className="inline-flex items-center">
          {i > 0 ? (
            <span aria-hidden="true" className="mr-1">
              ·
            </span>
          ) : null}
          {isPhysicalOffice(id) ? (
            <OfficeLink office={OFFICES[id]} show="name" className={linkClassName} />
          ) : (
            TELEHEALTH_LABEL
          )}
        </li>
      ))}
    </ul>
  );
}
