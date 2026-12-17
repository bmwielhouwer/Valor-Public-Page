"use client";

import { useState } from "react";
import { FILTERS, TEAM_PAGE, type OfficeId } from "@/lib/content";
import TeamCard from "./TeamCard";

export default function TeamDirectory() {
  const [filter, setFilter] = useState<"all" | OfficeId>("all");
  const shown = filter === "all" ? TEAM_PAGE : TEAM_PAGE.filter((m) => m.offices?.includes(filter));
  const label = FILTERS.find((f) => f.id === filter)?.label;

  return (
    <>
      <div role="group" aria-label="Filter by office" className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 font-semibold ${
                active
                  ? "border-primary bg-primary text-primary-contrast"
                  : "border-border bg-surface text-text hover:border-primary"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted">
        {filter === "all"
          ? `Showing all ${shown.length} team members.`
          : filter === "telehealth"
            ? `Showing ${shown.length} team members who offer telehealth.`
            : `Showing ${shown.length} team members who see clients in ${label}.`}
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-6">
        {shown.map((m) => (
          <TeamCard
            key={m.slug}
            member={m}
            className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
          />
        ))}
      </ul>
    </>
  );
}
