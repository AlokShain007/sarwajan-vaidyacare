import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import {
  listAllBookingsForAdmin,
  listCategories,
  listContentBlocks,
  listDiscounts,
  listPackages,
  listServices,
  listUsersForAdmin,
  upsertContentBlock,
  upsertDiscountRecord,
  upsertPackageRecord,
} from "@/lib/store";
import {
  adminDiscountSchema,
  adminPackageSchema,
  contentBlockSchema,
} from "@/lib/validation";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const [categories, services, packages, discounts, bookings, users, contentBlocks] =
    await Promise.all([
      listCategories(),
      listServices({ includeUnpublished: true }),
      listPackages(true),
      listDiscounts(false),
      listAllBookingsForAdmin(),
      listUsersForAdmin(),
      listContentBlocks(),
    ]);

  const analytics = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((b) =>
      ["PENDING_REVIEW", "RESCHEDULE_REQUESTED", "CANCELLATION_REQUESTED"].includes(
        b.bookingStatus
      )
    ).length,
    completedBookings: bookings.filter((b) => b.bookingStatus === "COMPLETED").length,
    cancelledBookings: bookings.filter((b) => b.bookingStatus === "CANCELLED").length,
    verifiedServicesCount: services.filter((s) => s.verificationStatus === "VERIFIED").length,
    draftServicesCount: services.filter((s) => s.verificationStatus !== "VERIFIED").length,
    registeredUsersCount: users.filter((u) => u.role === "CUSTOMER").length,
    totalQuotedRevenueInr: bookings
      .filter((b) => b.bookingStatus !== "CANCELLED" && typeof b.finalAmountInr === "number")
      .reduce((acc, b) => acc + (b.finalAmountInr || 0), 0),
  };

  return NextResponse.json({
    analytics,
    categories,
    services,
    packages,
    discounts,
    bookings,
    users,
    contentBlocks,
  });
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const kind = body?.kind;

    if (kind === "package") {
      const parsed = adminPackageSchema.safeParse(body.data);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid package payload" },
          { status: 400 }
        );
      }
      const saved = await upsertPackageRecord(parsed.data);
      return NextResponse.json({ package: saved });
    }

    if (kind === "discount") {
      const parsed = adminDiscountSchema.safeParse(body.data);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid discount payload" },
          { status: 400 }
        );
      }
      const saved = await upsertDiscountRecord(parsed.data);
      return NextResponse.json({ discount: saved });
    }

    if (kind === "content") {
      const parsed = contentBlockSchema.safeParse(body.data);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid content block" },
          { status: 400 }
        );
      }
      const saved = await upsertContentBlock(parsed.data);
      return NextResponse.json({ contentBlock: saved });
    }

    return NextResponse.json({ error: "Unknown admin resource kind" }, { status: 400 });
  } catch (err) {
    console.error("Admin update error:", err);
    return NextResponse.json({ error: "Unable to save admin update." }, { status: 500 });
  }
}

