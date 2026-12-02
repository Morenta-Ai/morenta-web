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
      <h2 className="font-mono text-xs text-fg-subtle">{label}</h2>
      <p className="max-w-3xl font-display text-[1.45rem] leading-snug tracking-tight text-fg lg:text-[1.7rem]">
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
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {projectFacts(project).map((fact) => (
            <div key={fact.label} className="bg-raised p-5">
              <dt className="font-mono text-xs text-fg-subtle">{fact.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-label={`${project.name} screens`} className="spotlight border-b border-line bg-raised py-16 lg:py-24">
        <Container>
          <PhoneGallery images={project.gallery} columns={3} className="mx-auto max-w-5xl" />
        </Container>
      </section>

      <section aria-label="The challenge and our approach" className="theme-light bg-canvas py-16 text-fg lg:py-24">
        <Container>
          <NarrativeBlock label="The challenge" text={project.challenge} />
          <NarrativeBlock label="Our approach" text={project.approach} />
        </Container>
      </section>

      <section aria-labelledby="built-heading" className="py-24 lg:py-32">
        <Container>
          <SectionHeader id="built-heading" label="What we built" title="The pieces of the platform" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
            {project.parts.map((part, index) => (
              <li key={part.name} className="bg-raised p-8">
                <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{part.name}</h3>
                <p className="mt-1 font-mono text-xs text-accent-fg">{part.platform}</p>
                <p className="mt-4 leading-relaxed text-fg-muted">{part.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-mono text-xs text-fg-subtle">Highlights</h3>
              <ul className="mt-5 border-t border-line">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="border-b border-line py-4 leading-relaxed">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs text-fg-subtle">Technology</h3>
              <TagList items={project.stack} className="mt-5" />
            </div>
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
