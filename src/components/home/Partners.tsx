import Image from "next/image";
import Container from "@/components/ui/Container";
import type { Partner } from "@/content/partners";

function PartnerMark({ partner }: { partner: Partner }) {
  const mark = partner.logo ? (
    <Image
      src={partner.logo.src}
      alt={partner.name}
      width={partner.logo.width}
      height={partner.logo.height}
      className="max-h-9 w-auto opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
    />
  ) : (
    <span className="font-display text-lg font-semibold tracking-tight text-fg-subtle">{partner.name}</span>
  );

  if (!partner.href) return mark;
  return (
    <a href={partner.href} target="_blank" rel="noopener noreferrer">
      {mark}
    </a>
  );
}

export default function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="partners-heading" className="border-y border-line py-14">
      <Container className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-12">
        <h2 id="partners-heading" className="font-mono text-xs text-fg-subtle">
          Partners and clients we work with
        </h2>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <li key={partner.name} className="flex h-24 items-center justify-center bg-canvas px-4 text-center">
              <PartnerMark partner={partner} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
