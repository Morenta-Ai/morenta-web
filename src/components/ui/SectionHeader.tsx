import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export default function SectionHeader({ label, title, intro, as: Heading = "h2", id, className }: SectionHeaderProps) {
  return (
    <div className={cx("max-w-3xl", className)}>
      <p className="flex items-center gap-2.5 font-mono text-xs text-fg-subtle">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        {label}
      </p>
      <Heading
        id={id}
        className={cx(
          "mt-5 font-semibold leading-[1.04] tracking-[-0.03em] text-fg",
          Heading === "h1" ? "text-[clamp(2.5rem,5.5vw,4.4rem)]" : "text-[clamp(2.1rem,4.2vw,3.3rem)]",
        )}
      >
        {title}
      </Heading>
      {intro && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{intro}</div>}
    </div>
  );
}
