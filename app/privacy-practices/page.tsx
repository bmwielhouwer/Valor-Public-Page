import type { Metadata } from "next";
import { Blank, ExternalLink, Item, LegalShell, List, P, Phone, Section, Sub } from "@/components/Legal";
import OfficeLink from "@/components/OfficeLink";
import PrintButton from "@/components/PrintButton";
import { OFFICES, PRACTICE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notice of Privacy Practices",
  description:
    "How we may use and share your health information, your rights over your records, and how to file a privacy complaint.",
};

export default function Page() {
  return (
    <LegalShell
      title="Notice of Privacy Practices"
      before={
        <p className="mb-6 inline-block rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted">
          Pending owner review
        </p>
      }
    >
      <div className="mt-6">
        <PrintButton label="Print this notice" />
      </div>

      <P className="font-bold">
        THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET
        ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY.
      </P>

      <Section id="duties" title="Our duties to you">
        <P>We are required by law to:</P>
        <List>
          <Item>Keep your protected health information private and secure.</Item>
          <Item>Give you this notice describing our legal duties and privacy practices.</Item>
          <Item>Follow the terms of the notice currently in effect.</Item>
          <Item>
            Let you know promptly if a breach occurs that may have compromised the privacy or security of your
            information.
          </Item>
        </List>
        <P>
          We will not use or share your information other than as described here unless you tell us we can in
          writing. If you tell us we can, you may change your mind at any time by letting us know in writing.
        </P>
        <P>Where North Carolina law gives you more privacy protection than federal law, we follow North Carolina law.</P>
      </Section>

      <Section id="uses" title="How we use and share your information">
        <Sub title="For treatment, payment, and operations">
          <List>
            <Item lead="Treatment.">
              We use your information to provide and coordinate your care. For example, your therapist may consult
              with your psychiatric nurse practitioner or, with your permission, your primary care doctor.
            </Item>
            <Item lead="Payment.">
              We use and share your information to bill and get paid by you, your insurance plan, TRICARE, or the VA
              Community Care Network. For example, we send your insurer information about the services you received.
            </Item>
            <Item lead="Health care operations.">
              We use your information to run our practice, improve your care, train clinicians and supervised
              interns, and meet licensing and quality standards.
            </Item>
            <Item lead="Appointment reminders.">
              We may contact you by phone, text, or email to remind you of appointments, using the methods you
              approve on your intake forms.
            </Item>
          </List>
        </Sub>

        <Sub title="Other uses allowed or required by law">
          <P>
            We may share your information without your written authorization in these situations, and only as much
            as the law allows:
          </P>
          <List>
            <Item>
              When required by law, including to the U.S. Department of Health and Human Services to show we comply
              with privacy law.
            </Item>
            <Item lead="Abuse, neglect, or domestic violence:">
              to report suspected abuse or neglect of a child, or of a disabled or elder adult, as North Carolina law
              requires.
            </Item>
            <Item lead="Serious threat to health or safety:">
              to prevent or lessen a serious and imminent threat to you or someone else.
            </Item>
            <Item lead="Public health:">to report certain diseases or help with public health activities.</Item>
            <Item lead="Health oversight:">to licensing boards and agencies that oversee health care.</Item>
            <Item lead="Lawsuits and legal actions:">
              in response to a court order, or to a subpoena or other legal request when the law&apos;s conditions are
              met.
            </Item>
            <Item lead="Law enforcement:">for limited law enforcement purposes, when the law allows.</Item>
            <Item lead="Armed forces and veterans:">
              if you are a member of the armed forces, we may share information when required by military command
              authorities. We may also share information with the Department of Veterans Affairs about your
              eligibility for benefits.
            </Item>
            <Item lead="National security and protective services:">for authorized national security activities.</Item>
            <Item lead="Workers' compensation:">for workers&apos; compensation claims, as the law allows.</Item>
            <Item lead="Correctional institutions:">
              if you are in custody, to the institution or law enforcement official with custody.
            </Item>
            <Item lead="Coroners and funeral directors:">when a person dies.</Item>
            <Item lead="Organ and tissue donation:">to organizations that handle donation and transplant.</Item>
            <Item lead="Research:">for research approved through a process that protects your privacy.</Item>
          </List>
        </Sub>

        <Sub title="People involved in your care">
          <P>
            If you agree, or do not object when given the chance, we may share information with a family member,
            friend, or other person you name who is involved in your care or payment for it. If you are unable to
            agree, for example in an emergency, we may share information if we believe it is in your best interest.
          </P>
        </Sub>
      </Section>

      <Section id="authorization" title="Uses that require your written authorization">
        <List>
          <Item lead="Psychotherapy notes.">
            Most uses and sharing of your therapist&apos;s separate psychotherapy notes require your written
            authorization, except where the law allows otherwise.
          </Item>
          <Item lead="Marketing.">We will not use your information for marketing without your written authorization.</Item>
          <Item lead="Sale of information.">We will never sell your health information.</Item>
          <Item lead="Fundraising.">
            If we ever contact you for fundraising, you may tell us not to contact you again, and we will honor that.
          </Item>
          <Item lead="Anything else.">
            Any use or sharing not described in this notice requires your written authorization. You may revoke an
            authorization in writing at any time, except for anything we have already done based on it.
          </Item>
        </List>
      </Section>

      <Section id="part2" title="Substance use disorder treatment records">
        <P>
          If we receive records about substance use disorder treatment from a federally assisted program covered by
          42 CFR Part 2, those records have extra protection. Federal law limits how we may use and share them
          beyond what HIPAA otherwise allows.
        </P>
        <P>
          These records, or testimony about their content, will not be used or shared in any civil, criminal,
          administrative, or legislative proceeding against you unless you give written consent or a court issues an
          order that meets the requirements of 42 CFR Part 2.
        </P>
      </Section>

      <Section id="rights" title="Your rights">
        <P>
          To use any of these rights, contact our Privacy Officer (contact information is at the end of this
          notice).
        </P>
        <List>
          <Item lead="See and get a copy of your records.">
            You can ask to see or get a paper or electronic copy of your health and billing records. We will respond
            within 30 days. We may charge a reasonable, cost-based fee. In limited cases we may deny your request,
            and we will tell you why in writing and how to ask for a review.
          </Item>
          <Item lead="Ask us to correct your records.">
            You can ask us in writing to correct information you believe is wrong or incomplete. We will respond
            within 60 days. If we say no, we will explain why in writing, and you may submit a statement of
            disagreement.
          </Item>
          <Item lead="Ask for confidential communications.">
            You can ask us to contact you a certain way, such as only on your cell phone, or at a different address.
            We will agree to reasonable requests.
          </Item>
          <Item lead="Ask us to limit what we use or share.">
            You can ask us not to use or share certain information. We are not required to agree, except in one
            case: if you pay for a service in full out of pocket, you can ask us not to share information about that
            service with your health plan, and we will agree unless the law requires us to share it.
          </Item>
          <Item lead="Get a list of who we have shared your information with.">
            You can ask for a list of the times we have shared your information in the past six years, other than for
            treatment, payment, operations, and certain other disclosures. One list per year is free.
          </Item>
          <Item lead="Get a paper copy of this notice.">
            You can ask for a paper copy at any time, even if you agreed to receive it electronically.
          </Item>
          <Item lead="Choose someone to act for you.">
            If you have given someone medical power of attorney, or someone is your legal guardian, that person can
            use your rights.
          </Item>
          <Item lead="Be notified of a breach.">
            We will notify you if a breach affects your unsecured health information.
          </Item>
        </List>
      </Section>

      <Section id="complaints" title="Complaints">
        <P>
          If you believe your privacy rights have been violated, you can file a complaint with our Privacy Officer,
          or with the U.S. Department of Health and Human Services, Office for Civil Rights, at{" "}
          <ExternalLink href="https://www.hhs.gov/ocr/complaints">www.hhs.gov/ocr/complaints</ExternalLink> or{" "}
          <a
            href="tel:+18003681019"
            className="inline-flex min-h-6 items-center underline underline-offset-2 hover:decoration-2"
          >
            1-800-368-1019
          </a>
          . We will not retaliate against you for filing a complaint.
        </P>
      </Section>

      <Section id="changes" title="Changes to this notice">
        <P>
          We may change this notice, and the changes will apply to all information we have about you. The current
          notice is always available at our offices, on our website, and on request.
        </P>
      </Section>

      <Section id="contact" title="Contact">
        <dl className="mt-4 space-y-2 leading-relaxed text-text">
          <div>
            <dt className="inline font-semibold">Privacy Officer:</dt> <dd className="inline"><Blank>NAME</Blank></dd>
          </div>
          <div>
            <dt className="inline font-semibold">Phone:</dt> <dd className="inline"><Phone /></dd>
          </div>
          <div>
            <dt className="inline font-semibold">Email:</dt> <dd className="inline"><Blank>PRACTICE EMAIL</Blank></dd>
          </div>
          <div>
            <dt className="inline font-semibold">Mail:</dt>{" "}
            <dd className="inline">
              {PRACTICE.legalName}, Attn: Privacy Officer, <OfficeLink office={OFFICES.grantsboro} />
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold">Effective date:</dt> <dd className="inline"><Blank>DATE</Blank></dd>
          </div>
        </dl>
      </Section>
    </LegalShell>
  );
}
