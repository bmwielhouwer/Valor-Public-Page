import Image from "next/image";
import {
  isPhysicalOffice,
  OFFICES,
  photoFor,
  TELEHEALTH_LABEL,
  type TeamMember,
} from "@/lib/content";
import OfficeLink from "./OfficeLink";

export default function TeamCard({
  member,
  className = "",
}: {
  member: TeamMember;
  className?: string;
}) {
  const photo = photoFor(member.slug);
  return (
    <li className={`flex flex-col overflow-hidden rounded-lg border border-border bg-surface ${className}`}>
      <div className="relative aspect-[4/5] w-full border-b-2 border-accent">
        <Image
          src={photo.src}
          alt={member.alt ?? `Photo of ${member.name}`}
          fill
          sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 45vw, 46vw"
          className="object-cover"
          style={{ objectPosition: member.focus ?? "50% 15%" }}
        />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-base font-bold text-text sm:text-xl">{member.name}</h3>
        {member.role ? (
          <p className="mt-1 font-semibold text-accent-text">{member.role}</p>
        ) : null}
        {member.offices?.length ? (
          <p className="mt-2 text-sm text-text">
            <span className="sr-only">Offices: </span>
            {member.offices.map((id, i) => (
              <span key={id}>
                {i > 0 ? <span aria-hidden="true"> · </span> : null}
                {isPhysicalOffice(id) ? (
                  <OfficeLink office={OFFICES[id]} show="name" className="text-accent-text" />
                ) : (
                  TELEHEALTH_LABEL
                )}
              </span>
            ))}
          </p>
        ) : null}
        {member.status ? <p className="mt-1 text-sm text-muted">{member.status}</p> : null}
        {member.bio ? (
          <p className="mt-3 text-muted">{member.bio}</p>
        ) : (
          <p className="mt-3 text-sm italic text-muted">Role and bio coming soon.</p>
        )}
      </div>
    </li>
  );
}
