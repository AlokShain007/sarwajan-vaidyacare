"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/company";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-ink text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="logo-surface bg-white rounded-xl p-2.5 inline-block">
            <Image
              src={assetPath("/images/vaidya24-logo-horizontal.png")}
              alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
              width={180}
              height={72}
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="text-sm font-extrabold tracking-tight text-white">
            {COMPANY_INFO.shortBrand}
          </p>
          <p className="text-xs text-emerald-200 font-semibold leading-relaxed">
            {COMPANY_INFO.legalName}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            CIN: {COMPANY_INFO.cin}
            <br />
            Incorporated: {COMPANY_INFO.incorporationDate}
            <br />
            Regd. Office: {COMPANY_INFO.registeredOffice}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-300 mb-3">
            {t.footer.careModules}
          </h3>
          <ul className="space-y-2 text-sm text-slate-200">
            <li>
              <Link href="/home-healthcare" className="hover:text-teal-300">
                {t.nav.homeCare}
              </Link>
            </li>
            <li>
              <Link href="/doctor-consultation" className="hover:text-teal-300">
                {t.nav.doctors}
              </Link>
            </li>
            <li>
              <Link href="/ayurvedic-wellness" className="hover:text-teal-300">
                {t.nav.ayurveda}
              </Link>
            </li>
            <li>
              <Link href="/elderly-care" className="hover:text-teal-300">
                {t.nav.elderCare}
              </Link>
            </li>
            <li>
              <Link href="/emergency-assistance" className="hover:text-teal-300">
                Vaidya 24 Emergency Assistance
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-300 mb-3">
            {t.footer.platformPolicies}
          </h3>
          <ul className="space-y-2 text-sm text-slate-200">
            <li>
              <Link href="/pricing" className="hover:text-teal-300">
                {t.nav.pricing}
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-teal-300">
                {t.nav.bookCare}
              </Link>
            </li>
            <li>
              <Link href="/bookings" className="hover:text-teal-300">
                {t.nav.bookings}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-teal-300">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-teal-300">
                Privacy Policy (DPDP 2023)
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-teal-300">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/cancellation-refund-policy" className="hover:text-teal-300">
                Cancellation & Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <div className="logo-surface bg-white rounded-xl p-3 inline-block">
            <Image
              src={assetPath("/images/vaidya24-logo-horizontal.png")}
              alt="Vaidya 24 — Emergency Response | Elder Care | Bihar"
              width={210}
              height={84}
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong>{t.footer.emergencyTitle}</strong> {t.footer.emergencyBody}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed space-y-1">
            <span className="block">
              Mobile:{" "}
              <a href={`tel:${COMPANY_INFO.supportPhoneTel}`} className="text-teal-300 underline">
                {COMPANY_INFO.supportPhone}
              </a>
            </span>
            <span className="block">
              Email:{" "}
              <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="text-teal-300 underline">
                {COMPANY_INFO.supportEmail}
              </a>
            </span>
            <Link href="/contact" className="inline-block text-teal-300 underline pt-1">
              {t.footer.contactLink}
            </Link>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. {t.footer.rights}
          </p>
          <p>{t.footer.builtFor}</p>
        </div>
      </div>
    </footer>
  );
}
