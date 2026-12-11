import type { Metadata } from "next";
import AppointmentButton from "@/components/AppointmentButton";
import PhoneLink from "@/components/PhoneLink";
import { EQUINE_FEE, FEES, INSURANCE, SHOW_EQUINE, VETERAN_GRANT } from "@/lib/content";

export const metadata: Metadata = { title: "Fees & Insurance" };

export default function Page() {
  const fees = SHOW_EQUINE ? [...FEES, EQUINE_FEE] : FEES;
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-16">
      <h1 className="text-4xl font-bold text-primary md:text-5xl">Fees &amp; Insurance</h1>

      <section aria-labelledby="fees-heading" className="mt-10">
        <h2 id="fees-heading" className="text-2xl font-bold text-primary">
          Self-pay fees
        </h2>
        <dl className="mt-4 divide-y divide-border rounded-lg border border-border bg-surface">
          {fees.map((fee) => (
            <div key={fee.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-5">
              <dt className="font-semibold text-text">
                {fee.label}
                {fee.note ? <span className="mt-1 block font-normal text-muted">{fee.note}</span> : null}
              </dt>
              <dd className="text-xl font-bold text-primary">{fee.amount}</dd>
            </div>
          ))}
        </dl>
      </section>

      {SHOW_EQUINE ? (
        <section aria-labelledby="grant-heading" className="mt-10 rounded-lg border-l-4 border-accent bg-surface p-6">
          <h2 id="grant-heading" className="text-xl font-bold text-primary">
            {VETERAN_GRANT.title}
          </h2>
          <p className="mt-2 text-text">{VETERAN_GRANT.text}</p>
        </section>
      ) : null}

      <section aria-labelledby="insurance-heading" className="mt-10">
        <h2 id="insurance-heading" className="text-2xl font-bold text-primary">
          Insurance accepted
        </h2>
        <ul className="mt-4 list-disc space-y-1 pl-6 text-text">
          {INSURANCE.accepted.map((plan) => (
            <li key={plan}>{plan}</li>
          ))}
        </ul>
        <p className="mt-4 text-muted">{INSURANCE.medicaid}</p>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
        <AppointmentButton />
        <PhoneLink />
      </div>
    </div>
  );
}
