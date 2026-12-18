import Image from "next/image";
import Link from "next/link";
import { displayName, photoFor, titlesFor, type TeamMember } from "@/lib/content";
import OfficeList from "./OfficeList";
import StatusBadge from "./StatusBadge";

export default function TeamCard({
  member,
  className = "",
  headingLevel = "h2",
  badge,
}: {
  member: TeamMember;
  className?: string;
  headingLevel?: "h2" | "h3";
  /** Optional label shown under the titles, e.g. "EMDR specialty". */
  badge?: string;
}) {
  const Heading = headingLevel;
  const photo = photoFor(member.slug);
  return (
    <li className={`flex flex-col overflow-hidden rounded-lg border border-border bg-surface ${className}`}>
      <div className="relative aspect-[4/5] w-full border-b-2 border-accent">
        <Image
          src={photo.src}
          alt={`Photo of ${member.name}`}
          fill
          sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 45vw, 46vw"
          className="object-cover"
          style={{ objectPosition: member.focus ?? "50% 15%" }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
        <Heading className="text-base font-bold text-text sm:text-xl">{displayName(member)}</Heading>
        <p className="text-sm text-muted">{titlesFor(member).join(", ")}</p>
        {badge ? (
          <div>
            <StatusBadge status={badge} />
          </div>
        ) : null}
        {member.offices?.length ? (
          <OfficeList
            offices={member.offices}
            className="text-sm text-text"
            linkClassName="text-accent-text"
          />
        ) : null}
        {member.status ? (
          <div>
            <StatusBadge status={member.status} />
          </div>
        ) : null}
        <Link
          href={`/team/${member.slug}`}
          className="mt-auto inline-flex min-h-6 items-center pt-2 text-sm font-semibold text-accent-text underline underline-offset-2"
        >
          View profile<span className="sr-only">: {member.name}</span>
        </Link>
      </div>
    </li>
  );
}
