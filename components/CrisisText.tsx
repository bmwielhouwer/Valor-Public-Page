import { Fragment } from "react";
import { PRACTICE } from "@/lib/content";

const LINKS: Record<string, string> = { "988": "tel:988", "838255": "sms:838255", "911": "tel:911" };

/** Renders PRACTICE.crisis verbatim, turning 988, 838255, and 911 into tap-to-call/text links. */
export default function CrisisText() {
  const parts = PRACTICE.crisis.split(/\b(988|838255|911)\b/);
  return (
    <>
      {parts.map((part, i) =>
        LINKS[part] ? (
          <a
            key={i}
            href={LINKS[part]}
            className="inline-flex min-h-6 min-w-6 items-center justify-center font-bold underline underline-offset-2"
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
