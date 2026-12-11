import AppointmentButton from "@/components/AppointmentButton";
import Crest from "@/components/Crest";
import PhoneLink from "@/components/PhoneLink";
import { SHOW_EQUINE } from "@/lib/content";

export default function Home() {
  return (
    <section className="on-dark border-b-2 border-accent bg-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-dark-text md:text-5xl">
            Trauma therapy for veterans, first responders, and survivors in eastern North Carolina
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-dark-muted">
            {SHOW_EQUINE
              ? "Specialized trauma therapy, including EMDR and equine-assisted psychotherapy, in Grantsboro, Jacksonville, Morganton, and by telehealth."
              : "Specialized trauma therapy, including EMDR, in Grantsboro, Jacksonville, Morganton, and by telehealth."}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <AppointmentButton variant="accent" />
            <PhoneLink onDark />
          </div>
        </div>
        <Crest
          size={360}
          preload
          className="mx-auto h-auto w-full max-w-[280px] md:max-w-[360px]"
        />
      </div>
    </section>
  );
}
