import type { Metadata } from "next";
import Image from "next/image";
import { MEMORIAL_SHOWN, SHOW_EQUINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "In Memoriam",
  description: SHOW_EQUINE
    ? "Remembering the therapy dog and therapy horses who were part of our practice and part of the healing that happened here."
    : "Remembering the therapy animals who were part of our practice and part of the healing that happened here.",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">In Memoriam</h1>
      <hr className="mt-6 w-24 border-t border-accent" />
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        These animals were part of our practice and part of the healing that happened here. We remember them with
        gratitude.
      </p>

      <ul className="mt-12 grid gap-8 md:grid-cols-2">
        {MEMORIAL_SHOWN.map((m) => (
          <li key={m.name}>
            <article
              aria-labelledby={`memorial-${m.name.toLowerCase()}`}
              className="h-full rounded-lg border border-border bg-surface p-8"
            >
              <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-md bg-bg">
                <Image
                  src={m.photo}
                  alt={`${m.name}, remembered (${m.born} to ${m.died})`}
                  fill
                  sizes="(min-width: 1024px) 416px, (min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h2 id={`memorial-${m.name.toLowerCase()}`} className="text-2xl font-bold text-primary">
                {m.name}
              </h2>
              <p className="mt-1 text-muted">
                {m.born} to {m.died}
              </p>
              <p className="mt-4 leading-relaxed text-text">{m.text}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
