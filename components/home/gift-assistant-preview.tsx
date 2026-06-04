import { Sparkles } from "lucide-react";
import Image from "next/image";
import type { HomeImage } from "@/features/home/types/home";

export function GiftAssistantPreview({ image }: { image: HomeImage }) {
  return (
    <section className="container-page py-section">
      <div className="grid overflow-hidden rounded-soft border border-border bg-white shadow-panel lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[280px] bg-muted">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-violet text-white">
            <Sparkles aria-hidden="true" className="size-5" />
          </span>
          <p className="text-sm font-semibold text-violet">Futuro asistente IA</p>
          <h2 className="mt-2 text-3xl font-semibold">Recomendaciones personalizadas para regalar mejor.</h2>
          <p className="mt-4 text-sm leading-6 text-neutral-600 sm:text-base">
            Esta sección queda reservada para sugerir regalos por ocasión, presupuesto, edad y estilo cuando avancemos con el módulo inteligente.
          </p>
          <span className="mt-6 w-fit rounded-full border border-border px-4 py-2 text-sm font-semibold text-neutral-600">Próximamente</span>
        </div>
      </div>
    </section>
  );
}