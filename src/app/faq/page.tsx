import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers regarding Sarwajan VaidyaCare bookings, verification status of pricing, prescriptions, refunds, and Vaidya 24 elder care.",
};

const FAQS = [
  {
    q: "Who operates Sarwajan VaidyaCare and Vaidya 24?",
    a: "The platform is owned and operated independently by SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED (CIN: U86900BR2026PTC089367), incorporated on 6 November 2026 with its registered office at Beur, Phulwari, Patna, Bihar – 800002.",
  },
  {
    q: "Why do some services say 'Draft – Pending Verification'?",
    a: "In line with our pricing transparency commitment, we never invent prices or publish unconfirmed rates as final. Provisional reference numbers are labeled 'Draft – Pending Verification' until verified by management for Patna/Bihar operations via our Admin Dashboard.",
  },
  {
    q: "Do I need a doctor's prescription for home injections or IV drips?",
    a: "Yes. Any administration of antibiotics, Vitamin B12, TT shots, nebulisation drugs, or IV infusions requires a valid prescription from a Registered Medical Practitioner (RMP). Our nurses verify prescriptions and allergy history before administering medication.",
  },
  {
    q: "How do online payments work right now?",
    a: "Our platform is built with a Razorpay-ready integration that remains disabled until merchant KYC and production API keys are configured. Until online checkout is activated, bookings are confirmed with Pay-on-Visit (Cash/UPI) or coordinator confirmation.",
  },
  {
    q: "Can I cancel or reschedule a booking?",
    a: "Yes. Signed-in users or customers with a Booking ID and registered mobile number can submit cancellation or rescheduling requests directly from the My Bookings page, subject to our Cancellation & Refund Policy.",
  },
  {
    q: "Is Vaidya 24 Emergency Assistance an ambulance or hospital?",
    a: "No. For acute life-threatening emergencies (chest pain, stroke, severe trauma, breathing distress), always dial 112 or 108 immediately. Vaidya 24 assists with triage coordination and escalation workflows once clinically activated.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">Help Center</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <details
            key={item.q}
            open
            className="bg-white rounded-2xl border border-brand-border p-5 shadow-sm"
          >
            <summary className="font-bold text-base text-brand-ink cursor-pointer list-none">
              {item.q}
            </summary>
            <p className="text-sm text-brand-muted leading-relaxed mt-2.5">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="bg-brand-green-light border border-brand-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-extrabold text-brand-ink">Still have questions?</p>
          <p className="text-sm text-brand-muted">
            Contact our Patna care desk or book a coordinator call.
          </p>
        </div>
        <Link
          href="/contact"
          className="px-5 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}

