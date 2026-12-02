import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";
import HeroShowcase from "./HeroShowcase";

export default function Hero() {
  return (
    <section className="spotlight relative overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <Container className="relative grid items-center gap-16 pb-28 pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-44 lg:pt-44">
        <div>
          <p className="flex animate-rise items-center gap-2.5 font-mono text-xs text-fg-muted">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            Software studio in {site.location}
          </p>
          <h1 className="mt-7 animate-rise text-[clamp(2.7rem,5.4vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] [animation-delay:80ms]">
            We build the apps and platforms your business runs on<span className="text-accent">.</span>
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-fg-muted [animation-delay:160ms]">
            Mobile apps, web platforms and AI systems for companies in Sri Lanka and abroad. One team takes you from
            the first workshop to launch, and stays on for what comes after.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
            <ButtonLink href="/#contact" withArrow>
              Start a project
            </ButtonLink>
            <ButtonLink href="/#work" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>
        <HeroShowcase />
      </Container>

      <p
        aria-hidden
        className="ghost-word pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(7rem,24vw,22rem)]"
      >
        morenta
      </p>
    </section>
  );
}
