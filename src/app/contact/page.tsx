import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { listContentBlocks } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Registered office address, support email, and DPDP Grievance Officer details for SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED.",
};

export default async function ContactPage() {
  const blocks = await listContentBlocks();
  const grievance = blocks.find((b) => b.key === "grievance_officer");
  const coverage = blocks.find((b) => b.key === "coverage_area");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
          Get in Touch
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">
          Contact {COMPANY_INFO.shortBrand}
        </h1>
        <p className="text-sm sm:text-base text-brand-muted">
          Reach our Patna coordination desk for service verification, partnership inquiries, or
          privacy/grievance requests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-brand-border p-6 space-y-3">
          <MapPin className="w-6 h-6 text-brand-green" />
          <h2 className="text-lg font-extrabold text-brand-ink">Registered Office</h2>
          <p className="text-sm font-semibold text-brand-ink">{COMPANY_INFO.legalName}</p>
          <p className="text-sm text-brand-muted leading-relaxed">
            {COMPANY_INFO.registeredOffice}
          </p>
          <p className="text-xs text-brand-muted">CIN: {COMPANY_INFO.cin}</p>
        </div>

        <div className="bg-white rounded-2xl border border-brand-border p-6 space-y-3">
          <Mail className="w-6 h-6 text-brand-green" />
          <h2 className="text-lg font-extrabold text-brand-ink">Support & Coordination</h2>
          <p className="text-sm text-brand-muted">
            Email:{" "}
            <a
              href={`mailto:${COMPANY_INFO.supportEmail}`}
              className="font-bold text-brand-green underline"
            >
              {COMPANY_INFO.supportEmail}
            </a>
          </p>
          <p className="text-sm text-brand-muted flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-brand-teal shrink-0" />
            <span>
              Mobile:{" "}
              <a
                href={`tel:${COMPANY_INFO.supportPhoneTel}`}
                className="font-bold text-brand-green underline"
              >
                {COMPANY_INFO.supportPhone}
              </a>
            </span>
          </p>
          {COMPANY_INFO.supportWhatsapp && (
            <div>
              <a
                href={`https://wa.me/${COMPANY_INFO.supportWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-green-dark transition-colors"
              >
                Chat on WhatsApp ({COMPANY_INFO.supportPhone})
              </a>
            </div>
          )}
          {coverage && (
            <p className="text-xs text-brand-muted pt-2 border-t border-brand-border">
              <strong>{coverage.title}:</strong> {coverage.content}
            </p>
          )}
        </div>
      </div>

      {grievance && (
        <div className="bg-white rounded-2xl border border-brand-border p-6 space-y-2">
          <h2 className="text-base font-extrabold text-brand-ink">{grievance.title}</h2>
          <p className="text-sm text-brand-muted leading-relaxed">{grievance.content}</p>
        </div>
      )}

      <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
        <div className="text-sm text-red-900">
          <strong>Medical Emergencies:</strong> Do not use email or contact forms for medical
          emergencies. Immediately dial <strong>112</strong> or <strong>108</strong>, or visit our{" "}
          <Link href="/emergency-assistance" className="underline font-bold">
            Emergency Assistance
          </Link>{" "}
          page.
        </div>
      </div>
    </div>
  );
}

