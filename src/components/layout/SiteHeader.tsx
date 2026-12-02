import Link from "next/link";
import Logo from "@/components/brand/Logo";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";
import MobileNav from "./MobileNav";
import NavLinks from "./NavLinks";

export default function SiteHeader() {
  return (
    <header className="on-night sticky top-0 z-40 border-b border-night-line bg-night">
      <Container className="relative flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks items={site.nav} />
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/contact" size="sm" surface="night">
              Start a project
            </ButtonLink>
          </div>
          <MobileNav items={site.nav} />
        </div>
      </Container>
    </header>
  );
}
