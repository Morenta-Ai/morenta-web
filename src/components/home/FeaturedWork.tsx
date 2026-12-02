import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import PhoneGallery from "@/components/work/PhoneGallery";
import type { Project } from "@/content/projects";

export default function FeaturedWork({ project }: { project: Project }) {
  return (
    <section aria-label="Featured work" className="on-night bg-night py-20 text-mist lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader
              surface="night"
              label={`Featured work  /  ${project.name}`}
              title={project.headline}
              intro={<p>{project.summary}</p>}
            />
            <div className="mt-9">
              <ButtonLink href={`/work/${project.slug}`} surface="night" withArrow>
                Read the case study
              </ButtonLink>
            </div>
          </div>

          <dl className="grid content-start gap-px self-end overflow-hidden rounded-card border border-night-line bg-night-line sm:grid-cols-2">
            {project.parts.map((part) => (
              <div key={part.name} className="bg-night p-6">
                <dt className="font-display text-lg font-semibold text-mist">{part.name}</dt>
                <dd className="mt-1 font-mono text-xs text-mist-2">{part.platform}</dd>
                <dd className="mt-3 text-sm leading-relaxed text-mist-2">{part.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 rounded-card bg-night-2 px-4 py-10 sm:px-8 lg:mt-20 lg:px-12 lg:py-14">
          <PhoneGallery images={project.gallery.slice(0, 4)} />
        </div>
      </Container>
    </section>
  );
}
