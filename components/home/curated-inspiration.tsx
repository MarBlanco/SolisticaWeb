import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { LinkCard } from "@/features/home/types/home";

export function CuratedInspiration({ items }: { items: LinkCard[] }) {
  return (
    <section className="container-page py-10 sm:py-12">
      <SectionHeading eyebrow="Inspiración curada" title="Ideas visuales para elegir mejor" description="Sets, rincones y detalles pensados para descubrir regalos por estilo." />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item, index) => (
          <Link key={item.href} href={item.href} className="group block overflow-hidden rounded-token bg-white shadow-panel transition-transform duration-200 hover:-translate-y-1">
            <div className={`relative bg-muted ${index % 2 === 0 ? "aspect-[4/5]" : "aspect-square"}`}>
              <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <h3 className="text-sm font-semibold">{item.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}