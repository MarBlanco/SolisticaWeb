import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import type { HomeImage } from "@/features/home/types/home";

export function EmotionalBanner({ image }: { image: HomeImage }) {
  return (
    <section className="py-10 sm:py-12">
      <div className="relative min-h-[320px] overflow-hidden bg-foreground text-white shadow-soft sm:min-h-[380px]">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
        <div className="container-page relative flex min-h-[320px] max-w-none flex-col justify-center sm:min-h-[380px]">
          <div className="max-w-xl">
          <p className="text-sm font-semibold text-rose">Curaduría Regalarte</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Los mejores regalos no se olvidan.</h2>
          <p className="mt-4 text-sm leading-6 text-white/86 sm:text-base">
            Sets, aromas y objetos elegidos para que cada regalo se sienta personal desde el primer vistazo.
          </p>
          <ButtonLink href="/tienda" className="mt-6 w-fit bg-rose text-foreground hover:bg-white">
            Inspirate
          </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}