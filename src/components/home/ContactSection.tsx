import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/content/site";

const nextSteps = [
  { title: "We reply within one working day", description: "With questions, or a time for a call." },
  { title: "A 30-minute call", description: "We learn about the problem, the users and your deadline." },
  { title: "A written proposal", description: "Scope, timeline and a fixed price, usually within a week." },
];

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="spotlight border-t border-line py-24 lg:py-32">
      <Container>
        <SectionHeader
          id="contact-heading"
          label="Contact"
          title={
            <>
              Tell us what you are building<span className="text-accent">.</span>
            </>
          }
          intro={<p>A few lines is enough to start. The more we know about the goal, the more useful our reply will be.</p>}
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div className="relative rounded-card border border-line bg-raised p-6 sm:p-10">
            <ContactForm />
          </div>

          <aside className="space-y-12">
            <div>
              <h3 className="font-mono text-xs text-fg-subtle">What happens next</h3>
              <ol className="mt-5 border-t border-line">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] border-b border-line py-5">
                    <span className="font-mono text-xs text-accent-fg">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-tight">{step.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-mono text-xs text-fg-subtle">Prefer email?</h3>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-block font-display text-2xl font-semibold tracking-tight underline decoration-line-strong underline-offset-[6px] hover:decoration-accent"
              >
                {site.email}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                {site.legalName}, {site.location}
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
