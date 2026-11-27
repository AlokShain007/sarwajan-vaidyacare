import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, Tag } from "lucide-react";
import { listDiscounts, listPackages, listServices } from "@/lib/store";
import { formatServicePrice } from "@/lib/seed-data";
import { VERIFICATION_LABELS } from "@/lib/company";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description:
    "Comprehensive, transparent pricing database for Sarwajan VaidyaCare services and Vaidya 24 care packages with source verification status.",
};

export default async function PricingPage() {
  const [services, packages, discounts] = await Promise.all([
    listServices(),
    listPackages(),
    listDiscounts(true),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
          Dynamic Pricing Database
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">
          Packages & Transparent Pricing
        </h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-3xl">
          All prices are fetched dynamically from the Sarwajan VaidyaCare database and can be updated
          anytime from the Admin Dashboard. Provisional reference prices are marked{" "}
          <strong>Draft – Pending Verification</strong>; missing prices are never fabricated.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-950">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Rate Verification & Compliance Notice</p>
          <p className="mt-0.5 text-amber-900">
            Baseline numbers carrying the source <em>Extracted Nurse Service Catalog (2026-11-27)</em> or{" "}
            <em>Public Reference Archive (2026-11-25)</em> are retained strictly as unverified draft
            benchmarks (+ indicates starting price) and do not represent confirmed Patna operational
            tariffs until marked <strong>Verified</strong> by company directors.
          </p>
        </div>
      </div>

      {/* Individual Services Pricing Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-brand-ink">Individual Healthcare Services</h2>
        <div className="bg-white rounded-2xl border border-brand-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-brand-surface border-b border-brand-border text-xs uppercase text-brand-muted">
                <tr>
                  <th className="py-3.5 px-4">Service</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Price (INR)</th>
                  <th className="py-3.5 px-4">Source & Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {services.map((svc) => {
                  const badge = VERIFICATION_LABELS[svc.verificationStatus];
                  return (
                    <tr key={svc.id} className="hover:bg-brand-surface/60">
                      <td className="py-3.5 px-4 font-bold text-brand-ink">
                        <Link href={`/services/${svc.slug}`} className="hover:text-brand-green">
                          {svc.name}
                        </Link>
                        {svc.requiresPrescription && (
                          <span className="ml-2 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            Rx Required
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-brand-muted">{svc.category.name}</td>
                      <td className="py-3.5 px-4 text-brand-muted">~{svc.durationMinutes} min</td>
                      <td className="py-3.5 px-4 font-extrabold text-brand-green">
                        {svc.basePriceInr !== null ? formatServicePrice(svc) : "Pending Quote"}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-brand-muted">
                        {svc.pricingSource} ({svc.sourceCapturedAt})
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.tone}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Link
                          href={`/book?service=${encodeURIComponent(svc.slug)}`}
                          className="inline-block px-3 py-1.5 rounded-lg bg-brand-green text-white text-xs font-bold hover:bg-brand-green-dark"
                        >
                          Book
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Care Packages & Subscriptions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-brand-ink">Care Packages & Subscriptions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {packages.map((pkg) => {
            const badge = VERIFICATION_LABELS[pkg.verificationStatus];
            return (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl border border-brand-border p-6 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase text-brand-teal">
                      {pkg.isSubscription ? `Subscription (${pkg.billingCycle})` : "Multi-Session Pack"}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.tone}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-ink">{pkg.name}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{pkg.description}</p>
                  <p className="text-xs font-semibold text-brand-ink">
                    {pkg.sessionsCount} sessions · Valid {pkg.validityDays} days
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between">
                  <div>
                    <p className="text-xl font-extrabold text-brand-green">
                      {pkg.priceInr !== null ? `₹${pkg.priceInr}` : "Rate Pending"}
                    </p>
                    {pkg.discountPercent > 0 && (
                      <p className="text-[11px] text-brand-teal font-semibold">
                        Up to {pkg.discountPercent}% bundle saving
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/book?package=${encodeURIComponent(pkg.slug)}`}
                    className="px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-green-dark"
                  >
                    Select Plan
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Offers / Promo Codes */}
      {discounts.length > 0 && (
        <section className="bg-white rounded-2xl border border-brand-border p-6 space-y-3">
          <div className="flex items-center gap-2 text-brand-green">
            <Tag className="w-5 h-5" />
            <h2 className="text-lg font-extrabold text-brand-ink">Available Promo Codes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {discounts.map((d) => (
              <div
                key={d.id}
                className="bg-brand-surface border border-dashed border-brand-green rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono font-extrabold text-brand-green text-base">{d.code}</p>
                  <p className="text-xs text-brand-muted mt-0.5">{d.description}</p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-green-light text-brand-green shrink-0">
                  {d.discountType === "PERCENT" ? `${d.value}% OFF` : `₹${d.value} OFF`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

