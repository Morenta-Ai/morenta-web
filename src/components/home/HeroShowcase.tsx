import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export default function HeroShowcase() {
  return (
    <figure>
      <div className="relative aspect-[5/4] overflow-hidden rounded-card bg-paper-2">
        <Image
          src="/work/revive/collector-home.webp"
          alt="Revive collector app home screen showing the next pickup and today's totals"
          width={792}
          height={1714}
          priority
          sizes="(min-width: 1024px) 22vw, 42vw"
          className="absolute right-[9%] top-[8%] w-[38%] drop-shadow-[0_24px_32px_rgba(14,20,36,0.18)]"
        />
        <Image
          src="/work/revive/customer-home.webp"
          alt="Revive customer app home screen showing wallet balance and an active pickup"
          width={716}
          height={1509}
          priority
          sizes="(min-width: 1024px) 22vw, 42vw"
          className="absolute left-[12%] top-[18%] w-[37%] drop-shadow-[0_24px_32px_rgba(14,20,36,0.22)]"
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 font-mono text-xs text-mist-2">
        <span>Revive: customer and collector apps, built by Morenta</span>
        <Link href="/work/revive" className="inline-flex shrink-0 items-center gap-1 text-mist hover:text-signal">
          Case study
          <ArrowIcon className="size-3.5" />
        </Link>
      </figcaption>
    </figure>
  );
}
