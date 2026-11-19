import AppointmentButton from "@/components/AppointmentButton";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <h1 className="text-4xl font-bold leading-tight text-primary md:text-5xl">
        Trauma therapy for veterans, first responders, and survivors in eastern North Carolina
      </h1>
      <AppointmentButton className="mt-10" />
    </div>
  );
}
