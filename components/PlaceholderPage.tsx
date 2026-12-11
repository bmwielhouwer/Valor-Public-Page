import AppointmentButton from "./AppointmentButton";
import PhoneLink from "./PhoneLink";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-32 pt-16">
      <h1 className="text-4xl font-bold text-primary">{title}</h1>
      <p className="mt-4 text-muted">
        This page is being written. For questions in the meantime, call or text our office.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <AppointmentButton />
        <PhoneLink />
      </div>
    </div>
  );
}
