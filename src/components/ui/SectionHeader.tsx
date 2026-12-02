import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { Surface } from "./ButtonLink";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  surface?: Surface;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export default function SectionHeader({
  label,
  title,
  intro,
  surface = "paper",
  as: Heading = "h2",
  id,
  className,
}: SectionHeaderProps) {
  const onNight = surface === "night";
  return (
    <div className={cx("max-w-3xl", className)}>
      <p className={cx("flex items-center gap-2.5 font-mono text-xs", onNight ? "text-mist-2" : "text-ink-3")}>
        <span aria-hidden className="size-2 bg-signal" />
        {label}
      </p>
      <Heading
        id={id}
        className={cx(
          "mt-5 font-semibold leading-[1.06] tracking-[-0.025em]",
          Heading === "h1" ? "text-[clamp(2.4rem,5.5vw,4.2rem)]" : "text-[clamp(2rem,4vw,3.1rem)]",
          onNight ? "text-mist" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <div className={cx("mt-5 max-w-2xl text-lg leading-relaxed", onNight ? "text-mist-2" : "text-ink-2")}>
          {intro}
        </div>
      )}
    </div>
  );
}
