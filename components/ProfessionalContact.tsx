import { Email, Phone } from "@/components/Legal";

/** Phone and email block used on the For Professionals pages. */
export default function ProfessionalContact({
  id = "contact",
  heading = "Contact us",
  text,
}: {
  id?: string;
  heading?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby={id} className="mt-10 rounded-lg border-l-4 border-accent bg-surface p-6">
      <h2 id={id} className="text-xl font-bold text-primary">
        {heading}
      </h2>
      {text ? <p className="mt-2 leading-relaxed text-text">{text}</p> : null}
      <ul className="mt-3 space-y-1 text-text">
        <li>
          Phone: <Phone />
        </li>
        <li>
          Email: <Email />
        </li>
      </ul>
    </section>
  );
}
