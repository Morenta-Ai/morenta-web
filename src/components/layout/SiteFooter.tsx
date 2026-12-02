import Link from "next/link";
import Logo from "@/components/brand/Logo";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";

const footerLinks = [...site.nav, { label: "Contact", href: "/#contact" }, { label: "Privacy", href: "/privacy" }];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-fg-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-fg-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Registered in Sri Lanka.
          </p>
          <a href={`mailto:${site.email}`} className="hover:text-fg">
            {site.email}
          </a>
        </Container>
      </div>
    </footer>
  );
}
