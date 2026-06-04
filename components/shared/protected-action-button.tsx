import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ProtectedActionButton({
  label,
  href,
  children,
  className
}: {
  label: string;
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const loginHref = `/login?callbackUrl=${encodeURIComponent(href)}`;

  return (
    <Link
      href={loginHref}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex min-h-10 items-center justify-center rounded-token border border-border bg-white px-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-violet hover:text-violet",
        className
      )}
    >
      {children}
    </Link>
  );
}