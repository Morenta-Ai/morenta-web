import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/home/ClosingCta";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import TagList from "@/components/ui/TagList";
import PhoneGallery from "@/components/work/PhoneGallery";
import { getProject, projects, type Project } from "@/content/projects";
import { getService } from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

/** Returns the label and value pairs shown under the case study heading. */
function projectFacts(project: Project) {
  return [
    { label: "Sector", value: project.sector },
    { label: "Year", value: project.year },
    { label: "Scope", value: project.parts.map((part) => part.name).join(", ") },
    {
      label: "Services",
      value: project.serviceSlugs.flatMap((slug) => getService(slug)?.title ?? []).join(", "),
    },
  ];
}

function NarrativeBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="grid gap-4 border-t border-line py-10 lg:grid-cols-[14rem_1fr] lg:gap-12">
      <h2 className="font-mono text-xs text-ink-3">{label}</h2>
      <p className="max-w-3xl font-display text-[1.45rem] leading-snug tracking-tight text-ink lg:text-[1.7rem]">
        {text}
      </p>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader label={`Case study  /  ${project.name}`} title={project.headline} intro={<p>{project.summary}</p>}>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-4">
          {projectFacts(project).map((fact) => (
            <div key={fact.label} className="bg-night p-5">
              <dt className="font-mono text-xs text-mist-2">{fact.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-mist">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-label={`${project.name} screens`} className="bg-paper-2 py-16 lg:py-24">
        <Container>
          <PhoneGallery images={project.gallery} columns={3} className="mx-auto max-w-5xl" />
        </Container>
      </section>

      <Container className="py-16 lg:py-24">
        <NarrativeBlock label="The challenge" text={project.challenge} />
        <NarrativeBlock label="Our approach" text={project.approach} />
      </Container>

      <section aria-labelledby="built-heading" className="pb-20 lg:pb-28">
        <Container>
          <SectionHeader id="built-heading" label="What we built" title="The pieces of the platform" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
            {project.parts.map((part, index) => (
              <li key={part.name} className="bg-paper p-8">
                <span className="font-mono text-xs text-ink-3">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{part.name}</h3>
                <p className="mt-1 font-mono text-xs text-signal-ink">{part.platform}</p>
                <p className="mt-4 leading-relaxed text-ink-2">{part.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-mono text-xs text-ink-3">Highlights</h3>
              <ul className="mt-5 border-t border-line">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="border-b border-line py-4 leading-relaxed">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs text-ink-3">Technology</h3>
              <TagList items={project.stack} className="mt-5" />
            </div>
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
