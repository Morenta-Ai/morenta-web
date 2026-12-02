import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";

export default function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="py-16 lg:py-24">
      <Container>
        <div className="spotlight relative overflow-hidden rounded-2xl border border-line bg-raised px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <div aria-hidden className="dot-grid absolute inset-0" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 id="cta-heading" className="text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Tell us what you are building<span className="text-accent">.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
                Send a few lines about the project. We reply within one working day with questions, or a time to talk.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <ButtonLink href="/contact" withArrow>
                Start a project
              </ButtonLink>
              <a href={`mailto:${site.email}`} className="text-sm text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
                or email {site.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
