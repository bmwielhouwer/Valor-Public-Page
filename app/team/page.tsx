import type { Metadata } from "next";
import Link from "next/link";
import AppointmentButton from "@/components/AppointmentButton";
import TeamDirectory from "@/components/TeamDirectory";

export const metadata: Metadata = { title: "Meet the Team" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">Meet the Team</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Filter by office to see which clinicians and staff work at each location.
      </p>
      <TeamDirectory />
      <AppointmentButton className="mt-16" />
      <p className="mt-16 border-t border-border pt-6">
        <Link
          href="/in-memoriam"
          className="inline-flex min-h-6 items-center text-muted underline underline-offset-2 hover:text-primary"
        >
          In memory of the animals who served with us
        </Link>
      </p>
    </div>
  );
}
