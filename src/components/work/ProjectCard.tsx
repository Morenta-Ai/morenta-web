import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import TagList from "@/components/ui/TagList";
import type { Project } from "@/content/projects";
import { getService } from "@/content/services";

/** Returns the short titles of the services a project used. */
function serviceNames(project: Project): string[] {
  return project.serviceSlugs.flatMap((slug) => getService(slug)?.shortTitle ?? []);
}

export default function ProjectCard({ project }: { project: Project }) {
  const [front, back] = project.gallery;

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid overflow-hidden rounded-card border border-line bg-paper transition-colors hover:border-line-strong lg:grid-cols-[1fr_1fr]"
    >
      <div className="flex flex-col p-8 lg:p-12">
        <p className="font-mono text-xs text-ink-3">
          {project.sector}  /  {project.year}
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight lg:text-4xl">{project.name}</h3>
        <p className="mt-2 font-display text-xl text-ink-2">{project.headline}</p>
        <p className="mt-5 leading-relaxed text-ink-2">{project.summary}</p>
        <TagList items={serviceNames(project)} className="mt-6" />
        <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-signal-ink lg:mt-auto lg:pt-8">
          Read the case study
          <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
      <div className="relative min-h-80 bg-paper-2 lg:min-h-0">
        <Image
          src={back.src}
          alt=""
          width={back.width}
          height={back.height}
          sizes="(min-width: 1024px) 18vw, 40vw"
          className="absolute right-[12%] top-[10%] w-[34%] drop-shadow-[0_20px_28px_rgba(14,20,36,0.18)]"
        />
        <Image
          src={front.src}
          alt=""
          width={front.width}
          height={front.height}
          sizes="(min-width: 1024px) 18vw, 40vw"
          className="absolute left-[14%] top-[20%] w-[34%] drop-shadow-[0_20px_28px_rgba(14,20,36,0.22)] transition-transform duration-300 group-hover:-translate-y-1"
        />
      </div>
    </Link>
  );
}
