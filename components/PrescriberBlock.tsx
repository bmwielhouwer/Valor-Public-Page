import Link from "next/link";
import { serviceHref, type TeamMember } from "@/lib/content";
import TeamCard from "./TeamCard";

/**
 * Prescribers never appear in a therapist grid. When a page includes one,
 * they get this separate block below the grid.
 */
export default function PrescriberBlock({ members }: { members: TeamMember[] }) {
  if (!members.length) return null;
  return (
    <section aria-labelledby="prescriber-heading" className="mt-14">
      <h2 id="prescriber-heading" className="text-2xl font-bold text-primary md:text-3xl">
        Medication management
      </h2>
      <p className="mt-3 max-w-3xl text-lg text-text">
        Psychiatric evaluation and medication follow-up, coordinated with your therapy.{" "}
        <Link
          href={serviceHref("medication-management")}
          className="inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2"
        >
          Learn more about medication management
        </Link>
      </p>
      <ul className="mt-6 flex flex-wrap gap-4 sm:gap-6">
        {members.map((m) => (
          <TeamCard
            key={m.slug}
            member={m}
            headingLevel="h3"
            className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
          />
        ))}
      </ul>
    </section>
  );
}
