import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import ArrowIcon from "./ArrowIcon";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  withArrow?: boolean;
  className?: string;
};

const sizeClasses = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
};

const variantClasses = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line-strong text-fg hover:border-fg",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        sizeClasses[size],
        variantClasses[variant],
        className,
      )}
    >
      {children}
      {withArrow && <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}
