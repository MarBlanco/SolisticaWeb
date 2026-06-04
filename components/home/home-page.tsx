import { PromoBar } from "@/components/layout/promo-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BenefitsStrip } from "@/components/home/benefits-strip";
import { BudgetShortcuts } from "@/components/home/budget-shortcuts";
import { CuratedInspiration } from "@/components/home/curated-inspiration";
import { EmotionalBanner } from "@/components/home/emotional-banner";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { GiftAssistantPreview } from "@/components/home/gift-assistant-preview";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { OccasionShortcuts } from "@/components/home/occasion-shortcuts";
import { ProductSection } from "@/components/home/product-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { bestSellers, benefits, budgetShortcuts, categories, featuredProducts, hero, inspiration, newArrivals, occasionShortcuts, testimonials } from "@/features/home/data/home-demo-data";
import { homeImages } from "@/features/home/data/home-images";

export function HomePage() {
  return (
    <>
      <PromoBar />
      <SiteHeader />
      <main>
        <HeroSection content={hero} />
        <FeaturedCategories categories={categories} />
        <OccasionShortcuts items={occasionShortcuts} />
        <ProductSection eyebrow="Curaduría Regalarte" title="Productos destacados" description="Selecciones listas para comprar, regalar y sorprender." products={featuredProducts} />
        <EmotionalBanner image={homeImages.emotional} />
        <BudgetShortcuts items={budgetShortcuts} />
        <ProductSection eyebrow="Recién llegados" title="Novedades" description="Lanzamientos y productos recientes para descubrir primero." products={newArrivals} />
        <ProductSection eyebrow="Prueba social" title="Más vendidos" description="Los regalos que más eligen otros clientes." products={bestSellers} />
        <GiftAssistantPreview image={homeImages.assistant} />
        <CuratedInspiration items={inspiration} />
        <BenefitsStrip benefits={benefits} />
        <TestimonialsSection testimonials={testimonials} />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  );
}