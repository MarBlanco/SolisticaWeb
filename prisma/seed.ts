import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { HomeSectionType, PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run the Prisma seed.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const baseCategories = [
  "Velas",
  "Aromas",
  "Difusores",
  "Decoracion",
  "Bazar",
  "Tazas",
  "Juguetes",
  "Electronica",
  "Cartas coleccionables",
  "Calcos",
  "Accesorios",
  "Regalos empresariales"
];

const homeSections = [
  HomeSectionType.HERO,
  HomeSectionType.CATEGORIES,
  HomeSectionType.OCCASIONS,
  HomeSectionType.FEATURED_PRODUCTS,
  HomeSectionType.EMOTIONAL_BANNER,
  HomeSectionType.BEST_SELLERS,
  HomeSectionType.BENEFITS,
  HomeSectionType.INSTAGRAM,
  HomeSectionType.TESTIMONIALS,
  HomeSectionType.NEWSLETTER
];

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getUniqueCategorySlug(name: string) {
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let suffix = 1;

  while (await prisma.category.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  return slug;
}

async function seedAdmin() {
  const name = process.env.SEED_ADMIN_NAME ?? "Regalarte Admin";
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@regalarte.com";
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!password) {
    throw new Error("SEED_ADMIN_PASSWORD is required to create the initial administrator.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    create: {
      name,
      email,
      passwordHash,
      role: Role.ADMINISTRADOR
    },
    update: {
      name,
      role: Role.ADMINISTRADOR
    }
  });
}

async function seedCategories() {
  for (const [index, name] of baseCategories.entries()) {
    const existingCategory = await prisma.category.findFirst({
      where: {
        name,
        deletedAt: null
      }
    });

    if (existingCategory) {
      await prisma.category.update({
        where: { id: existingCategory.id },
        data: {
          isActive: true,
          sortOrder: index
        }
      });
      continue;
    }

    await prisma.category.create({
      data: {
        name,
        slug: await getUniqueCategorySlug(name),
        isActive: true,
        sortOrder: index
      }
    });
  }
}

async function seedStoreSettings() {
  await prisma.storeSettings.upsert({
    where: { key: "store" },
    create: {
      key: "store",
      storeName: "Regalarte",
      contactEmail: "hola@regalarte.com",
      contactPhone: null,
      address: null,
      pickupInstructions: "Coordinar retiro con la tienda luego de confirmar la compra.",
      seoTitle: "Regalarte | Regalos premium en Argentina",
      seoDescription: "Tienda online de regalos, velas, aromas, decoracion, bazar, tazas, juguetes, electronica y regalos empresariales.",
      ogImageUrl: null
    },
    update: {}
  });
}

async function seedHomeSections() {
  for (const [index, type] of homeSections.entries()) {
    const existingSection = await prisma.homeSection.findFirst({ where: { type } });

    if (existingSection) {
      await prisma.homeSection.update({
        where: { id: existingSection.id },
        data: {
          isActive: true,
          sortOrder: index
        }
      });
      continue;
    }

    await prisma.homeSection.create({
      data: {
        type,
        isActive: true,
        sortOrder: index
      }
    });
  }
}

async function main() {
  await seedAdmin();
  await seedCategories();
  await seedStoreSettings();
  await seedHomeSections();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });