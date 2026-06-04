import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Testimonial } from "@/features/home/types/home";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="container-page py-section">
      <SectionHeading eyebrow="Confianza" title="Clientes que regalaron mejor" description="Sección preparada para futuras reseñas verificadas por producto." />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-panel border border-border bg-white p-6 shadow-panel">
            <div className="flex gap-1 text-gold" aria-label={`${testimonial.rating} de 5 estrellas`}>
              {Array.from({ length: testimonial.rating }).map((_, index) => (
                <Star key={index} aria-hidden="true" className="size-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-neutral-700">“{testimonial.quote}”</p>
            <h3 className="mt-5 text-sm font-semibold">{testimonial.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}