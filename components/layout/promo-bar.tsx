import { CreditCard, Truck } from "lucide-react";

export function PromoBar() {
  return (
    <div className="bg-[linear-gradient(90deg,#f9d7ec,#efe2ff,#fff1d0)] text-center text-xs font-semibold text-neutral-700">
      <div className="container-page flex min-h-8 items-center justify-center gap-3">
        <Truck aria-hidden="true" className="size-3.5 text-violet" />
        <span>Envíos a todo el país</span>
        <span aria-hidden="true">|</span>
        <CreditCard aria-hidden="true" className="size-3.5 text-violet" />
        <span>3 cuotas sin interés en compras mayores a $50.000</span>
      </div>
    </div>
  );
}