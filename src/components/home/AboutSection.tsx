import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { about } from "@/content/about";
import { commitments } from "@/content/process";

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="theme-light border-t border-line bg-raised py-24 text-fg lg:py-32">
      <Container>
        <SectionHeader id="about-heading" label="About" title={about.title} intro={<p>{about.intro}</p>} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="space-y-6">
            {about.story.map((paragraph) => (
              <p key={paragraph} className="font-display text-[1.3rem] leading-snug tracking-tight lg:text-[1.5rem]">
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="self-start border-t border-line-strong">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-b border-line-strong py-4">
                <dt className="font-mono text-xs text-fg-subtle">{fact.label}</dt>
                <dd className="text-right text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-20 font-mono text-xs text-fg-subtle">What you can hold us to</h3>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {commitments.map((commitment) => (
            <li key={commitment.title} className="bg-raised p-6">
              <h4 className="font-display text-lg font-semibold leading-snug tracking-tight">{commitment.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{commitment.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
