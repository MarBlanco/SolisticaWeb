import Link from "next/link";
import type { Shortcut } from "@/features/home/types/home";

export function BudgetShortcuts({ items }: { items: Shortcut[] }) {
  return (
    <section className="container-page py-8">
      <div className="rounded-soft border border-border bg-white p-4 shadow-panel">
        <div className="mb-4 flex flex-col gap-1 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-violet">Elegí por presupuesto</p>
          <h2 className="font-serif text-2xl font-semibold">Regalos para cada bolsillo</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-panel bg-[linear-gradient(135deg,#fff7fb,#f6edff)] p-4 transition-transform duration-200 hover:-translate-y-1">
              <span className="block text-lg font-bold text-violet">{item.title}</span>
              <span className="mt-1 block text-sm text-neutral-600">{item.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}