import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function IconButton({ href, label, children, className }: { href: string; label: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors duration-200 hover:border-violet hover:text-violet",
        className
      )}
    >
      {children}
    </Link>
  );
}