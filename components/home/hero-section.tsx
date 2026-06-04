import { Search, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { HeroContent } from "@/features/home/types/home";

export function HeroSection({ content }: { content: HeroContent }) {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-[#f4e2d7] lg:min-h-[680px]">
      <Image src={content.image.src} alt={content.image.alt} fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(250,244,238,0.96)_0%,rgba(250,244,238,0.82)_34%,rgba(250,244,238,0.25)_62%,rgba(250,244,238,0.05)_100%)]" />
      <div className="container-page relative flex min-h-[620px] items-center py-10 lg:min-h-[680px]">
        <div className="max-w-xl pt-10 lg:pt-0">
          <p className="mb-4 text-sm font-semibold text-violet">{content.eyebrow}</p>
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] tracking-normal text-foreground sm:text-6xl lg:text-7xl">{content.title}</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-neutral-700 sm:text-lg">{content.description}</p>
          <form action="/tienda" className="mt-7 rounded-panel border border-white/80 bg-white/92 p-2 shadow-soft backdrop-blur-md" role="search">
          <label htmlFor="hero-search" className="sr-only">
            Buscar productos para regalar
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-neutral-500" />
              <Input id="hero-search" name="q" placeholder={content.searchPlaceholder} className="pl-11" />
            </div>
            <button className="min-h-12 rounded-token bg-foreground px-5 text-sm font-semibold text-background transition-colors duration-200 hover:bg-violet" type="submit">
              Buscar
            </button>
          </div>
          </form>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={content.primaryCta.href} className="bg-violet text-white hover:bg-foreground">{content.primaryCta.label}</ButtonLink>
          <ButtonLink href={content.secondaryCta.href} variant="secondary">
            {content.secondaryCta.label}
          </ButtonLink>
          </div>
          <div className="mt-7 grid gap-3 text-sm font-medium text-neutral-700 sm:grid-cols-2">
            <span className="inline-flex items-center gap-2"><Truck aria-hidden="true" className="size-4 text-violet" /> Envíos a toda Argentina</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="size-4 text-violet" /> Pago seguro con Mercado Pago</span>
          </div>
        </div>
      </div>
    </section>
  );
}