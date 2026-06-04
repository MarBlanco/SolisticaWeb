import { Heart, ShoppingBag, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { ProtectedActionButton } from "@/components/shared/protected-action-button";
import type { ProductPreview } from "@/features/home/types/home";

export function ProductCard({ product }: { product: ProductPreview }) {
  return (
    <article className="group rounded-token border border-border bg-white shadow-panel transition-transform duration-200 hover:-translate-y-1">
      <Link href={product.href} className="block overflow-hidden rounded-t-token" aria-label={`Ver ${product.name}`}>
        <div className="relative aspect-[1/0.86] bg-muted">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 20vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {product.badge ? <Badge className="absolute left-2 top-2 bg-rose text-violet">{product.badge}</Badge> : null}
          <ProtectedActionButton href={product.href} label={`Guardar ${product.name} en favoritos`} className="absolute right-2 top-2 size-9 rounded-full border-white/70 bg-white/90 p-0">
            <Heart aria-hidden="true" className="size-4" />
          </ProtectedActionButton>
        </div>
      </Link>
      <div className="space-y-2 p-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-neutral-500">{product.category}</p>
          <h3 className="mt-1 min-h-10 text-sm font-semibold leading-5 text-foreground">
            <Link href={product.href} className="hover:text-violet">
              {product.name}
            </Link>
          </h3>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-neutral-500" aria-label={`${product.rating} estrellas en ${product.reviewCount} reseñas`}>
          <Star aria-hidden="true" className="size-3.5 fill-gold text-gold" />
          <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>
        <div className="flex items-end gap-2">
          <Price value={product.price} />
          {product.compareAtPrice ? <span className="text-xs text-neutral-400 line-through"><Price value={product.compareAtPrice} /></span> : null}
        </div>
        <ProtectedActionButton href={product.href} label={`Agregar ${product.name} al carrito`} className="w-full gap-2 border-violet text-violet hover:bg-violet hover:text-white">
          <ShoppingBag aria-hidden="true" className="size-4" />
          Agregar
        </ProtectedActionButton>
      </div>
    </article>
  );
}