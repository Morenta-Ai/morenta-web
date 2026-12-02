import Link from "next/link";
import Logo from "@/components/brand/Logo";
import Container from "@/components/ui/Container";
import { services } from "@/content/services";
import { site } from "@/content/site";

const companyLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-mono text-xs text-fg-subtle">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const serviceLinks = services.map((service) => ({
    label: service.title,
    href: `/services/${service.slug}`,
  }));

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-fg-muted">{site.description}</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
            {site.email}
          </a>
        </div>
        <FooterColumn title="Services" links={serviceLinks} />
        <FooterColumn title="Company" links={companyLinks} />
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-fg-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Registered in Sri Lanka.
          </p>
          <p>{site.location}</p>
        </Container>
      </div>
    </footer>
  );
}
