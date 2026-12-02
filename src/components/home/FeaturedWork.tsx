import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import PhoneGallery from "@/components/work/PhoneGallery";
import type { Project } from "@/content/projects";

export default function FeaturedWork({ project }: { project: Project }) {
  return (
    <section aria-label="Featured work" className="border-y border-line bg-raised py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader
              label={`Featured work  /  ${project.name}`}
              title={project.headline}
              intro={<p>{project.summary}</p>}
            />
            <div className="mt-9">
              <ButtonLink href={`/work/${project.slug}`} withArrow>
                Read the case study
              </ButtonLink>
            </div>
          </div>

          <dl className="grid content-start gap-px self-end overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
            {project.parts.map((part) => (
              <div key={part.name} className="bg-raised p-6">
                <dt className="font-display text-lg font-semibold text-fg">{part.name}</dt>
                <dd className="mt-1 font-mono text-xs text-accent-fg">{part.platform}</dd>
                <dd className="mt-3 text-sm leading-relaxed text-fg-muted">{part.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="spotlight mt-16 overflow-hidden rounded-card border border-line bg-canvas px-4 py-12 sm:px-8 lg:mt-20 lg:px-12 lg:py-16">
          <PhoneGallery images={project.gallery.slice(0, 4)} />
        </div>
      </Container>
    </section>
  );
}
