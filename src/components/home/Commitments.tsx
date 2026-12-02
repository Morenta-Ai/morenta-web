import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { commitments } from "@/content/process";

export default function Commitments() {
  return (
    <section aria-labelledby="commitments-heading" className="theme-light border-t border-line bg-raised py-24 text-fg lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader
          id="commitments-heading"
          label="Working with us"
          title="What you can hold us to"
          intro={<p>These go into every contract we sign, whatever the size of the project.</p>}
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <ul className="border-t border-line-strong">
          {commitments.map((commitment) => (
            <li key={commitment.title} className="grid gap-2 border-b border-line-strong py-7 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
              <h3 className="font-display text-xl font-semibold tracking-tight">{commitment.title}</h3>
              <p className="leading-relaxed text-fg-muted">{commitment.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
