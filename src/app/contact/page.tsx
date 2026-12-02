import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project. Morenta replies to every enquiry within one working day.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "We reply within one working day", description: "With questions, or a time for a call." },
  { title: "A 30-minute call", description: "We learn about the problem, the users and your deadline." },
  { title: "A written proposal", description: "Scope, timeline and a fixed price, usually within a week." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Tell us about your project"
        intro={<p>A few lines is enough to start. The more we know about the goal, the more useful our reply will be.</p>}
      />

      <Container className="grid gap-14 py-20 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20 lg:py-28">
        <div className="relative rounded-card border border-line bg-raised p-6 sm:p-10">
          <ContactForm />
        </div>

        <aside className="space-y-12">
          <div>
            <h2 className="font-mono text-xs text-fg-subtle">What happens next</h2>
            <ol className="mt-5 border-t border-line">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] border-b border-line py-5">
                  <span className="font-mono text-xs text-accent-fg">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-mono text-xs text-fg-subtle">Prefer email?</h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block font-display text-2xl font-semibold tracking-tight underline decoration-line-strong underline-offset-[6px] hover:decoration-accent"
            >
              {site.email}
            </a>
          </div>

          <div>
            <h2 className="font-mono text-xs text-fg-subtle">Where we are</h2>
            <p className="mt-3 leading-relaxed text-fg-muted">
              {site.legalName}
              <br />
              {site.location}
            </p>
          </div>
        </aside>
      </Container>
    </>
  );
}
