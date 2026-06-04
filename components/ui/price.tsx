import { formatPrice } from "@/lib/utils";

export function Price({ value }: { value: number }) {
  return <span className="font-semibold text-foreground">{formatPrice(value)}</span>;
}