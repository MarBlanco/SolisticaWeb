import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { LinkCard } from "@/features/home/types/home";

export function LinkCardGrid({ id, eyebrow, title, description, cards }: { id?: string; eyebrow: string; title: string; description: string; cards: LinkCard[] }) {
  return (
    <section id={id} className="container-page py-section">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="group relative min-h-[220px] overflow-hidden rounded-panel bg-foreground text-white shadow-panel">
            <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-75 transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/18 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-5 text-white/86">{card.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}