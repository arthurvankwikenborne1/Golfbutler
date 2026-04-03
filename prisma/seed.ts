import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Database seeden...");

  // Categories
  const cats = await Promise.all([
    prisma.category.upsert({
      where: { slug: "drivers" },
      update: {},
      create: { name: "Drivers", slug: "drivers" },
    }),
    prisma.category.upsert({
      where: { slug: "ijzers" },
      update: {},
      create: { name: "Ijzers", slug: "ijzers" },
    }),
    prisma.category.upsert({
      where: { slug: "ballen" },
      update: {},
      create: { name: "Golfballen", slug: "ballen" },
    }),
    prisma.category.upsert({
      where: { slug: "kleding" },
      update: {},
      create: { name: "Kleding & Schoenen", slug: "kleding" },
    }),
    prisma.category.upsert({
      where: { slug: "accessoires" },
      update: {},
      create: { name: "Accessoires", slug: "accessoires" },
    }),
  ]);

  const [drivers, ijzers, ballen, kleding, accessoires] = cats;

  // Admin
  await prisma.user.upsert({
    where: { email: "admin@golfbutler.be" },
    update: {},
    create: {
      email: "admin@golfbutler.be",
      name: "Admin",
      password: await bcrypt.hash("admin123", 12),
      role: "ADMIN",
      company: "Golfbutler",
    },
  });

  // Testklanten
  const klant1 = await prisma.user.upsert({
    where: { email: "klant1@golfshop.be" },
    update: {},
    create: {
      email: "klant1@golfshop.be",
      name: "Jan De Smedt",
      company: "Golf Shop Antwerpen",
      password: await bcrypt.hash("klant123", 12),
      role: "CUSTOMER",
    },
  });

  const klant2 = await prisma.user.upsert({
    where: { email: "klant2@golfclub.be" },
    update: {},
    create: {
      email: "klant2@golfclub.be",
      name: "Marie Janssen",
      company: "De Groene Fairway",
      password: await bcrypt.hash("klant123", 12),
      role: "CUSTOMER",
    },
  });

  // Producten
  const producten = [
    {
      name: "TaylorMade Stealth 2 Driver",
      slug: "taylormade-stealth-2-driver",
      brand: "TaylorMade",
      sku: "TM-ST2-DRV",
      description: "De nieuwste driver van TaylorMade met Carbon Twist Face technologie voor maximale balsnelheid.",
      imageUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=600",
      basePrice: 389.99,
      stock: 25,
      categoryId: drivers.id,
    },
    {
      name: "Callaway Paradym Driver",
      slug: "callaway-paradym-driver",
      brand: "Callaway",
      sku: "CW-PAR-DRV",
      description: "Revolutionaire driver met AI-ontworpen Carbon Crown voor ongeëvenaard afstandsvermogen.",
      imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600",
      basePrice: 419.99,
      stock: 18,
      categoryId: drivers.id,
    },
    {
      name: "Titleist Pro V1 (12 stuks)",
      slug: "titleist-pro-v1-12",
      brand: "Titleist",
      sku: "TT-PV1-12",
      description: "De meest gebruikte tour golfbal ter wereld. Uitzonderlijke afstand en zachte feel.",
      imageUrl: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600",
      basePrice: 49.99,
      stock: 200,
      categoryId: ballen.id,
    },
    {
      name: "Ping G430 Iron Set (5-PW)",
      slug: "ping-g430-iron-set",
      brand: "Ping",
      sku: "PNG-G430-IST",
      description: "Complete set ijzers van 5 tot PW. Hoge lancering en maximale vergevingsgezindheid.",
      basePrice: 899.99,
      stock: 12,
      categoryId: ijzers.id,
    },
    {
      name: "FootJoy Tour X Golfschoenen",
      slug: "footjoy-tour-x",
      brand: "FootJoy",
      sku: "FJ-TX-WHT",
      description: "Professioneel schoeisel met uitstekende waterbestendigheid en Pulsar klikspikes.",
      basePrice: 179.99,
      stock: 30,
      categoryId: kleding.id,
    },
    {
      name: "Titleist Golfhandschoen",
      slug: "titleist-handschoen",
      brand: "Titleist",
      sku: "TT-GLV-M",
      description: "Premium leren handschoen voor maximale grip en comfort.",
      basePrice: 22.99,
      stock: 80,
      categoryId: accessoires.id,
    },
    {
      name: "Callaway Org 14 Cart Bag",
      slug: "callaway-org14-cartbag",
      brand: "Callaway",
      sku: "CW-ORG14-CB",
      description: "Lichte en duurzame cartbag met 14 dividers en waterbestendige stof.",
      basePrice: 229.99,
      stock: 8,
      categoryId: accessoires.id,
    },
  ];

  for (const p of producten) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // Klant-specifieke prijzen koppelen
  const driver1 = await prisma.product.findUnique({ where: { slug: "taylormade-stealth-2-driver" } });
  const bal1 = await prisma.product.findUnique({ where: { slug: "titleist-pro-v1-12" } });

  if (driver1) {
    await prisma.customerPrice.upsert({
      where: { userId_productId: { userId: klant1.id, productId: driver1.id } },
      update: {},
      create: { userId: klant1.id, productId: driver1.id, price: 319.99 },
    });
    await prisma.customerPrice.upsert({
      where: { userId_productId: { userId: klant2.id, productId: driver1.id } },
      update: {},
      create: { userId: klant2.id, productId: driver1.id, price: 349.99 },
    });
  }

  if (bal1) {
    await prisma.customerPrice.upsert({
      where: { userId_productId: { userId: klant1.id, productId: bal1.id } },
      update: {},
      create: { userId: klant1.id, productId: bal1.id, price: 38.99 },
    });
  }

  console.log("✅ Database succesvol gevuld!");
  console.log("\n📋 Accounts:");
  console.log("  Admin:  admin@golfbutler.be  / admin123");
  console.log("  Klant1: klant1@golfshop.be   / klant123  (aangepaste prijzen)");
  console.log("  Klant2: klant2@golfclub.be   / klant123  (aangepaste prijzen)");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
