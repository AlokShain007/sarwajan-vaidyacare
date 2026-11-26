import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { getBookingByIdOrCode, updateBookingAction } from "@/lib/store";
import { bookingActionSchema } from "@/lib/validation";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const booking = await getBookingByIdOrCode(id);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const session = await getCurrentSession();
  const { searchParams } = new URL(req.url);
  const phone = searchParams.get("phone")?.trim();

  const isAuthorized =
    session?.role === "ADMIN" ||
    session?.role === "STAFF" ||
    (session && booking.userId === session.userId) ||
    (phone && phone === booking.contactPhone);

  if (!isAuthorized) {
    return NextResponse.json(
      { error: "Please sign in or provide the booking's registered mobile number." },
      { status: 403 }
    );
  }

  return NextResponse.json({ booking });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const booking = await getBookingByIdOrCode(id);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const session = await getCurrentSession();
  const body = await req.json();
  const parsed = bookingActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid booking update" },
      { status: 400 }
    );
  }

  const verifyPhone = typeof body.verifyPhone === "string" ? body.verifyPhone.trim() : "";
  const isOwner =
    (session && booking.userId === session.userId) ||
    (verifyPhone.length === 10 && verifyPhone === booking.contactPhone);
  const isAdmin = session?.role === "ADMIN" || session?.role === "STAFF";

  if (parsed.data.action === "ADMIN_UPDATE") {
    if (!isAdmin) {
      return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
    }
    const updated = await updateBookingAction(
      booking.id,
      {
        bookingStatus: parsed.data.bookingStatus || booking.bookingStatus,
        paymentStatus: parsed.data.paymentStatus || booking.paymentStatus,
        adminNotes: parsed.data.adminNotes ?? booking.adminNotes,
      },
      {
        title: `Booking Updated (${booking.bookingCode})`,
        message: `Status updated to ${parsed.data.bookingStatus || booking.bookingStatus}.`,
      }
    );
    return NextResponse.json({ booking: updated });
  }

  if (!isOwner && !isAdmin) {
    return NextResponse.json({ error: "Not authorized to modify this booking." }, { status: 403 });
  }

  if (parsed.data.action === "REQUEST_CANCEL") {
    const updated = await updateBookingAction(
      booking.id,
      {
        bookingStatus: "CANCELLATION_REQUESTED",
        cancellationReason: parsed.data.cancellationReason || "Requested by patient",
      },
      {
        title: `Cancellation Requested (${booking.bookingCode})`,
        message: "Your cancellation request has been queued for review per our refund policy.",
      }
    );
    return NextResponse.json({ booking: updated });
  }

  if (parsed.data.action === "REQUEST_RESCHEDULE") {
    if (!parsed.data.rescheduleRequestedDate || !parsed.data.rescheduleRequestedTime) {
      return NextResponse.json(
        { error: "New date and time slot are required to reschedule." },
        { status: 400 }
      );
    }
    const updated = await updateBookingAction(
      booking.id,
      {
        bookingStatus: "RESCHEDULE_REQUESTED",
        rescheduleRequestedDate: parsed.data.rescheduleRequestedDate,
        rescheduleRequestedTime: parsed.data.rescheduleRequestedTime,
      },
      {
        title: `Reschedule Requested (${booking.bookingCode})`,
        message: `Requested new slot: ${parsed.data.rescheduleRequestedDate} (${parsed.data.rescheduleRequestedTime}).`,
      }
    );
    return NextResponse.json({ booking: updated });
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}

