import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import {
  SEED_CATEGORIES,
  SEED_CONTENT_BLOCKS,
  SEED_DISCOUNTS,
  SEED_PACKAGES,
  SEED_SERVICES,
} from "../src/lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Sarwajan VaidyaCare PostgreSQL database...");

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@sarwajanvaidyacare.in").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "SarwajanAdmin#2026";
  const adminHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Vaidya24 Admin",
      email: adminEmail,
      phone: "9000000001",
      passwordHash: adminHash,
      role: "ADMIN",
      city: "Patna",
      address: "Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar",
      pincode: "800002",
    },
  });

  const activeCategorySlugs = new Set(SEED_CATEGORIES.map((c) => c.slug));
  const activeServiceSlugs = new Set(SEED_SERVICES.map((s) => s.slug));

  const categoryIdBySeedId = new Map<string, string>();
  for (const cat of SEED_CATEGORIES) {
    const savedCat = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        tagline: cat.tagline,
        description: cat.description,
        moduleType: cat.moduleType,
        iconName: cat.iconName,
        isVaidya24Branded: cat.isVaidya24Branded,
        displayOrder: cat.displayOrder,
        isActive: cat.isActive,
      },
      create: cat,
    });
    categoryIdBySeedId.set(cat.id, savedCat.id);
  }

  for (const svc of SEED_SERVICES) {
    const resolvedCategoryId = categoryIdBySeedId.get(svc.categoryId) || svc.categoryId;
    const svcData = { ...svc, categoryId: resolvedCategoryId };
    const existing = await prisma.service.findFirst({
      where: { OR: [{ id: svc.id }, { slug: svc.slug }] },
      select: { id: true },
    });
    if (existing) {
      await prisma.service.update({
        where: { id: existing.id },
        data: {
          slug: svcData.slug,
          name: svcData.name,
          categoryId: svcData.categoryId,
          shortDescription: svcData.shortDescription,
          fullDescription: svcData.fullDescription,
          preparationNotes: svcData.preparationNotes,
          durationMinutes: svcData.durationMinutes,
          basePriceInr: svcData.basePriceInr,
          pricingLabel: svcData.pricingLabel,
          pricingSource: svcData.pricingSource,
          sourceCapturedAt: svcData.sourceCapturedAt,
          requiresPrescription: svcData.requiresPrescription,
          isPublished: svcData.isPublished,
          isFeatured: svcData.isFeatured,
          displayOrder: svcData.displayOrder,
        },
      });
    } else {
      await prisma.service.create({ data: svcData });
    }
  }

  // Unpublish superseded initial seed services and deactivate superseded category
  await prisma.service.updateMany({
    where: {
      slug: { notIn: Array.from(activeServiceSlugs) },
      pricingSource: {
        in: ["Public Reference Archive (2026-11-25)", "Reference Category (Unpriced in snapshot)"],
      },
    },
    data: { isPublished: false, isFeatured: false },
  });

  await prisma.serviceCategory.updateMany({
    where: { slug: { notIn: Array.from(activeCategorySlugs) } },
    data: { isActive: false },
  });

  for (const pkg of SEED_PACKAGES) {
    await prisma.carePackage.upsert({
      where: { slug: pkg.slug },
      update: { name: pkg.name },
      create: pkg,
    });
  }

  for (const disc of SEED_DISCOUNTS) {
    await prisma.discountCode.upsert({
      where: { code: disc.code },
      update: {},
      create: disc,
    });
  }

  for (const block of SEED_CONTENT_BLOCKS) {
    await prisma.siteContentBlock.upsert({
      where: { key: block.key },
      update: { title: block.title, content: block.content },
      create: block,
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

