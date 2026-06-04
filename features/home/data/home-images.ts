import type { HomeImage } from "@/features/home/types/home";

export const homeImages = {
  hero: {
    src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1800&q=84",
    alt: "Mesa cálida con regalos envueltos, luces suaves y detalles para sorprender"
  },
  emotional: {
    src: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1600&q=82",
    alt: "Regalo premium con cinta dorada sobre una mesa luminosa"
  },
  assistant: {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    alt: "Persona buscando ideas de regalos personalizados en una notebook"
  }
} satisfies Record<string, HomeImage>;