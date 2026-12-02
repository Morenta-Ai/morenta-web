import Link from "next/link";
import Logo from "@/components/brand/Logo";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";
import MobileNav from "./MobileNav";
import NavLinks from "./NavLinks";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <Container>
        <div className="relative flex h-14 items-center justify-between gap-6 rounded-xl border border-line bg-canvas/80 pl-4 pr-2 backdrop-blur-md">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden md:block">
            <NavLinks items={site.nav} />
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href="/#contact" size="sm">
                Start a project
              </ButtonLink>
            </div>
            <MobileNav items={site.nav} />
          </div>
        </div>
      </Container>
    </header>
  );
}
