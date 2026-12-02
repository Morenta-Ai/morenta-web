import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import ArrowIcon from "./ArrowIcon";

export type Surface = "night" | "paper";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  surface?: Surface;
  size?: "sm" | "md";
  withArrow?: boolean;
  className?: string;
};

const sizeClasses = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-12 px-5 text-[0.95rem]",
};

const primaryClasses = "bg-signal text-night hover:bg-signal-hover";

const secondaryClasses: Record<Surface, string> = {
  night: "border border-night-line text-mist hover:border-mist-2",
  paper: "border border-line-strong text-ink hover:border-ink",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  surface = "paper",
  size = "md",
  withArrow = false,
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors",
        sizeClasses[size],
        variant === "primary" ? primaryClasses : secondaryClasses[surface],
        className,
      )}
    >
      {children}
      {withArrow && <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}
