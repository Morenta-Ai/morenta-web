import type { Metadata } from "next";
import ClosingCta from "@/components/home/ClosingCta";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ProjectCard from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies of mobile apps, web platforms and AI systems designed and built by Morenta.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        label="Work"
        title="Software people use every day"
        intro={<p>A closer look at what we have designed and built, the problems behind it and how it works.</p>}
      />

      <Container className="py-24 lg:py-32">
        <ul className="grid gap-8">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 rounded-card border border-dashed border-line-strong p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">More case studies are on the way</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-fg-muted">
              Some of our work is covered by confidentiality agreements. Tell us what you are planning and we will
              walk you through the projects closest to it.
            </p>
          </div>
          <a
            href={`mailto:${site.email}?subject=Examples%20of%20your%20work`}
            className="text-sm font-medium text-accent-fg underline underline-offset-4 hover:text-fg"
          >
            Ask for examples
          </a>
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}
