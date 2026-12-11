import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function PhoneLink({
  className = "",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <a
      href={PHONE_TEL}
      className={`inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline ${
        onDark ? "text-dark-text" : "text-primary"
      } ${className}`}
    >
      Call or text {PHONE_DISPLAY}
    </a>
  );
}
