import { cx } from "@/lib/cx";

type ArrowIconProps = {
  className?: string;
  direction?: "right" | "up-right";
};

export default function ArrowIcon({ className, direction = "right" }: ArrowIconProps) {
  const path = direction === "right" ? "M3 8h10M9 4l4 4-4 4" : "M5 11l6-6M6 5h5v5";
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx("size-4 shrink-0", className)}
    >
      <path d={path} />
    </svg>
  );
}
