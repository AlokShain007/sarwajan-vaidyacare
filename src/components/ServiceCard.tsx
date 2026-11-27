"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, FileCheck2, ShieldCheck } from "lucide-react";
import {
  formatServicePrice,
  getServiceFeatures,
  type SeedCategory,
  type SeedService,
} from "@/lib/seed-data";
import { VERIFICATION_LABELS } from "@/lib/company";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "./LanguageProvider";

function getCardImage(service: SeedService & { category: SeedCategory }): string {
  const catId = service.category.id;
  const slug = service.slug;

  if (catId === "cat_vaccinations") return "/images/svc-vaccination.jpg";
  if (catId === "cat_injections") return "/images/svc-injection.jpg";
  if (catId === "cat_wound_care") return "/images/svc-wound-care.jpg";
  if (catId === "cat_iv_drips") return "/images/svc-iv-drip.jpg";
  if (catId === "cat_respiratory") return "/images/svc-nebulisation.jpg";
  if (catId === "cat_catheter_tube") return "/images/svc-bedside-care.jpg";
  if (catId === "cat_diagnostics") {
    return slug.includes("ecg") ? "/images/svc-ecg-diagnostics.jpg" : "/images/svc-blood-test.jpg";
  }
  if (catId === "cat_physio") return "/images/svc-bedside-care.jpg";
  if (catId === "cat_emergency") return "/images/svc-ecg-diagnostics.jpg";
  if (service.category.moduleType === "AYURVEDIC_WELLNESS") return "/images/real-ayurveda.jpg";
  if (service.category.moduleType === "DOCTOR_CONSULTATION") {
    return slug.includes("prescription") || slug.includes("advice")
      ? "/images/svc-medical-care.jpg"
      : "/images/real-doctor-consult.jpg";
  }
  return "/images/real-home-nursing.jpg";
}

export function ServiceCard({
  service,
}: {
  service: SeedService & { category: SeedCategory };
}) {
  const { t } = useLanguage();
  const badge = VERIFICATION_LABELS[service.verificationStatus];

  return (
    <article className="bg-white rounded-2xl border border-brand-border overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
      <div>
        <div className="relative h-40 w-full bg-brand-surface overflow-hidden">
          <Image
            src={assetPath(getCardImage(service))}
            alt={service.name}
            fill
            className="object-cover"
          />
          {service.category.isVaidya24Branded && (
            <div className="logo-surface absolute top-2.5 right-2.5 bg-white/95 rounded-lg px-2 py-1 shadow-sm">
              <Image
                src={assetPath("/images/vaidya24-logo-horizontal.png")}
                alt="Vaidya 24"
                width={80}
                height={32}
                className="h-5 w-auto object-contain"
              />
            </div>
          )}
        </div>

        <div className="p-5 pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal bg-brand-teal-light/60 px-2.5 py-1 rounded-full">
              {service.category.name}
            </span>
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.tone}`}>
              {badge.label}
            </span>
          </div>

          <h3 className="text-lg font-bold text-brand-ink leading-snug mb-2">
            <Link href={`/services/${service.slug}`} className="hover:text-brand-green">
              {service.name}
            </Link>
          </h3>
          <p className="text-sm text-brand-muted leading-relaxed mb-4">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="p-5 pt-4 border-t border-brand-border/70 space-y-3">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-brand-ink">
          {getServiceFeatures(service, service.category)
            .filter((f) => f !== "Prescription required")
            .map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-surface border border-brand-border font-medium"
              >
                <ShieldCheck className="w-3 h-3 text-brand-teal" />
                {feat}
              </span>
            ))}
        </div>

        <div className="flex items-center justify-between text-xs text-brand-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-teal" />
            ~{service.durationMinutes} {t.cards.mins}
          </span>
          {service.requiresPrescription && (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
              <FileCheck2 className="w-3.5 h-3.5" />
              {t.cards.rxRequired}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-extrabold text-brand-green">
              {service.basePriceInr !== null ? formatServicePrice(service) : t.cards.ratePending}
            </p>
            <p className="text-[11px] text-brand-muted">
              {service.verificationStatus === "VERIFIED"
                ? t.cards.verifiedRate
                : t.cards.pendingVerification}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/services/${service.slug}`}
              className="px-3 py-2 rounded-xl border border-brand-border text-xs font-bold text-brand-ink hover:bg-brand-surface"
            >
              {t.cards.details}
            </Link>
            <Link
              href={`/book?service=${encodeURIComponent(service.slug)}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-green-dark"
            >
              {t.cards.book}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
