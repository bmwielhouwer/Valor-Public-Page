import { APPOINTMENT_URL } from "@/lib/site";

export default function AppointmentButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={APPOINTMENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-contrast transition-opacity hover:opacity-90 ${className}`}
    >
      Request an appointment
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
