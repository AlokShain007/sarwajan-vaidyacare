import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import type { CareModuleType } from "@/lib/seed-data";
import {
  listCategories,
  listContentBlocks,
  listPackages,
  listServices,
  upsertServiceRecord,
} from "@/lib/store";
import { adminServiceSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const moduleType = searchParams.get("module") as CareModuleType | null;
  const categorySlug = searchParams.get("category") || undefined;
  const query = searchParams.get("q") || undefined;

  const [categories, services, packages, contentBlocks] = await Promise.all([
    listCategories(),
    listServices({
      moduleType: moduleType || undefined,
      categorySlug,
      query,
    }),
    listPackages(),
    listContentBlocks(),
  ]);

  return NextResponse.json({ categories, services, packages, contentBlocks });
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = adminServiceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service payload" },
        { status: 400 }
      );
    }

    const saved = await upsertServiceRecord(parsed.data);
    return NextResponse.json({ service: saved });
  } catch (err) {
    console.error("Admin service save error:", err);
    return NextResponse.json({ error: "Failed to save service." }, { status: 500 });
  }
}

