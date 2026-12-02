import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { services } from "@/content/services";
import { site } from "@/content/site";
import HeroShowcase from "./HeroShowcase";

export default function Hero() {
  return (
    <section className="on-night bg-night text-mist">
      <Container className="grid items-center gap-14 pb-16 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs text-mist-2">
            <span aria-hidden className="size-2 bg-signal" />
            Software studio in {site.location}
          </p>
          <h1 className="mt-6 text-[clamp(2.5rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            We build the apps and platforms your business runs on.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist-2">
            Mobile apps, web platforms and AI systems for companies in Sri Lanka and abroad. One team takes you from
            the first workshop to launch, and stays on for what comes after.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact" surface="night" withArrow>
              Start a project
            </ButtonLink>
            <ButtonLink href="/work" surface="night" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>
        <HeroShowcase />
      </Container>

      <div className="border-t border-night-line">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 font-mono text-xs text-mist-2">What we do</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-sm text-mist transition-colors hover:text-signal">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
