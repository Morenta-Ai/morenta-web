"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/site";
import { cx } from "@/lib/cx";

/** Returns the section id a nav link scrolls to. */
function sectionId(href: string): string {
  return href.split("#")[1] ?? "";
}

/** Tracks which of the given sections is in the middle of the viewport. */
function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids.flatMap((id) => document.getElementById(id) ?? []);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const navIds = (items: NavItem[]) => items.map((item) => sectionId(item.href));

export default function NavLinks({ items }: { items: NavItem[] }) {
  const [ids] = useState(() => navIds(items));
  const active = useActiveSection(ids);

  return (
    <ul className="flex items-center gap-1">
      {items.map((item) => {
        const isActive = active === sectionId(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={cx(
                "rounded-md px-3 py-2 text-sm transition-colors",
                isActive ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
