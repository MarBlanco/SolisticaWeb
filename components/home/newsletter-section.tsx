import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="py-10">
      <div className="bg-[linear-gradient(90deg,#c795ff,#f5b7de)] py-8 text-white shadow-soft">
        <div className="container-page lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="flex max-w-xl gap-4">
          <span className="hidden size-16 shrink-0 items-center justify-center rounded-panel bg-white/16 sm:inline-flex">
            <Gift aria-hidden="true" className="size-9" />
          </span>
          <div>
          <p className="text-sm font-semibold text-white/88">Newsletter</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold">Recibí ofertas exclusivas y novedades.</h2>
          <p className="mt-2 text-sm leading-6 text-white/82">Suscribite y recibí ideas para fechas especiales y lanzamientos seleccionados.</p>
          </div>
        </div>
        <form className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mt-0">
          <label htmlFor="newsletter-email" className="sr-only">
            Email para suscribirse al newsletter
          </label>
          <Input id="newsletter-email" type="email" placeholder="tuemail@ejemplo.com" className="border-white/20" required />
          <Button type="submit" className="bg-violet text-white hover:bg-foreground">
            Suscribirme
          </Button>
        </form>
        </div>
      </div>
    </section>
  );
}