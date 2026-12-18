import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppointmentButton from "@/components/AppointmentButton";
import OfficeList from "@/components/OfficeList";
import PhoneLink from "@/components/PhoneLink";
import StatusBadge from "@/components/StatusBadge";
import { bioFor, displayName, getMember, photoFor, TEAM, titlesFor } from "@/lib/content";

// Wait for the full render on unknown slugs so notFound() sends a real 404 status.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return TEAM.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const member = getMember((await params).slug);
  // The root layout's title template appends " | Valor Horses for Heroes".
  return member ? { title: displayName(member) } : {};
}

export default async function Page({ params }: PageProps<"/team/[slug]">) {
  const member = getMember((await params).slug);
  if (!member) notFound();

  const photo = photoFor(member.slug);
  const bio = bioFor(member);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-10">
      <Link
        href="/team"
        className="inline-flex min-h-6 items-center text-sm font-semibold text-accent-text underline underline-offset-2"
      >
        Back to Meet the Team
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12">
        <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-lg border-b-4 border-accent">
          <Image
            src={photo.src}
            alt={`Photo of ${member.name}`}
            fill
            preload
            sizes="(min-width: 768px) 320px, 90vw"
            className="object-cover"
            style={{ objectPosition: member.focus ?? "50% 15%" }}
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-primary md:text-4xl">{member.name}</h1>
          {member.credentials ? (
            <p className="mt-1 text-lg font-semibold text-accent-text">{member.credentials}</p>
          ) : null}
          <ul className="mt-3 space-y-1 text-lg text-text">
            {titlesFor(member).map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>

          {member.status ? (
            <div className="mt-4">
              <StatusBadge status={member.status} />
            </div>
          ) : null}

          {member.offices?.length || member.ages ? (
            <dl className="mt-6 space-y-3">
              {member.offices?.length ? (
                <div>
                  <dt className="text-sm font-semibold text-muted">Offices</dt>
                  <dd>
                    <OfficeList offices={member.offices} linkClassName="text-accent-text" />
                  </dd>
                </div>
              ) : null}
              {member.ages ? (
                <div>
                  <dt className="text-sm font-semibold text-muted">Ages served</dt>
                  <dd>{member.ages}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          {bio ? <p className="mt-6 max-w-prose text-lg leading-relaxed text-text">{bio}</p> : null}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <AppointmentButton />
            <PhoneLink />
          </div>
        </div>
      </div>
    </div>
  );
}
