import type { Metadata } from "next";
import AppointmentButton from "@/components/AppointmentButton";
import TeamCard from "@/components/TeamCard";
import { ANIMALS, PEOPLE } from "@/lib/content";

export const metadata: Metadata = { title: "Team" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">Our team</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Meet the people, and a couple of four-legged teammates, behind Valor Horses for Heroes.
      </p>

      <section aria-labelledby="people-heading" className="mt-12">
        <h2 id="people-heading" className="sr-only">
          Staff
        </h2>
        {/* Flex so a partial last row centers instead of hanging left. */}
        <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {PEOPLE.map((m) => (
            <TeamCard
              key={m.slug}
              member={m}
              className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="animals-heading" className="mt-16">
        <h2 id="animals-heading" className="text-2xl font-bold text-primary">
          Four-legged team
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {ANIMALS.map((m) => (
            <TeamCard key={m.slug} member={m} />
          ))}
        </ul>
      </section>

      <AppointmentButton className="mt-16" />
    </div>
  );
}
