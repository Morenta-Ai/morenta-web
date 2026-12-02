import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/content/services";

export default function ServicesIndex() {
  return (
    <section aria-labelledby="services-heading" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader id="services-heading" label="Services" title="Five disciplines, one team that ships" />
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-ink hover:text-ink">
            All services
            <ArrowIcon />
          </Link>
        </div>

        <ol className="mt-12 border-t border-line">
          {services.map((service, index) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-3 py-7 transition-colors hover:bg-paper-2 sm:grid-cols-[3.5rem_1fr_auto] sm:items-baseline sm:px-3 lg:grid-cols-[4rem_minmax(0,22rem)_1fr_auto] lg:gap-8"
              >
                <span className="font-mono text-xs text-ink-3">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink lg:text-[1.7rem]">
                  {service.title}
                </h3>
                <div className="sm:col-start-2 lg:col-start-auto">
                  <p className="max-w-xl leading-relaxed text-ink-2">{service.summary}</p>
                  <p className="mt-3 font-mono text-xs text-ink-3">{service.deliverables.join("  /  ")}</p>
                </div>
                <ArrowIcon className="hidden size-5 text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-signal-ink sm:block sm:col-start-3 sm:row-start-1 lg:col-start-4" />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
