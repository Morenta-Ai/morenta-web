import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Faq } from "@/content/faqs";
import { site } from "@/content/site";

type FaqListProps = {
  faqs: Faq[];
  title?: string;
};

export default function FaqList({ faqs, title = "Before you get in touch" }: FaqListProps) {
  return (
    <section aria-labelledby="faq-heading" className="py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader
          id="faq-heading"
          label="Questions"
          title={title}
          intro={
            <p>
              Something else on your mind? Email{" "}
              <a href={`mailto:${site.email}`} className="text-signal-ink underline underline-offset-4 hover:text-ink">
                {site.email}
              </a>
              .
            </p>
          }
        />
        <div className="border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden className="relative size-3.5 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink transition-transform group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-2">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
