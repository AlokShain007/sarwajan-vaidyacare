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
      name: "Sarwajan VaidyaCare Admin",
      email: adminEmail,
      phone: "9000000001",
      passwordHash: adminHash,
      role: "ADMIN",
      city: "Patna",
      address: "Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar",
      pincode: "800002",
    },
  });

  for (const cat of SEED_CATEGORIES) {
    await prisma.serviceCategory.upsert({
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
  }

  for (const svc of SEED_SERVICES) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {},
      create: svc,
    });
  }

  for (const pkg of SEED_PACKAGES) {
    await prisma.carePackage.upsert({
      where: { slug: pkg.slug },
      update: {},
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
      update: {},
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

