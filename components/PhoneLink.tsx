import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={PHONE_TEL}
      className={`inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline ${className}`}
    >
      Call or text {PHONE_DISPLAY}
    </a>
  );
}
