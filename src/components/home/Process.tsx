import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { processStages } from "@/content/process";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="process-heading"
          label="Process"
          title="How a project runs, week by week"
          intro={<p>The same four stages for a landing page or a platform. Only the length of each one changes.</p>}
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-8 lg:gap-y-0">
          {processStages.map((stage) => (
            <li key={stage.name} className="relative border-t border-ink pt-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid">
              <span aria-hidden className="absolute -top-[5px] left-0 size-2.5 bg-signal" />
              <p className="font-mono text-xs text-ink-3">{stage.duration}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{stage.name}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{stage.description}</p>
              <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
                {stage.deliverables.map((deliverable) => (
                  <li key={deliverable} className="text-sm text-ink">
                    {deliverable}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
