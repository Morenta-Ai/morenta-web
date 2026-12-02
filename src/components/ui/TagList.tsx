import { cx } from "@/lib/cx";
import type { Surface } from "./ButtonLink";

type TagListProps = {
  items: string[];
  surface?: Surface;
  className?: string;
};

export default function TagList({ items, surface = "paper", className }: TagListProps) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cx(
            "rounded-md border px-2.5 py-1 font-mono text-xs",
            surface === "night" ? "border-night-line text-mist-2" : "border-line-strong text-ink-2",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
