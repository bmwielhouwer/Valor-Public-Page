import { APPOINTMENT_URL } from "@/lib/site";

const VARIANTS = {
  primary: "bg-primary text-primary-contrast",
  accent: "bg-accent text-dark",
} as const;

export default function AppointmentButton({
  className = "",
  variant = "primary",
}: {
  className?: string;
  variant?: keyof typeof VARIANTS;
}) {
  return (
    <a
      href={APPOINTMENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 font-semibold transition-opacity hover:opacity-90 ${VARIANTS[variant]} ${className}`}
    >
      Request an appointment
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
