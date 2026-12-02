import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `How ${site.legalName} handles the personal information you send through this website.`,
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "What we collect",
    body: "When you use the contact form we receive your name, email address, company if you give it, the service and timeline you choose and your message. We do not use tracking cookies or advertising trackers on this site.",
  },
  {
    heading: "Why we collect it",
    body: "Only to reply to your enquiry and, if you become a client, to run the project. We never sell your information or add you to a mailing list without asking.",
  },
  {
    heading: "Who processes it",
    body: "Form messages are delivered to our inbox by Resend, an email delivery service. The site is hosted by a cloud provider that keeps standard server logs, such as IP addresses, for security.",
  },
  {
    heading: "How long we keep it",
    body: "Enquiries that do not lead to a project are deleted within 12 months. Client records are kept for as long as the law requires.",
  },
  {
    heading: "Your rights",
    body: `You can ask us what we hold about you, ask us to correct it or ask us to delete it. Write to ${site.email} and we will respond within 30 days.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Legal" title="Privacy notice" intro={<p>Last updated 2 December 2026.</p>} />
      <Container className="py-16 lg:py-24">
        <div className="max-w-3xl border-t border-line">
          {sections.map((section) => (
            <section key={section.heading} className="grid gap-3 border-b border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
              <h2 className="font-display text-lg font-semibold tracking-tight">{section.heading}</h2>
              <p className="leading-relaxed text-fg-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
