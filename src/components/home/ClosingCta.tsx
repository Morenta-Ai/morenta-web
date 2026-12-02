import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";

export default function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="on-night border-b border-night-line bg-night py-20 text-mist lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 id="cta-heading" className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
            Tell us what you are building.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist-2">
            Send a few lines about the project. We reply within one working day with questions, or a time to talk.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <ButtonLink href="/contact" surface="night" withArrow>
            Start a project
          </ButtonLink>
          <a href={`mailto:${site.email}`} className="text-sm text-mist-2 underline underline-offset-4 hover:text-mist">
            or email {site.email}
          </a>
        </div>
      </Container>
    </section>
  );
}
