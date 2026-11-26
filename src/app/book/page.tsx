import React from "react";
import type { Metadata } from "next";
import { getCurrentSession } from "@/lib/auth";
import { getRazorpayStatus } from "@/lib/razorpay";
import {
  findUserById,
  listCategories,
  listPackages,
  listServices,
} from "@/lib/store";
import { BookingWizardClient } from "@/components/BookingWizardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a Service",
  description:
    "Schedule home healthcare, doctor tele-consultation, Ayurvedic review, or Vaidya 24 elderly care in Patna, Bihar.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string }>;
}) {
  const params = await searchParams;
  const [categories, services, packages, session] = await Promise.all([
    listCategories(),
    listServices(),
    listPackages(),
    getCurrentSession(),
  ]);

  const user = session ? await findUserById(session.userId) : null;
  const razorpay = getRazorpayStatus();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
          Appointment & Care Scheduling
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">Book a Service</h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-2xl">
          Simple, mobile-friendly booking workflow with instant Booking ID generation and
          transparent verification-status pricing.
        </p>
      </div>

      <BookingWizardClient
        categories={categories}
        services={services}
        packages={packages}
        initialServiceSlug={params.service}
        initialPackageSlug={params.package}
        razorpayEnabled={razorpay.enabled}
        userDefaults={
          user
            ? {
                name: user.name,
                phone: user.phone,
                email: user.email,
                city: user.city,
                address: user.address || "",
                pincode: user.pincode || "",
              }
            : null
        }
      />
    </div>
  );
}

