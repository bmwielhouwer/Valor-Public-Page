import AppointmentButton from "./AppointmentButton";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-32 pt-16">
      <h1 className="text-4xl font-bold text-primary">{title}</h1>
      <p className="mt-4 text-muted">Content for this page is coming soon.</p>
      <AppointmentButton className="mt-8" />
    </div>
  );
}
