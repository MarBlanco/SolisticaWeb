export type HomeImage = {
  src: string;
  alt: string;
};

export type CategoryPreview = {
  name: string;
  href: string;
  image: HomeImage;
};

export type LinkCard = {
  title: string;
  description: string;
  href: string;
  image: HomeImage;
};

export type ProductPreview = {
  name: string;
  category: string;
  href: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: HomeImage;
};

export type Shortcut = {
  title: string;
  href: string;
  description?: string;
};

export type Benefit = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  quote: string;
  rating: number;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  searchPlaceholder: string;
  image: HomeImage;
};