import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "DPDP Act 2023 aligned Privacy Policy for SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="border-b border-brand-border pb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Data Protection & DPDP Act 2023
          </p>
          <h1 className="text-3xl font-extrabold text-brand-ink mt-1">Privacy Policy</h1>
          <p className="text-xs text-brand-muted mt-1">
            Operated by {COMPANY_INFO.legalName} (CIN: {COMPANY_INFO.cin}) · Draft Effective: 26
            November 2026
          </p>
        </div>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">1. Scope & Consent</h2>
          <p>
            {COMPANY_INFO.legalName} processes personal and sensitive health information strictly
            with your explicit consent for coordinating home healthcare, tele-consultations,
            Ayurvedic wellness reviews, and Vaidya 24 elderly/triage support in accordance with the
            Digital Personal Data Protection Act, 2023 (India).
          </p>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">2. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Identity & Contact:</strong> Patient name, age, gender, mobile number, email
              (optional), and service address/pincode.
            </li>
            <li>
              <strong>Clinical & Booking Notes:</strong> Service requested, appointment timing,
              clinical notes, and prescription file references provided by you.
            </li>
            <li>
              <strong>Payment Metadata:</strong> Payment method, status, and transaction IDs (once
              Razorpay is enabled). Card/UPI credentials are never stored on our servers.
            </li>
          </ul>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">3. Data Sharing & Confidentiality</h2>
          <p>
            We never sell or rent your personal or health data. Data is shared strictly on a
            need-to-know basis with assigned healthcare professionals, authorised pharmacy partners
            (if applicable), and payment/hosting processors under confidentiality obligations.
          </p>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">
            4. Security, Retention & Data Principal Rights
          </h2>
          <p>
            Access to patient bookings is protected by role-based access control and authenticated
            sessions. You may request access, correction, or erasure of personal data (subject to
            statutory medical record retention rules) by writing to{" "}
            <span className="font-semibold text-brand-ink">{COMPANY_INFO.supportEmail}</span>.
          </p>
        </section>

        <section className="bg-brand-surface rounded-2xl border border-brand-border p-4 text-xs text-brand-muted">
          <p className="font-bold text-brand-ink">5. Grievance Officer (Pending Legal Sign-off)</p>
          <p className="mt-1">
            Grievance Desk, {COMPANY_INFO.legalName}, {COMPANY_INFO.registeredOffice}. Email:{" "}
            {COMPANY_INFO.supportEmail} · Mobile: {COMPANY_INFO.supportPhone}.
          </p>
        </section>
      </div>
    </div>
  );
}

