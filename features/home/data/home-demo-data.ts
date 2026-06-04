import { homeImages } from "@/features/home/data/home-images";
import type { Benefit, CategoryPreview, HeroContent, LinkCard, ProductPreview, Shortcut, Testimonial } from "@/features/home/types/home";

const image = (id: string, alt: string) => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`,
  alt
});

export const hero: HeroContent = {
  eyebrow: "Regalarte Argentina",
  title: "Encontrá el regalo perfecto para cada momento",
  description: "Miles de productos seleccionados para sorprender: velas, aromas, tazas, juguetes, electrónica, cartas y sets listos para regalar.",
  primaryCta: { label: "Comprar ahora", href: "/tienda" },
  secondaryCta: { label: "Ver categorías", href: "#categorias" },
  searchPlaceholder: "Buscar productos...",
  image: homeImages.hero
};

export const categories: CategoryPreview[] = [
  { name: "Velas", href: "/categoria/velas", image: image("photo-1603006905003-be475563bc59", "Velas aromaticas en frascos de vidrio") },
  { name: "Aromas", href: "/categoria/aromas", image: image("photo-1608571423902-eed4a5ad8108", "Aromas y sprays para el hogar") },
  { name: "Bazar", href: "/categoria/bazar", image: image("photo-1514228742587-6b1558fcca3d", "Tazas y bazar de ceramica") },
  { name: "Juguetes", href: "/categoria/juguetes", image: image("photo-1515488042361-ee00e0ddd4e4", "Juguetes coloridos para regalar") },
  { name: "Electrónica", href: "/categoria/electronica", image: image("photo-1505740420928-5e560c06d30e", "Auriculares compactos sobre fondo claro") },
  { name: "Cartas", href: "/categoria/cartas-coleccionables", image: image("photo-1613771404721-1f92d799e49f", "Cartas coleccionables sobre una mesa") },
  { name: "Calcos", href: "/categoria/calcos", image: image("photo-1516321497487-e288fb19713f", "Calcos creativas para decorar") },
  { name: "Deco hogar", href: "/categoria/decoracion", image: image("photo-1493809842364-78817add7ffb", "Decoracion de hogar con plantas y objetos") },
  { name: "Accesorios", href: "/categoria/accesorios", image: image("photo-1512163143273-bde0e3cc7407", "Accesorios de regalo sobre mesa clara") }
];

export const occasionShortcuts: Shortcut[] = [
  { title: "Cumpleaños", href: "/tienda?ocasion=cumpleanos" },
  { title: "San Valentín", href: "/tienda?ocasion=san-valentin" },
  { title: "Día de la Madre", href: "/tienda?ocasion=dia-de-la-madre" },
  { title: "Día del Padre", href: "/tienda?ocasion=dia-del-padre" },
  { title: "Nacimientos", href: "/tienda?ocasion=nacimientos" },
  { title: "Casamientos", href: "/tienda?ocasion=casamientos" },
  { title: "Empresas", href: "/categoria/regalos-empresariales" }
];

export const budgets: LinkCard[] = [
  { title: "Hasta $10.000", description: "Detalles accesibles para sorprender.", href: "/tienda?precioMax=10000", image: image("photo-1516321318423-f06f85e504b3", "Pequenos accesorios de regalo") },
  { title: "Hasta $20.000", description: "Regalos útiles y con diseño.", href: "/tienda?precioMax=20000", image: image("photo-1544787219-7f47ccb76574", "Taza y cuaderno para regalo") },
  { title: "Hasta $50.000", description: "Sets completos y productos premium.", href: "/tienda?precioMax=50000", image: image("photo-1513475382585-d06e58bcb0e0", "Set de regalo con varios productos") },
  { title: "Más de $50.000", description: "Experiencias y regalos principales.", href: "/tienda?precioMin=50000", image: image("photo-1549465220-1a8b9238cd48", "Caja premium para regalo especial") }
];

export const budgetShortcuts: Shortcut[] = [
  { title: "Hasta $10.000", description: "Detalles", href: "/tienda?precioMax=10000" },
  { title: "Hasta $20.000", description: "Regalos útiles", href: "/tienda?precioMax=20000" },
  { title: "Hasta $50.000", description: "Sets premium", href: "/tienda?precioMax=50000" },
  { title: "Más de $50.000", description: "Regalos principales", href: "/tienda?precioMin=50000" }
];

export const featuredProducts: ProductPreview[] = [
  { name: "Vela Aromática de Soja Lavanda", category: "Velas", href: "/producto/vela-lavanda-premium", price: 12500, compareAtPrice: 14200, rating: 4.9, reviewCount: 120, badge: "Favorito", image: image("photo-1603006905003-be475563bc59", "Vela aromatica de soja lavanda") },
  { name: "Box Regalo Deluxe", category: "Sets de regalo", href: "/producto/box-regalo-deluxe", price: 45900, compareAtPrice: 51000, rating: 4.9, reviewCount: 95, badge: "-10%", image: image("photo-1513475382585-d06e58bcb0e0", "Box regalo deluxe con velas y aromas") },
  { name: "Taza con Frase Motivacional", category: "Tazas", href: "/producto/taza-frase-motivacional", price: 8900, rating: 4.8, reviewCount: 74, badge: "Nuevo", image: image("photo-1514228742587-6b1558fcca3d", "Taza de ceramica con frase motivacional") },
  { name: "Difusor de Ambientes Premium", category: "Aromas", href: "/producto/difusor-premium", price: 18900, rating: 4.8, reviewCount: 47, badge: "Aroma", image: image("photo-1602928321679-560bb453f190", "Difusor de ambientes premium") },
  { name: "Auriculares Inalámbricos Bluetooth", category: "Electrónica", href: "/producto/auriculares-rosa-soft", price: 32500, rating: 4.8, reviewCount: 112, badge: "Tech", image: image("photo-1505740420928-5e560c06d30e", "Auriculares para regalo") },
  { name: "Peluche Oso Amoroso 30cm", category: "Juguetes", href: "/producto/oso-abrazo-30cm", price: 15900, rating: 4.9, reviewCount: 86, badge: "Tierno", image: image("photo-1559454403-b8fb88521f11", "Oso de peluche para regalar") }
];

export const newArrivals: ProductPreview[] = [
  { name: "Vela Vainilla & Ambar", category: "Velas", href: "/producto/vela-vainilla-ambar", price: 8900, rating: 4.9, reviewCount: 42, badge: "Nuevo", image: image("photo-1603006905003-be475563bc59", "Vela aromatica de vainilla y ambar") },
  { name: "Difusor Jazmín Blanco", category: "Difusores", href: "/producto/difusor-jazmin-blanco", price: 14500, rating: 4.8, reviewCount: 36, badge: "Nuevo", image: image("photo-1602928321679-560bb453f190", "Difusor de jazmin blanco") },
  { name: "Pack Cartas Sorpresa", category: "Cartas", href: "/producto/pack-cartas-sorpresa", price: 12900, rating: 4.9, reviewCount: 51, badge: "Nuevo", image: image("photo-1613771404721-1f92d799e49f", "Pack de cartas coleccionables sorpresa") },
  { name: "Kit Escritorio Vintage", category: "Bazar", href: "/producto/kit-escritorio-regalo", price: 28900, rating: 4.8, reviewCount: 64, badge: "Curado", image: image("photo-1452860606245-08befc0ff44b", "Kit de escritorio para regalo") },
  { name: "Calcos Pack Creativo", category: "Calcos", href: "/producto/calcos-pack-creativo", price: 5200, rating: 4.7, reviewCount: 77, badge: "Stock bajo", image: image("photo-1516321497487-e288fb19713f", "Pack de calcos creativas") },
  { name: "Mini Parlante Bluetooth", category: "Electrónica", href: "/producto/mini-parlante-bluetooth", price: 45500, compareAtPrice: 52200, rating: 4.7, reviewCount: 72, badge: "Regalo tech", image: image("photo-1608043152269-423dbba4e7e1", "Mini parlante bluetooth compacto") }
];

export const bestSellers: ProductPreview[] = [
  { name: "Set de 3 Velas Aromáticas", category: "Velas", href: "/producto/set-3-velas-aromaticas", price: 21250, compareAtPrice: 25000, rating: 4.9, reviewCount: 62, badge: "-15%", image: image("photo-1603006905003-be475563bc59", "Set de tres velas aromaticas") },
  { name: "Box Spa Relax", category: "Sets de regalo", href: "/producto/box-spa-relax", price: 38900, rating: 4.9, reviewCount: 101, badge: "Más vendido", image: image("photo-1513475382585-d06e58bcb0e0", "Box spa relax con productos de cuidado") },
  { name: "Taza Térmica Smart", category: "Tazas", href: "/producto/taza-termica-smart", price: 17800, rating: 4.8, reviewCount: 77, badge: "Top", image: image("photo-1544787219-7f47ccb76574", "Taza termica para regalo") },
  { name: "Lámpara Luna 3D", category: "Decoración", href: "/producto/lampara-luna-3d", price: 22900, rating: 4.8, reviewCount: 55, badge: "Deco", image: image("photo-1513506003901-1e6a229e2d15", "Lampara decorativa con luz calida") },
  { name: "Kit de Escritura Vintage", category: "Bazar", href: "/producto/kit-escritura-vintage", price: 16500, rating: 4.8, reviewCount: 42, badge: "Regalo", image: image("photo-1452860606245-08befc0ff44b", "Kit de escritura vintage") },
  { name: "Parlante Portátil Mini", category: "Electrónica", href: "/producto/parlante-portatil-mini", price: 19900, rating: 4.7, reviewCount: 88, badge: "Tech", image: image("photo-1608043152269-423dbba4e7e1", "Parlante portatil mini") }
];

export const inspiration: LinkCard[] = [
  { title: "Sets listos para entregar", description: "Packaging cuidado", href: "/tienda?tag=sets", image: image("photo-1513475382585-d06e58bcb0e0", "Set curado de regalos") },
  { title: "Rincones con aromas", description: "Ideas para casa", href: "/tienda?categoria=aromas", image: image("photo-1493809842364-78817add7ffb", "Rincon de hogar con aromas y decoracion") },
  { title: "Bazar con encanto", description: "Tazas y objetos", href: "/tienda?categoria=bazar", image: image("photo-1514228742587-6b1558fcca3d", "Bazar y tazas en mesa clara") },
  { title: "Detalles para empresas", description: "Regalos corporativos", href: "/categoria/regalos-empresariales", image: image("photo-1513885535751-8b9238bd345a", "Packaging corporativo de regalo") },
  { title: "Calcos y creatividad", description: "Pequeños detalles", href: "/tienda?categoria=calcos", image: image("photo-1516321497487-e288fb19713f", "Calcos creativas de colores") },
  { title: "Aromas para regalar", description: "Difusores y velas", href: "/tienda?categoria=aromas", image: image("photo-1608571423902-eed4a5ad8108", "Aromas para hogar y regalo") }
];

export const benefits: Benefit[] = [
  { title: "Entrega rápida", description: "Recibí tu compra en cualquier punto del país de forma segura." },
  { title: "Atención personalizada", description: "Te ayudamos a elegir el regalo perfecto para cada ocasión." },
  { title: "Regalos únicos", description: "Productos seleccionados con amor y dedicación para vos." }
];

export const testimonials: Testimonial[] = [
  { name: "María G.", quote: "Excelente atención y los productos son hermosos. Compré para el Día de la Madre y llegó todo perfecto.", rating: 5 },
  { name: "Camila R.", quote: "Me ayudaron a elegir el regalo perfecto para mi novio. Le encantó. Súper recomendado.", rating: 5 },
  { name: "Julieta P.", quote: "La presentación de los productos es impecable. Se nota el amor en cada detalle.", rating: 5 }
];
