import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export default function HeroShowcase() {
  return (
    <figure className="animate-rise [animation-delay:200ms]">
      <div className="relative mx-auto aspect-[1/1] w-full max-w-[34rem]">
        <Image
          src="/work/revive/collector-home.webp"
          alt="Revive collector app home screen showing the next pickup and today's totals"
          width={792}
          height={1714}
          priority
          sizes="(min-width: 1024px) 20vw, 40vw"
          className="absolute right-[6%] top-[2%] w-[42%] rotate-[5deg] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
        />
        <Image
          src="/work/revive/customer-home.webp"
          alt="Revive customer app home screen showing wallet balance and an active pickup"
          width={716}
          height={1509}
          priority
          sizes="(min-width: 1024px) 20vw, 40vw"
          className="absolute left-[8%] top-[10%] w-[41%] -rotate-[4deg] drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
        />
      </div>
      <figcaption className="mx-auto mt-2 flex max-w-[34rem] items-center justify-between gap-4 border-t border-line pt-4 font-mono text-xs text-fg-subtle">
        <span>Revive: customer and collector apps, built by Morenta</span>
        <Link href="/work/revive" className="inline-flex shrink-0 items-center gap-1 text-fg hover:text-accent-fg">
          Case study
          <ArrowIcon className="size-3.5" />
        </Link>
      </figcaption>
    </figure>
  );
}
