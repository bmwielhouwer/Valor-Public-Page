import Link from "next/link";
import { serviceCards, type ServiceCardId } from "@/lib/content";

/** Service cards, each linking to its own service page. */
export default function ServiceCards({
  ids,
  className = "grid gap-4 sm:grid-cols-2",
  cardClassName = "bg-surface",
}: {
  ids: ServiceCardId[];
  className?: string;
  cardClassName?: string;
}) {
  return (
    <ul className={className}>
      {serviceCards(ids).map((s) => (
        <li
          key={s.title}
          className={`flex flex-col rounded-lg border border-border p-5 ${cardClassName}`}
        >
          <h3 className="text-lg font-bold text-primary">{s.title}</h3>
          <p className="mt-2 flex-1 text-base text-text">{s.text}</p>
          <Link
            href={s.href}
            className="mt-4 inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-2 hover:decoration-2"
          >
            Learn more about {s.short}
          </Link>
        </li>
      ))}
    </ul>
  );
}
