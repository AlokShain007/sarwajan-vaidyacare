import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, FileCheck2, Info, ShieldCheck } from "lucide-react";
import { getServiceBySlug, listServices } from "@/lib/store";
import {
  formatServicePrice,
  getServiceFeatures,
  getServicePatientOptions,
} from "@/lib/seed-data";
import { VERIFICATION_LABELS } from "@/lib/company";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const services = await listServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const badge = VERIFICATION_LABELS[service.verificationStatus];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Services
      </Link>

      <article className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal bg-brand-teal-light/60 px-3 py-1 rounded-full">
            {service.category.name}
          </span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${badge.tone}`}>
            {badge.label}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-ink">
            {service.name}
          </h1>
          <p className="text-base text-brand-muted leading-relaxed">
            {service.fullDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4">
            <p className="text-xs font-bold uppercase text-brand-muted">Provisional / Verified Fee</p>
            <p className="text-2xl font-extrabold text-brand-green mt-1">
              {service.basePriceInr !== null ? formatServicePrice(service) : "Quote Pending"}
            </p>
            <p className="text-[11px] text-brand-muted mt-0.5">{service.pricingLabel}</p>
          </div>
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4">
            <p className="text-xs font-bold uppercase text-brand-muted">Estimated Duration</p>
            <p className="text-xl font-extrabold text-brand-ink mt-1 inline-flex items-center gap-1.5">
              <Clock className="w-5 h-5 text-brand-teal" />
              {service.durationMinutes} mins
            </p>
          </div>
          <div className="bg-brand-surface rounded-2xl border border-brand-border p-4">
            <p className="text-xs font-bold uppercase text-brand-muted">Prescription Requirement</p>
            <p className="text-sm font-bold text-brand-ink mt-1.5 inline-flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-brand-teal" />
              {service.requiresPrescription ? "Valid Rx Mandatory" : "Not mandatory (advisory)"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {getServiceFeatures(service, service.category).map((feat) => (
            <span
              key={feat}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-xs font-semibold text-brand-ink"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
              {feat}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal-light/40 border border-brand-border text-xs font-semibold text-brand-ink">
            Suitable for: {getServicePatientOptions(service).join(" / ")}
          </span>
        </div>

        {service.preparationNotes && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <div className="text-sm text-blue-950">
              <p className="font-bold">Patient Preparation & Clinical Notes</p>
              <p className="mt-0.5">{service.preparationNotes}</p>
            </div>
          </div>
        )}

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1">
          <p className="font-bold">Pricing Source & Audit Record</p>
          <p>
            Source: {service.pricingSource} · Captured/Updated: {service.sourceCapturedAt} · Status:{" "}
            {badge.label}. Final charges are confirmed prior to dispatch.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-brand-border">
          <div className="flex items-center gap-2 text-xs text-brand-muted">
            <ShieldCheck className="w-4 h-4 text-brand-green" />
            <span>Managed dynamically via Sarwajan VaidyaCare database</span>
          </div>
          <Link
            href={`/book?service=${encodeURIComponent(service.slug)}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-green-dark"
          >
            Book This Service
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}

