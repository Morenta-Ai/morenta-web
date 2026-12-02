import { cx } from "@/lib/cx";
import type { Surface } from "@/components/ui/ButtonLink";

type LogoProps = {
  surface?: Surface;
  className?: string;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={cx("size-8", className)}>
      <rect width="32" height="32" rx="7" fill="#ff6a2b" />
      <path
        d="M8.5 22.5v-13l7.5 8 7.5-8v13"
        fill="none"
        stroke="#0b1120"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ surface = "night", className }: LogoProps) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cx(
          "font-display text-xl font-semibold tracking-tight",
          surface === "night" ? "text-mist" : "text-ink",
        )}
      >
        morenta
      </span>
    </span>
  );
}
