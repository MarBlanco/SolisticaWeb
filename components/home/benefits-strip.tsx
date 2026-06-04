import { Gift, Headphones, Truck } from "lucide-react";
import type { Benefit } from "@/features/home/types/home";

const icons = [Truck, Headphones, Gift];

export function BenefitsStrip({ benefits }: { benefits: Benefit[] }) {
  return (
    <section className="container-page py-8">
      <div className="grid gap-3 rounded-panel border border-border bg-white p-4 shadow-panel md:grid-cols-3">
        {benefits.map((benefit, index) => {
          const Icon = icons[index] ?? Gift;
          return (
            <div key={benefit.title} className="flex gap-4 rounded-token bg-background p-5">
              <Icon aria-hidden="true" className="size-6 shrink-0 text-violet" />
              <div>
                <h2 className="text-base font-semibold">{benefit.title}</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{benefit.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}