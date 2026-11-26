import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of Service governing the Sarwajan VaidyaCare and Vaidya 24 healthcare coordination platform.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="border-b border-brand-border pb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Platform Governance
          </p>
          <h1 className="text-3xl font-extrabold text-brand-ink mt-1">Terms & Conditions</h1>
          <p className="text-xs text-brand-muted mt-1">
            {COMPANY_INFO.legalName} · CIN: {COMPANY_INFO.cin} · Jurisdiction: Patna, Bihar
          </p>
        </div>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">1. Platform Role</h2>
          <p>
            {COMPANY_INFO.legalName} operates Sarwajan VaidyaCare and its Vaidya 24 service line as
            a healthcare technology and care coordination platform connecting patients with verified
            qualified nurses, physicians, physiotherapists, and BAMS practitioners.
          </p>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">2. Emergency Medical Disclaimer</h2>
          <p>
            This platform is not a hospital emergency room. In any acute or life-threatening
            medical emergency, immediately dial <strong>112</strong> or <strong>108</strong>.
          </p>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">
            3. Verification of Services & Prescriptions
          </h2>
          <p>
            Services marked <em>Draft – Pending Verification</em> are undergoing final clinical and
            tariff verification. Patients must provide accurate health history, allergy details, and
            valid medical prescriptions wherever required.
          </p>
        </section>

        <section className="space-y-2 text-sm text-brand-muted leading-relaxed">
          <h2 className="text-lg font-bold text-brand-ink">4. Governing Law & Jurisdiction</h2>
          <p>
            These terms are governed by the laws of India, with exclusive jurisdiction vested in the
            competent courts of {COMPANY_INFO.jurisdiction}. (Subject to final legal counsel
            sign-off prior to commercial launch.)
          </p>
        </section>
      </div>
    </div>
  );
}

