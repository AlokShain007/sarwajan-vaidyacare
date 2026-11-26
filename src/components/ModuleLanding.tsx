import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { SeedCategory, SeedPackage, SeedService } from "@/lib/seed-data";
import { ServiceCard } from "./ServiceCard";
import { VERIFICATION_LABELS } from "@/lib/company";
import { assetPath } from "@/lib/assets";

interface ModuleLandingProps {
  badgeText: string;
  title: string;
  subtitle: string;
  highlights: string[];
  complianceNotice: string;
  isVaidya24?: boolean;
  isEmergency?: boolean;
  services: (SeedService & { category: SeedCategory })[];
  packages: SeedPackage[];
  illustrationSrc?: string;
}

export function ModuleLanding({
  badgeText,
  title,
  subtitle,
  highlights,
  complianceNotice,
  isVaidya24 = false,
  isEmergency = false,
  services,
  packages,
  illustrationSrc,
}: ModuleLandingProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <section className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-light text-brand-green text-xs font-bold">
            <span>{badgeText}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-base text-brand-muted leading-relaxed">{subtitle}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-brand-ink">
                <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-green-dark"
            >
              Request This Service
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="px-5 py-3 rounded-xl border border-brand-border font-bold text-sm text-brand-ink hover:bg-brand-surface"
            >
              View Rate Transparency
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-brand-surface rounded-2xl border border-brand-border p-4 sm:p-5 space-y-4">
          {illustrationSrc && (
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden">
              <Image
                src={assetPath(illustrationSrc)}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          )}
          {isVaidya24 || !illustrationSrc ? (
            <div className="text-center space-y-2">
              <div className="logo-surface inline-block rounded-2xl p-3">
                <Image
                  src={assetPath("/images/vaidya24-logo-vertical.png")}
                  alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
                  width={220}
                  height={260}
                  className="mx-auto h-40 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold text-brand-muted">
                Dedicated 24×7 service line under SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full pt-1 border-t border-brand-border/70">
              <span className="text-xs font-bold text-brand-muted">
                SARWAJAN VAIDYACARE HEALTH PVT. LTD.
              </span>
              <div className="logo-surface rounded-lg px-2 py-1">
                <Image
                  src={assetPath("/images/vaidya24-logo-horizontal.png")}
                  alt="वैद्य 24"
                  width={110}
                  height={44}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {isEmergency && (
        <section className="bg-red-50 border border-red-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-extrabold text-red-900">
                Life-Threatening Medical Emergency? Call 112 or 108 Immediately
              </h2>
              <p className="text-sm text-red-800 mt-0.5">
                For chest pain, severe bleeding, stroke symptoms, unconsciousness, or acute
                breathing distress, do not wait for an online request—dial <strong>112</strong> or{" "}
                <strong>108</strong> immediately.
              </p>
            </div>
          </div>
          <a
            href="tel:108"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700"
          >
            Dial 108 Now
          </a>
        </section>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-900">
        <strong>Pre-Launch & Verification Status:</strong> {complianceNotice}
      </div>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-brand-ink">Module Services</h2>
          <Link href="/services" className="text-sm font-bold text-brand-green hover:underline">
            Browse all services →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc) => (
            <ServiceCard key={svc.id} service={svc} />
          ))}
        </div>
      </section>

      {packages.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold text-brand-ink">Related Care Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {packages.map((pkg) => {
              const badge = VERIFICATION_LABELS[pkg.verificationStatus];
              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-2xl border border-brand-border p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                      {pkg.isSubscription ? `Subscription · ${pkg.billingCycle}` : "Care Package"}
                    </span>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.tone}`}>
                      {badge.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-ink">{pkg.name}</h3>
                  <p className="text-sm text-brand-muted">{pkg.description}</p>
                  <div className="pt-2 flex items-center justify-between">
                    <p className="text-sm font-extrabold text-brand-green">
                      {pkg.priceInr !== null ? `₹${pkg.priceInr}` : "Rate Pending Verification"} ·{" "}
                      {pkg.sessionsCount} sessions
                    </p>
                    <Link
                      href={`/book?package=${encodeURIComponent(pkg.slug)}`}
                      className="px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold"
                    >
                      Request Plan
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

