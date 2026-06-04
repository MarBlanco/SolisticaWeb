import { Baby, BriefcaseBusiness, Cake, Gift, Heart, PartyPopper, Sparkles } from "lucide-react";
import Link from "next/link";
import type { Shortcut } from "@/features/home/types/home";

const icons = [Gift, Heart, Sparkles, PartyPopper, Baby, Cake, BriefcaseBusiness];

export function OccasionShortcuts({ items }: { items: Shortcut[] }) {
  return (
    <section id="ocasiones" className="container-page py-8">
      <h2 className="text-center font-serif text-2xl font-semibold">Regalos por ocasión</h2>
      <div className="scrollbar-none mt-6 grid grid-flow-col auto-cols-[31%] gap-4 overflow-x-auto pb-2 text-center sm:auto-cols-[18%] lg:grid-flow-row lg:grid-cols-7 lg:overflow-visible">
        {items.map((item, index) => {
          const Icon = icons[index] ?? Gift;
          return (
            <Link key={item.href} href={item.href} className="group grid justify-items-center gap-2 rounded-panel p-2 transition-colors duration-200 hover:bg-white">
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-white text-violet shadow-panel transition-transform duration-200 group-hover:-translate-y-1">
                <Icon aria-hidden="true" className="size-7" />
              </span>
              <span className="text-xs font-bold text-neutral-700">{item.title}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}