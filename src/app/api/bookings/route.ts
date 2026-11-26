import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { createRazorpayOrderStub, getRazorpayStatus } from "@/lib/razorpay";
import {
  computeDiscount,
  createBookingRecord,
  listAllBookingsForAdmin,
  listBookingsForUser,
} from "@/lib/store";
import { createBookingSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const scope = searchParams.get("scope");

  if (scope === "admin" && session.role === "ADMIN") {
    const bookings = await listAllBookingsForAdmin();
    return NextResponse.json({ bookings });
  }

  const bookings = await listBookingsForUser(session.userId);
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Support discount preview check without creating booking
    if (body?.previewDiscountOnly === true) {
      const subtotal =
        typeof body.subtotalInr === "number" ? body.subtotalInr : null;
      const result = await computeDiscount(body.discountCode, subtotal);
      return NextResponse.json(result);
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your booking details." },
        { status: 400 }
      );
    }

    if (
      parsed.data.serviceLocationType === "HOME_VISIT" &&
      (!parsed.data.addressLine || parsed.data.addressLine.trim().length < 5)
    ) {
      return NextResponse.json(
        { error: "Home address is required for a home visit." },
        { status: 400 }
      );
    }

    const session = await getCurrentSession();
    const razorpay = getRazorpayStatus();

    const { booking, discountNote } = await createBookingRecord({
      userId: session?.userId || null,
      serviceId: parsed.data.serviceId || null,
      packageId: parsed.data.packageId || null,
      patientName: parsed.data.patientName,
      patientAge: parsed.data.patientAge ?? null,
      patientGender: parsed.data.patientGender || null,
      contactPhone: parsed.data.contactPhone,
      contactEmail: parsed.data.contactEmail || session?.email || null,
      serviceLocationType: parsed.data.serviceLocationType,
      addressLine: parsed.data.addressLine || null,
      landmark: parsed.data.landmark || null,
      city: parsed.data.city,
      pincode: parsed.data.pincode || null,
      appointmentDate: parsed.data.appointmentDate,
      appointmentTime: parsed.data.appointmentTime,
      notes: parsed.data.notes || null,
      prescriptionFileName: parsed.data.prescriptionFileName || null,
      discountCode: parsed.data.discountCode || null,
      paymentMethod: parsed.data.paymentMethod,
      consentAccepted: parsed.data.consentAccepted,
      razorpayEnabled: razorpay.enabled,
    });

    let paymentGatewayInfo = null;
    if (parsed.data.paymentMethod === "RAZORPAY" && booking.finalAmountInr) {
      paymentGatewayInfo = await createRazorpayOrderStub({
        bookingCode: booking.bookingCode,
        amountInr: booking.finalAmountInr,
      });
    }

    return NextResponse.json(
      {
        booking,
        discountNote,
        paymentGatewayInfo,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create booking error:", err);
    return NextResponse.json(
      { error: "Could not submit booking request. Please try again." },
      { status: 500 }
    );
  }
}

