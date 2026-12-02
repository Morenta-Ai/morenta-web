import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/home/ClosingCta";
import FaqList from "@/components/home/FaqList";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import TagList from "@/components/ui/TagList";
import ProjectCard from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";
import { getService, services } from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedProjects = projects.filter((project) => project.serviceSlugs.includes(service.slug));

  return (
    <>
      <PageHeader label={`Services  /  ${service.shortTitle}`} title={service.title} intro={<p>{service.intro}</p>}>
        <TagList items={service.deliverables} className="mt-8" />
      </PageHeader>

      <section aria-labelledby="offerings-heading" className="py-24 lg:py-32">
        <Container>
          <SectionHeader id="offerings-heading" label="What we do" title="What is included" />
          <ul className="mt-12 grid gap-x-12 border-t border-line md:grid-cols-2">
            {service.offerings.map((offering) => (
              <li key={offering.title} className="border-b border-line py-8">
                <h3 className="text-2xl font-semibold tracking-tight">{offering.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-fg-muted">{offering.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-4 lg:grid-cols-[14rem_1fr] lg:items-baseline">
            <h3 className="font-mono text-xs text-fg-subtle">Tools we use</h3>
            <TagList items={service.stack} />
          </div>
        </Container>
      </section>

      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-heading" className="theme-light bg-canvas py-24 text-fg lg:py-32">
          <Container>
            <SectionHeader id="related-heading" label="Related work" title="Where we have done this before" />
            <ul className="mt-12 grid gap-8">
              {relatedProjects.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <FaqList faqs={service.questions} title={`Common questions about ${service.shortTitle}`} />
      <ClosingCta />
    </>
  );
}
