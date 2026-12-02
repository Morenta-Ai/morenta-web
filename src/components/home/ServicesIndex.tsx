import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/content/services";

export default function ServicesIndex() {
  return (
    <section aria-labelledby="services-heading" className="py-24 lg:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader id="services-heading" label="Services" title="Five disciplines, one team that ships" />
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:text-fg">
            All services
            <ArrowIcon />
          </Link>
        </div>

        <ol className="mt-12 border-t border-line">
          {services.map((service, index) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-3 py-8 transition-colors hover:bg-raised sm:grid-cols-[3.5rem_1fr_auto] sm:items-baseline sm:px-4 lg:grid-cols-[4rem_minmax(0,24rem)_1fr_auto] lg:gap-8 lg:py-10"
              >
                <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent-fg">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-fg lg:text-[2rem]">
                  {service.title}
                </h3>
                <div className="sm:col-start-2 lg:col-start-auto">
                  <p className="max-w-xl leading-relaxed text-fg-muted">{service.summary}</p>
                  <p className="mt-3 font-mono text-xs text-fg-subtle">{service.deliverables.join("  /  ")}</p>
                </div>
                <ArrowIcon className="hidden size-5 text-fg-subtle transition-all group-hover:translate-x-1 group-hover:text-accent-fg sm:block sm:col-start-3 sm:row-start-1 lg:col-start-4" />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
