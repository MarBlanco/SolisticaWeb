import Image from "next/image";
import Link from "next/link";
import type { CategoryPreview } from "@/features/home/types/home";

export function FeaturedCategories({ categories }: { categories: CategoryPreview[] }) {
  return (
    <section id="categorias" className="container-page py-10 sm:py-12">
      <div className="text-center">
        <h2 className="font-serif text-3xl font-semibold text-foreground">Explorá nuestras categorías</h2>
      </div>
      <div className="scrollbar-none mt-7 grid grid-flow-col auto-cols-[38%] gap-3 overflow-x-auto pb-2 sm:auto-cols-[24%] lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible xl:grid-cols-9">
        {categories.map((category) => (
          <Link key={category.href} href={category.href} className="group relative overflow-hidden rounded-panel bg-foreground shadow-panel transition-transform duration-200 hover:-translate-y-1">
            <div className="relative aspect-[4/5] bg-muted">
              <Image src={category.image.src} alt={category.image.alt} fill sizes="(min-width: 1280px) 11vw, (min-width: 1024px) 20vw, 38vw" className="object-cover opacity-88 transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            </div>
            <span className="absolute inset-x-0 bottom-0 px-3 pb-3 text-sm font-bold text-white drop-shadow">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}