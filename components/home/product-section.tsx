import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ProductPreview } from "@/features/home/types/home";

export function ProductSection({ eyebrow, title, description, products }: { eyebrow: string; title: string; description: string; products: ProductPreview[] }) {
  return (
    <section className="container-page py-10 sm:py-12">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} cta={{ label: "Ver tienda", href: "/tienda" }} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product.href} product={product} />
        ))}
      </div>
    </section>
  );
}