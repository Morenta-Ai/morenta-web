import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/content/services";

export default function ServicesIndex() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-24 lg:py-32">
      <Container>
        <SectionHeader id="services-heading" label="Services" title="Five disciplines, one team that ships" />

        <ol className="mt-14 border-t border-line">
          {services.map((service, index) => (
            <li
              key={service.slug}
              className="group grid gap-3 border-b border-line py-8 sm:grid-cols-[3.5rem_1fr] sm:items-baseline lg:grid-cols-[4rem_minmax(0,24rem)_1fr] lg:gap-8 lg:py-10"
            >
              <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent-fg">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-tight lg:text-[2rem]">{service.title}</h3>
              <div className="sm:col-start-2 lg:col-start-auto">
                <p className="max-w-xl leading-relaxed text-fg-muted">{service.summary}</p>
                <p className="mt-3 font-mono text-xs text-fg-subtle">{service.deliverables.join("  /  ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
