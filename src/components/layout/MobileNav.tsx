"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/site";

export default function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-fg"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full mt-2 rounded-xl border border-line bg-raised px-4 pb-5 pt-1"
        >
          <ul>
            {items.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link href={item.href} onClick={close} className="block py-4 font-display text-xl text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            onClick={close}
            className="mt-4 flex h-12 items-center justify-center rounded-lg bg-accent font-medium text-on-accent"
          >
            Start a project
          </Link>
        </nav>
      )}
    </div>
  );
}
