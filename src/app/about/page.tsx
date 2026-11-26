import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Building2, MapPin, ShieldCheck, Users } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About Sarwajan VaidyaCare",
  description:
    "Corporate profile, directors, registered Patna office, and healthcare mission of SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <section className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-5">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal-light/60 px-3 py-1 rounded-full">
          Company Profile
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">
          About {COMPANY_INFO.shortBrand}
        </h1>
        <p className="text-base text-brand-muted leading-relaxed">
          <strong>{COMPANY_INFO.legalName}</strong> is an independent Indian healthcare technology
          and home care coordination company incorporated on{" "}
          <strong>{COMPANY_INFO.incorporationDate}</strong> (CIN:{" "}
          <strong>{COMPANY_INFO.cin}</strong>). Headquartered in Patna, Bihar, our platform is
          designed to bring transparent, dignified, and clinically disciplined care to families at
          home.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4 space-y-1.5">
            <Building2 className="w-5 h-5 text-brand-green" />
            <p className="text-xs font-bold uppercase text-brand-muted">Corporate Identity</p>
            <p className="text-sm font-bold text-brand-ink">{COMPANY_INFO.cin}</p>
            <p className="text-xs text-brand-muted">Inc. {COMPANY_INFO.incorporationDate}</p>
          </div>
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4 space-y-1.5">
            <Users className="w-5 h-5 text-brand-green" />
            <p className="text-xs font-bold uppercase text-brand-muted">Board of Directors</p>
            <p className="text-sm font-bold text-brand-ink">
              {COMPANY_INFO.directors.join(" & ")}
            </p>
            <p className="text-xs text-brand-muted">Founding Leadership</p>
          </div>
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4 space-y-1.5">
            <MapPin className="w-5 h-5 text-brand-green" />
            <p className="text-xs font-bold uppercase text-brand-muted">Registered Office & Contact</p>
            <p className="text-xs font-semibold text-brand-ink leading-relaxed">
              {COMPANY_INFO.registeredOffice}
            </p>
            <p className="text-xs text-brand-muted pt-1">
              Mobile:{" "}
              <a href={`tel:${COMPANY_INFO.supportPhoneTel}`} className="font-bold text-brand-green">
                {COMPANY_INFO.supportPhone}
              </a>
              <br />
              Email:{" "}
              <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="font-bold text-brand-green">
                {COMPANY_INFO.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-brand-green font-bold text-xs uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Dedicated Care Division</span>
          </div>
          <h2 className="text-2xl font-extrabold text-brand-ink">
            Sarwajan VaidyaCare × वैद्य 24
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            Under the umbrella of {COMPANY_INFO.legalName}, our <strong>वैद्य 24</strong> identity
            focuses specifically on continuous Elderly Care and 24×7 Emergency Triage & Hospital
            Escalation Support across Bihar—complementing our core Home Nursing, Doctor
            Consultation, and Ayurvedic Wellness services.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="px-4 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
            >
              View All Services
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl border border-brand-border text-sm font-bold text-brand-ink"
            >
              Contact Office
            </Link>
          </div>
        </div>
        <div className="md:col-span-4 flex justify-center">
          <div className="logo-surface rounded-2xl p-4">
            <Image
              src={assetPath("/images/vaidya24-logo-horizontal.png")}
              alt="Vaidya 24 Identity"
              width={240}
              height={100}
              className="h-24 w-auto object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

