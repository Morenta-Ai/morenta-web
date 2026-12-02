import type { Metadata } from "next";
import Link from "next/link";
import ClosingCta from "@/components/home/ClosingCta";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { services } from "@/content/services";
import { cx } from "@/lib/cx";

/** Returns true for the last item of an odd-length list, so a two-column grid has no empty cell. */
function isLoneLastItem(index: number, length: number): boolean {
  return length % 2 === 1 && index === length - 1;
}

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mobile app development, full stack web development, SEO, UI/UX design and AI and robotics, from one team in Colombo, Sri Lanka.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Everything it takes to put software in front of your customers"
        intro={
          <p>
            Most projects use more than one of these. A booking app needs design, a mobile build, an admin dashboard
            and a way to be found. We cover all of it, so nothing falls between two suppliers.
          </p>
        }
      />

      <Container className="py-24 lg:py-32">
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.slug} className={cx("bg-canvas", isLoneLastItem(index, services.length) && "md:col-span-2")}>
              <Link href={`/services/${service.slug}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-raised lg:p-10">
                <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight">{service.title}</h2>
                <p className="mt-4 leading-relaxed text-fg-muted">{service.intro}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {service.offerings.map((offering) => (
                    <li key={offering.title} className="flex items-baseline gap-2 text-sm text-fg">
                      <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent" />
                      {offering.title}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent-fg md:mt-auto">
                  More on {service.shortTitle}
                  <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <ClosingCta />
    </>
  );
}
