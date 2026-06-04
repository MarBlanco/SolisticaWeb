import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: ComponentPropsWithoutRef<"input">) {
  return (
    <input
      className={cn(
        "min-h-12 w-full rounded-token border border-border bg-white px-4 text-sm text-foreground shadow-sm transition-colors duration-200 placeholder:text-neutral-500 hover:border-neutral-300 focus:border-violet",
        className
      )}
      {...props}
    />
  );
}