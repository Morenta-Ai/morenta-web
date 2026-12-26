import Container from "@/components/ui/Container";

export type PolicySection = {
  heading: string;
  body?: string;
  points?: string[];
};

export default function PolicySections({ sections }: { sections: PolicySection[] }) {
  return (
    <Container className="py-16 lg:py-24">
      <div className="max-w-3xl border-t border-line">
        {sections.map((section) => (
          <section key={section.heading} className="grid gap-3 border-b border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
            <h2 className="font-display text-lg font-semibold tracking-tight">{section.heading}</h2>
            <div className="space-y-4 leading-relaxed text-fg-muted">
              {section.body && <p>{section.body}</p>}
              {section.points && (
                <ul className="list-disc space-y-2 pl-5">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
