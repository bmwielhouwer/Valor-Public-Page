import type { Metadata } from "next";
import AudiencePage, { AudienceSection, ServiceList } from "@/components/AudiencePage";
import { SAFETY_RESOURCES as R } from "@/lib/content";

export const metadata: Metadata = {
  title: "Therapy for Survivors of Violence and Assault",
  description:
    "Trauma-focused therapy for survivors of domestic and intimate partner violence and physical or sexual assault. You set the pace.",
};

const tel = "inline-flex min-h-6 min-w-6 items-center font-bold underline underline-offset-2";

export default function Page() {
  return (
    <AudiencePage
      audience="survivors"
      title="Therapy for survivors of violence and assault"
      intro={
        <>
          <p>
            Trauma-focused care for survivors of domestic and intimate partner violence and
            physical or sexual assault. You set the pace. You will not be asked to share more than
            you are ready to.
          </p>
          <p className="text-base text-muted">
            Your browser history may show you visited this site. Use a private window if that is a
            concern.
          </p>
        </>
      }
    >
      <AudienceSection id="danger" title="If you are in danger">
        <ul className="space-y-3">
          <li>
            If you are in immediate danger, call{" "}
            <a href={R.emergency.href} className={tel}>
              {R.emergency.display}
            </a>
            .
          </li>
          <li>
            {R.ndvh.name}: call{" "}
            <a href={R.ndvh.call.href} className={tel}>
              {R.ndvh.call.display}
            </a>{" "}
            or text {R.ndvh.text.keyword} to{" "}
            <a href={R.ndvh.text.href} className={tel}>
              {R.ndvh.text.display}
            </a>
            .
          </li>
          <li>
            {R.rainn.name}:{" "}
            <a href={R.rainn.call.href} className={tel}>
              {R.rainn.call.display}
            </a>
            .
          </li>
        </ul>
      </AudienceSection>

      <AudienceSection id="help" title="How we help">
        <ServiceList ids={["emdr", "cbt", "tfcbt", "telehealth"]} />
      </AudienceSection>
    </AudiencePage>
  );
}
