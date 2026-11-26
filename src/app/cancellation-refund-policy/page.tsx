import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Cancellation windows, rescheduling workflow, and refund timelines for Sarwajan VaidyaCare.",
};

export default function CancellationRefundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="border-b border-brand-border pb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Transparent Billing Rules
          </p>
          <h1 className="text-3xl font-extrabold text-brand-ink mt-1">
            Cancellation & Refund Policy
          </h1>
          <p className="text-xs text-brand-muted mt-1">
            {COMPANY_INFO.legalName} · Draft Policy for Pre-Launch Legal Review
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <p className="text-sm font-extrabold text-emerald-900">Before Dispatch / Visit</p>
            <p className="text-xs text-emerald-800 mt-1">
              Eligible for cancellation or free rescheduling via My Bookings before clinician
              dispatch or kit preparation.
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-sm font-extrabold text-amber-900">After Kit / Nurse Dispatch</p>
            <p className="text-xs text-amber-800 mt-1">
              Dispatch/consumable preparation fee may apply if sterile kits or staff have already
              departed.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <p className="text-sm font-extrabold text-slate-900">Refund Processing</p>
            <p className="text-xs text-slate-700 mt-1">
              Approved online refunds are processed within 5–7 business days to the original payment
              method once Razorpay checkout is active.
            </p>
          </div>
        </div>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">Service Failures</h2>
          <p>
            If a confirmed appointment cannot be fulfilled due to clinician unavailability or an
            operational lapse on our part, any prepaid booking fee will be refunded in full or
            rescheduled at the patient&apos;s option.
          </p>
        </section>
      </div>
    </div>
  );
}

