import { technologies } from "@/content/stack";

function StackRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {technologies.map((technology) => (
        <li key={technology} className="flex items-center whitespace-nowrap font-display text-2xl font-medium text-fg-muted lg:text-3xl">
          <span className="px-7 lg:px-10">{technology}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
}

export default function StackMarquee() {
  return (
    <section aria-label="Technologies we work with" className="border-y border-line py-8">
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <StackRow />
          <StackRow hidden />
        </div>
      </div>
    </section>
  );
}
