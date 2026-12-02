import { cx } from "@/lib/cx";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={cx("size-8", className)}>
      <rect width="32" height="32" rx="8" fill="#ff6a2b" />
      <path
        d="M8.5 22.5v-13l7.5 8 7.5-8v13"
        fill="none"
        stroke="#0b0b0c"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-xl font-semibold tracking-tight text-fg">morenta</span>
    </span>
  );
}
