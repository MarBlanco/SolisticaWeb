import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary: "bg-foreground text-background hover:bg-violet",
  secondary: "border border-border bg-white text-foreground hover:border-violet hover:text-violet",
  ghost: "text-foreground hover:bg-muted"
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-token px-5 py-2.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  ariaLabel
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-token px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}