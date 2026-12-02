import { cx } from "@/lib/cx";

type TagListProps = {
  items: string[];
  className?: string;
};

export default function TagList({ items, className }: TagListProps) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-xs text-fg-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
